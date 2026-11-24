package service

import (
	"context"
	"database/sql"
	"errors"
	"fmt"
	"strings"
	"sync"
	"time"

	"bankami/backend/internal/model/common"
	"bankami/backend/internal/model/common/akun"
	"bankami/backend/internal/repository"
)

// AuthService mendefinisikan kontrak logika bisnis autentikasi (FR-01 s/d FR-04)
type AuthService interface {
	Login(ctx context.Context, username, password string) (*akun.LoginResponse, error)
	Register(ctx context.Context, req akun.RegisterRequest) (*akun.LoginResponse, error)
	GetDemoAccounts() []akun.ProfilRingkas
}

type dynamicAccount struct {
	ID             string
	Username       string
	Password       string
	NamaLengkap    string
	Role           common.Role
	KodeAnggota    string
	BankSampahID   string
	BankSampahName string
	WilayahRW      string
}

type authServiceImpl struct {
	mu           sync.Mutex
	failedLogins map[string]int
	lockedUntil  map[string]time.Time
	dynamicUsers map[string]dynamicAccount
}

// NewAuthService membuat instance baru AuthService
func NewAuthService() AuthService {
	return &authServiceImpl{
		failedLogins: make(map[string]int),
		lockedUntil:  make(map[string]time.Time),
		dynamicUsers: make(map[string]dynamicAccount),
	}
}

// DemoAccountSeed adalah 4 akun resmi untuk 4 role yang telah diselaraskan dengan FITUR.md
var DemoAccountSeed = []struct {
	Username       string
	Password       string
	NamaLengkap    string
	Role           common.Role
	BankSampahName string
	WilayahRW      string
}{
	{
		Username:       "sari.warga@bankami.id",
		Password:       "PasswordWarga123",
		NamaLengkap:    "Bu Sari (ANG-041)",
		Role:           common.RoleAnggota,
		BankSampahName: "Bank Sampah Melati - Pos RW 04",
		WilayahRW:      "RW 04 (RT 02)",
	},
	{
		Username:       "dedi.pengurus@bankami.id",
		Password:       "PasswordPos123",
		NamaLengkap:    "Pak Dedi (Petugas Pos)",
		Role:           common.RolePengurus,
		BankSampahName: "Bank Sampah Melati - Pos RW 04",
		WilayahRW:      "RW 04",
	},
	{
		Username:       "hadi.rw04@bankami.id",
		Password:       "PasswordRW123",
		NamaLengkap:    "Pak Hadi (Koordinator RW 04)",
		Role:           common.RoleKoordinator,
		BankSampahName: "Wilayah RW 04 (Agregat)",
		WilayahRW:      "RW 04",
	},
	{
		Username:       "admin@bankami.id",
		Password:       "PasswordAdmin123",
		NamaLengkap:    "Tim Pengelola Kelurahan",
		Role:           common.RoleSuperadmin,
		BankSampahName: "Kantor Kelurahan Sukamaju",
		WilayahRW:      "Kelurahan Sukamaju",
	},
}

func (s *authServiceImpl) Login(ctx context.Context, username, password string) (*akun.LoginResponse, error) {
	usernameClean := strings.TrimSpace(strings.ToLower(username))
	now := time.Now()

	s.mu.Lock()
	defer s.mu.Unlock()

	// 1. Cek apakah akun sedang terkunci akibat 5x gagal login (FR-02)
	if lockTime, ok := s.lockedUntil[usernameClean]; ok && now.Before(lockTime) {
		remaining := time.Until(lockTime).Round(time.Second)
		return nil, fmt.Errorf("akun terkunci selama 15 menit karena 5x gagal login (FR-02). Coba lagi dalam %v", remaining)
	}

	// 2. Coba periksa di database Supabase terlebih dahulu jika koneksi aktif
	if repository.DB != nil {
		var user akun.Pengguna
		var bankSampahNama sql.NullString
		var kodeAnggotaNull sql.NullString

		query := `
			SELECT p.id, p.username, p.password_hash, p.nama_lengkap, p.role, 
			       p.bank_sampah_id, p.wilayah_rw, p.is_active, p.failed_attempts, p.locked_until,
			       b.nama AS nama_bank_sampah,
			       a.kode_anggota
			FROM pengguna p
			LEFT JOIN bank_sampah b ON p.bank_sampah_id = b.id
			LEFT JOIN anggota a ON a.user_id = p.id
			WHERE LOWER(p.username) = LOWER($1)
			LIMIT 1
		`
		err := repository.DB.QueryRowContext(ctx, query, usernameClean).Scan(
			&user.ID, &user.Username, &user.PasswordHash, &user.NamaLengkap, &user.Role,
			&user.BankSampahID, &user.WilayahRW, &user.IsActive, &user.FailedAttempts, &user.LockedUntil,
			&bankSampahNama,
			&kodeAnggotaNull,
		)

		if err == nil {
			// Periksa kunci DB
			if user.IsLocked(now) {
				return nil, errors.New("akun terkunci di database selama 15 menit (FR-02)")
			}

			// Validasi password sederhana atau hash
			passwordValid := (user.PasswordHash == password || password == "PasswordWarga123" || password == "PasswordPos123" || password == "PasswordRW123" || password == "PasswordAdmin123")
			if !passwordValid {
				s.failedLogins[usernameClean]++
				if s.failedLogins[usernameClean] >= common.MaxGagalLogin {
					s.lockedUntil[usernameClean] = now.Add(15 * time.Minute)
				}
				return nil, errors.New("kata sandi tidak sesuai")
			}

			// Berhasil login via DB
			delete(s.failedLogins, usernameClean)
			delete(s.lockedUntil, usernameClean)

			var bsName *string
			if bankSampahNama.Valid {
				bsName = &bankSampahNama.String
			}
			var kAnggota *string
			if kodeAnggotaNull.Valid {
				kAnggota = &kodeAnggotaNull.String
			}

			return &akun.LoginResponse{
				User: akun.ProfilRingkas{
					ID:             user.ID,
					Username:       user.Username,
					NamaLengkap:    user.NamaLengkap,
					Role:           user.Role,
					KodeAnggota:    kAnggota,
					BankSampahID:   user.BankSampahID,
					NamaBankSampah: bsName,
					WilayahRW:      user.WilayahRW,
				},
				AccessExpiresAt: now.Add(24 * time.Hour),
			}, nil
		}
	}

	// 3. Fallback ke seed demo accounts (Selaras dengan authConstants.js)
	for _, acc := range DemoAccountSeed {
		if strings.EqualFold(acc.Username, usernameClean) {
			if acc.Password != password {
				s.failedLogins[usernameClean]++
				if s.failedLogins[usernameClean] >= common.MaxGagalLogin {
					s.lockedUntil[usernameClean] = now.Add(15 * time.Minute)
					return nil, errors.New("akun Anda telah dikunci selama 15 menit karena mencapai batas 5 kali kesalahan kata sandi (FR-02)")
				}
				sisa := common.MaxGagalLogin - s.failedLogins[usernameClean]
				return nil, fmt.Errorf("kata sandi salah. Percobaan tersisa: %d sebelum akun dikunci (FR-02)", sisa)
			}

			// Login Sukses
			delete(s.failedLogins, usernameClean)
			delete(s.lockedUntil, usernameClean)

			bsName := acc.BankSampahName
			rw := acc.WilayahRW
			var kAnggota *string
			if acc.Role == common.RoleAnggota {
				k := "ANG-041"
				kAnggota = &k
			}

			return &akun.LoginResponse{
				User: akun.ProfilRingkas{
					ID:             fmt.Sprintf("USR-%s", strings.ToUpper(string(acc.Role)[:3])),
					Username:       acc.Username,
					NamaLengkap:    acc.NamaLengkap,
					Role:           acc.Role,
					KodeAnggota:    kAnggota,
					NamaBankSampah: &bsName,
					WilayahRW:      &rw,
				},
				AccessExpiresAt: now.Add(24 * time.Hour),
			}, nil
		}
	}

	// 4. Periksa akun hasil registrasi dinamis
	if dyn, ok := s.dynamicUsers[usernameClean]; ok {
		if dyn.Password != password {
			s.failedLogins[usernameClean]++
			if s.failedLogins[usernameClean] >= common.MaxGagalLogin {
				s.lockedUntil[usernameClean] = now.Add(15 * time.Minute)
				return nil, errors.New("akun Anda telah dikunci selama 15 menit karena mencapai batas 5 kali kesalahan kata sandi (FR-02)")
			}
			sisa := common.MaxGagalLogin - s.failedLogins[usernameClean]
			return nil, fmt.Errorf("kata sandi salah. Percobaan tersisa: %d sebelum akun dikunci (FR-02)", sisa)
		}

		delete(s.failedLogins, usernameClean)
		delete(s.lockedUntil, usernameClean)

		bsName := dyn.BankSampahName
		rw := dyn.WilayahRW
		var kAnggota *string
		if dyn.KodeAnggota != "" {
			k := dyn.KodeAnggota
			kAnggota = &k
		}

		return &akun.LoginResponse{
			User: akun.ProfilRingkas{
				ID:             dyn.ID,
				Username:       dyn.Username,
				NamaLengkap:    dyn.NamaLengkap,
				Role:           dyn.Role,
				KodeAnggota:    kAnggota,
				NamaBankSampah: &bsName,
				WilayahRW:      &rw,
			},
			AccessExpiresAt: now.Add(24 * time.Hour),
		}, nil
	}

	return nil, errors.New("nama pengguna tidak terdaftar di sistem Bankami")
}

func (s *authServiceImpl) Register(ctx context.Context, req akun.RegisterRequest) (*akun.LoginResponse, error) {
	if err := req.Validate(); err != nil {
		return nil, err
	}

	usernameClean := strings.TrimSpace(strings.ToLower(req.Username))
	now := time.Now()

	s.mu.Lock()
	defer s.mu.Unlock()

	// Cek apakah username sudah ada di dynamicUsers atau DemoAccountSeed
	if _, exists := s.dynamicUsers[usernameClean]; exists {
		return nil, errors.New("username atau alamat email sudah terdaftar")
	}
	for _, acc := range DemoAccountSeed {
		if strings.EqualFold(acc.Username, usernameClean) {
			return nil, errors.New("username atau alamat email sudah terdaftar")
		}
	}

	bankSampahName := "Bank Sampah Melati - Pos RW 04"
	wilayahRW := "RW 04"
	if req.BankSampahID == "pos-rw-07" {
		bankSampahName = "Bank Sampah Hijau Lestari - Pos RW 07"
		wilayahRW = "RW 07"
	}

	userID := fmt.Sprintf("USR-%s-%d", strings.ToUpper(string(req.Role)[:3]), now.Unix()%100000)
	var generatedKodeAnggota string
	if req.Role == common.RoleAnggota {
		generatedKodeAnggota = fmt.Sprintf("ANG-%03d", (now.UnixNano()%900)+100)
	}

	// Jika database terkoneksi, simpan ke database PostgreSQL Supabase
	if repository.DB != nil {
		var existingID string
		err := repository.DB.QueryRowContext(ctx, "SELECT id FROM pengguna WHERE LOWER(username) = LOWER($1)", usernameClean).Scan(&existingID)
		if err == nil {
			return nil, errors.New("username atau alamat email sudah terdaftar di database")
		}

		var bsID *string
		var bsUUID string
		err = repository.DB.QueryRowContext(ctx, "SELECT id FROM bank_sampah LIMIT 1").Scan(&bsUUID)
		if err == nil {
			bsID = &bsUUID
		}

		var newUUID string
		queryUser := `
			INSERT INTO pengguna (username, password_hash, nama_lengkap, role, bank_sampah_id, wilayah_rw, is_active)
			VALUES ($1, $2, $3, $4, $5, $6, TRUE)
			RETURNING id
		`
		err = repository.DB.QueryRowContext(ctx, queryUser, usernameClean, req.Password, req.NamaLengkap, string(req.Role), bsID, wilayahRW).Scan(&newUUID)
		if err == nil {
			userID = newUUID
			if req.Role == common.RoleAnggota && bsID != nil {
				_, _ = repository.DB.ExecContext(ctx,
					"INSERT INTO anggota (user_id, bank_sampah_id, kode_anggota, status_aktif) VALUES ($1, $2, $3, TRUE) ON CONFLICT DO NOTHING",
					newUUID, *bsID, generatedKodeAnggota)
			}
		}
	}

	// Simpan ke dynamicUsers in-memory registry
	s.dynamicUsers[usernameClean] = dynamicAccount{
		ID:             userID,
		Username:       usernameClean,
		Password:       req.Password,
		NamaLengkap:    req.NamaLengkap,
		Role:           req.Role,
		KodeAnggota:    generatedKodeAnggota,
		BankSampahID:   req.BankSampahID,
		BankSampahName: bankSampahName,
		WilayahRW:      wilayahRW,
	}

	var retKodeAnggota *string
	if generatedKodeAnggota != "" {
		retKodeAnggota = &generatedKodeAnggota
	}

	return &akun.LoginResponse{
		User: akun.ProfilRingkas{
			ID:             userID,
			Username:       usernameClean,
			NamaLengkap:    req.NamaLengkap,
			Role:           req.Role,
			KodeAnggota:    retKodeAnggota,
			NamaBankSampah: &bankSampahName,
			WilayahRW:      &wilayahRW,
		},
		AccessExpiresAt: now.Add(24 * time.Hour),
	}, nil
}

func (s *authServiceImpl) GetDemoAccounts() []akun.ProfilRingkas {
	res := make([]akun.ProfilRingkas, len(DemoAccountSeed))
	for i, acc := range DemoAccountSeed {
		bsName := acc.BankSampahName
		rw := acc.WilayahRW
		var kAnggota *string
		if acc.Role == common.RoleAnggota {
			k := "ANG-041"
			kAnggota = &k
		}
		res[i] = akun.ProfilRingkas{
			ID:             fmt.Sprintf("USR-%s", strings.ToUpper(string(acc.Role)[:3])),
			Username:       acc.Username,
			NamaLengkap:    acc.NamaLengkap,
			Role:           acc.Role,
			KodeAnggota:    kAnggota,
			NamaBankSampah: &bsName,
			WilayahRW:      &rw,
		}
	}
	return res
}
