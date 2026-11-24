package service

import (
	"context"
	"crypto/sha256"
	"database/sql"
	"encoding/hex"
	"errors"
	"fmt"
	"strings"
	"sync"
	"time"

	"bankami/backend/internal/model/common"
	"bankami/backend/internal/model/common/akun"
	"bankami/backend/internal/repository"
	servicepengurus "bankami/backend/internal/service/pengurus"
)

// AuthService mendefinisikan kontrak logika bisnis autentikasi dan manajemen kredensial
type AuthService interface {
	Login(ctx context.Context, username, password string) (*akun.LoginResponse, error)
	Register(ctx context.Context, req akun.RegisterRequest) (*akun.LoginResponse, error)
	ChangePassword(ctx context.Context, username string, req akun.GantiPasswordRequest) error
	UnlockAccount(username string)
	GetDemoAccounts() []akun.ProfilRingkas
}

type dynamicAccount struct {
	ID             string
	Username       string
	PasswordHash   string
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

var (
	globalAuthSvc     *authServiceImpl
	globalAuthSvcOnce sync.Once
)

// NewAuthService mengembalikan instance singleton AuthService agar status kunci akun sinkron dengan AdminService
func NewAuthService() AuthService {
	globalAuthSvcOnce.Do(func() {
		globalAuthSvc = &authServiceImpl{
			failedLogins: make(map[string]int),
			lockedUntil:  make(map[string]time.Time),
			dynamicUsers: make(map[string]dynamicAccount),
		}
	})
	return globalAuthSvc
}

// HashPassword mengenkripsi kata sandi dengan SHA-256 salted prefix
func HashPassword(plain string) string {
	if strings.HasPrefix(plain, "sha256$bankami$") {
		return plain
	}
	sum := sha256.Sum256([]byte("bankami-salt-v1:" + plain))
	return "sha256$bankami$" + hex.EncodeToString(sum[:])
}

// VerifyPasswordHash memeriksa kecocokan password terhadap hash atau nilai seed akun terkait saja
func VerifyPasswordHash(storedHash, plainPassword string) bool {
	if storedHash == "" || plainPassword == "" {
		return false
	}
	if strings.HasPrefix(storedHash, "sha256$bankami$") {
		return storedHash == HashPassword(plainPassword)
	}
	return storedHash == plainPassword
}

// UnlockUserInMemory membersihkan status penguncian in-memory ketika Superadmin membuka kunci akun
func UnlockUserInMemory(username string) {
	if globalAuthSvc != nil {
		globalAuthSvc.UnlockAccount(username)
	}
}

func (s *authServiceImpl) UnlockAccount(username string) {
	clean := strings.TrimSpace(strings.ToLower(username))
	s.mu.Lock()
	defer s.mu.Unlock()
	delete(s.failedLogins, clean)
	delete(s.lockedUntil, clean)
}

// DemoAccountSeed adalah 4 akun resmi untuk 4 role
var DemoAccountSeed = []struct {
	ID             string
	Username       string
	Password       string
	NamaLengkap    string
	Role           common.Role
	KodeAnggota    string
	BankSampahID   string
	BankSampahName string
	WilayahRW      string
}{
	{
		ID:             "22222222-2222-4222-8222-222222222201",
		Username:       "sari.warga@bankami.id",
		Password:       "PasswordWarga123",
		NamaLengkap:    "Bu Sari",
		Role:           common.RoleAnggota,
		KodeAnggota:    "ANG-041",
		BankSampahID:   "a1b2c3d4-e5f6-4890-abcd-ef1234567801",
		BankSampahName: "Bank Sampah Melati — Pos RW 04",
		WilayahRW:      "RW 04 (RT 02)",
	},
	{
		ID:             "22222222-2222-4222-8222-222222222202",
		Username:       "dedi.pengurus@bankami.id",
		Password:       "PasswordPos123",
		NamaLengkap:    "Pak Dedi (Petugas Pos)",
		Role:           common.RolePengurus,
		BankSampahID:   "a1b2c3d4-e5f6-4890-abcd-ef1234567801",
		BankSampahName: "Bank Sampah Melati — Pos RW 04",
		WilayahRW:      "RW 04",
	},
	{
		ID:             "22222222-2222-4222-8222-222222222203",
		Username:       "hadi.rw04@bankami.id",
		Password:       "PasswordRW123",
		NamaLengkap:    "Pak Hadi (Koordinator RW 04)",
		Role:           common.RoleKoordinator,
		BankSampahID:   "a1b2c3d4-e5f6-4890-abcd-ef1234567801",
		BankSampahName: "Wilayah RW 04 (Agregat)",
		WilayahRW:      "RW 04",
	},
	{
		ID:             "22222222-2222-4222-8222-222222222204",
		Username:       "admin@bankami.id",
		Password:       "PasswordAdmin123",
		NamaLengkap:    "Tim Pengelola Kelurahan",
		Role:           common.RoleSuperadmin,
		BankSampahID:   "a1b2c3d4-e5f6-4890-abcd-ef1234567801",
		BankSampahName: "Kantor Kelurahan Sukamaju",
		WilayahRW:      "Kelurahan Sukamaju",
	},
}

func (s *authServiceImpl) getSecurityThresholds(ctx context.Context) (int, int) {
	maxAttempts := common.MaxGagalLogin
	lockoutMinutes := common.DurasiKunciAkunMenit
	if repository.DB != nil {
		_ = repository.DB.QueryRowContext(ctx, `SELECT nilai::int FROM konfigurasi WHERE kunci = 'MAX_LOGIN_ATTEMPTS'`).Scan(&maxAttempts)
		_ = repository.DB.QueryRowContext(ctx, `SELECT nilai::int FROM konfigurasi WHERE kunci = 'LOGIN_LOCKOUT_MINUTES'`).Scan(&lockoutMinutes)
	}
	if maxAttempts <= 0 {
		maxAttempts = common.MaxGagalLogin
	}
	if lockoutMinutes <= 0 {
		lockoutMinutes = common.DurasiKunciAkunMenit
	}
	return maxAttempts, lockoutMinutes
}

func (s *authServiceImpl) Login(ctx context.Context, username, password string) (*akun.LoginResponse, error) {
	usernameClean := strings.TrimSpace(strings.ToLower(username))
	now := time.Now()
	maxAttempts, lockoutMinutes := s.getSecurityThresholds(ctx)

	s.mu.Lock()
	defer s.mu.Unlock()

	// 1. Periksa di database Supabase terlebih dahulu jika koneksi aktif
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
			if !user.IsActive {
				return nil, errors.New("akun pengguna sedang dinonaktifkan oleh pengelola")
			}

			// Periksa status kunci di database
			if user.IsLocked(now) {
				remaining := time.Until(*user.LockedUntil).Round(time.Second)
				return nil, fmt.Errorf("akun terkunci selama %d menit karena %dx gagal login. Coba lagi dalam %v", lockoutMinutes, maxAttempts, remaining)
			}

			// Validasi password ketat hanya terhadap hash akun yang bersangkutan
			if !VerifyPasswordHash(user.PasswordHash, password) {
				nextFailed := user.FailedAttempts + 1
				s.failedLogins[usernameClean] = nextFailed
				if nextFailed >= maxAttempts {
					lockUntil := now.Add(time.Duration(lockoutMinutes) * time.Minute)
					s.lockedUntil[usernameClean] = lockUntil
					_, _ = repository.DB.ExecContext(ctx, `
						UPDATE pengguna
						SET failed_attempts = $1, locked_until = $2, updated_at = NOW()
						WHERE id = $3
					`, nextFailed, lockUntil, user.ID)
					return nil, fmt.Errorf("akun Anda telah dikunci selama %d menit karena mencapai batas %d kali kesalahan kata sandi", lockoutMinutes, maxAttempts)
				}
				_, _ = repository.DB.ExecContext(ctx, `
					UPDATE pengguna
					SET failed_attempts = $1, updated_at = NOW()
					WHERE id = $2
				`, nextFailed, user.ID)
				sisa := maxAttempts - nextFailed
				return nil, fmt.Errorf("kata sandi tidak sesuai. Percobaan tersisa: %d sebelum akun dikunci", sisa)
			}

			// Berhasil login via DB -> reset counter di DB dan di memori
			delete(s.failedLogins, usernameClean)
			delete(s.lockedUntil, usernameClean)
			if user.FailedAttempts > 0 || user.LockedUntil != nil {
				_, _ = repository.DB.ExecContext(ctx, `
					UPDATE pengguna
					SET failed_attempts = 0, locked_until = NULL, updated_at = NOW()
					WHERE id = $1
				`, user.ID)
			}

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

	// 2. Cek apakah akun in-memory sedang terkunci
	if lockTime, ok := s.lockedUntil[usernameClean]; ok && now.Before(lockTime) {
		remaining := time.Until(lockTime).Round(time.Second)
		return nil, fmt.Errorf("akun terkunci selama %d menit karena %dx gagal login. Coba lagi dalam %v", lockoutMinutes, maxAttempts, remaining)
	}

	// 3. Fallback ke seed demo accounts
	for _, acc := range DemoAccountSeed {
		if strings.EqualFold(acc.Username, usernameClean) {
			if acc.Password != password {
				s.failedLogins[usernameClean]++
				if s.failedLogins[usernameClean] >= maxAttempts {
					s.lockedUntil[usernameClean] = now.Add(time.Duration(lockoutMinutes) * time.Minute)
					return nil, fmt.Errorf("akun Anda telah dikunci selama %d menit karena mencapai batas %d kali kesalahan kata sandi", lockoutMinutes, maxAttempts)
				}
				sisa := maxAttempts - s.failedLogins[usernameClean]
				return nil, fmt.Errorf("kata sandi salah. Percobaan tersisa: %d sebelum akun dikunci", sisa)
			}

			delete(s.failedLogins, usernameClean)
			delete(s.lockedUntil, usernameClean)

			bsName := acc.BankSampahName
			bsID := acc.BankSampahID
			rw := acc.WilayahRW
			var kAnggota *string
			if acc.KodeAnggota != "" {
				k := acc.KodeAnggota
				kAnggota = &k
			}

			return &akun.LoginResponse{
				User: akun.ProfilRingkas{
					ID:             acc.ID,
					Username:       acc.Username,
					NamaLengkap:    acc.NamaLengkap,
					Role:           acc.Role,
					KodeAnggota:    kAnggota,
					BankSampahID:   &bsID,
					NamaBankSampah: &bsName,
					WilayahRW:      &rw,
				},
				AccessExpiresAt: now.Add(24 * time.Hour),
			}, nil
		}
	}

	// 4. Periksa akun hasil registrasi dinamis in-memory
	if dyn, ok := s.dynamicUsers[usernameClean]; ok {
		if !VerifyPasswordHash(dyn.PasswordHash, password) {
			s.failedLogins[usernameClean]++
			if s.failedLogins[usernameClean] >= maxAttempts {
				s.lockedUntil[usernameClean] = now.Add(time.Duration(lockoutMinutes) * time.Minute)
				return nil, fmt.Errorf("akun Anda telah dikunci selama %d menit karena mencapai batas %d kali kesalahan kata sandi", lockoutMinutes, maxAttempts)
			}
			sisa := maxAttempts - s.failedLogins[usernameClean]
			return nil, fmt.Errorf("kata sandi salah. Percobaan tersisa: %d sebelum akun dikunci", sisa)
		}

		delete(s.failedLogins, usernameClean)
		delete(s.lockedUntil, usernameClean)

		bsName := dyn.BankSampahName
		bsID := dyn.BankSampahID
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
				BankSampahID:   &bsID,
				NamaBankSampah: &bsName,
				WilayahRW:      &rw,
			},
			AccessExpiresAt: now.Add(24 * time.Hour),
		}, nil
	}

	return nil, errors.New("nama pengguna tidak terdaftar di sistem Bankami")
}

func resolveWasteBankChoice(ctx context.Context, requestedID string) (bsUUID string, bsName string, wilayahRW string) {
	reqClean := strings.TrimSpace(strings.ToLower(requestedID))
	bsUUID = servicepengurus.DefaultPosBankSampahUUID
	bsName = "Bank Sampah Melati — Pos RW 04"
	wilayahRW = "RW 04"

	targetCode := "POS-RW04-MELATI"
	if reqClean == "pos-rw-07" || reqClean == "pos-rw07-lestari" || strings.Contains(reqClean, "07") {
		targetCode = "POS-RW07-LESTARI"
		bsUUID = "a1b2c3d4-e5f6-4890-abcd-ef1234567805"
		bsName = "Bank Sampah Hijau Lestari — Pos RW 07"
		wilayahRW = "RW 07"
	}

	if repository.DB != nil {
		var dbID, dbName, dbRW string
		err := repository.DB.QueryRowContext(ctx, `
			SELECT id::text, nama, wilayah_rw
			FROM bank_sampah
			WHERE LOWER(kode_pos) = LOWER($1)
			   OR LOWER(kode_pos) = LOWER($2)
			   OR id::text = $2
			   OR LOWER(nama) = LOWER($2)
			LIMIT 1
		`, targetCode, requestedID).Scan(&dbID, &dbName, &dbRW)
		if err == nil && dbID != "" {
			return dbID, dbName, dbRW
		}
	}
	return bsUUID, bsName, wilayahRW
}

func (s *authServiceImpl) Register(ctx context.Context, req akun.RegisterRequest) (*akun.LoginResponse, error) {
	if err := req.Validate(); err != nil {
		return nil, err
	}

	usernameClean := strings.TrimSpace(strings.ToLower(req.Username))
	now := time.Now()

	s.mu.Lock()
	defer s.mu.Unlock()

	if _, exists := s.dynamicUsers[usernameClean]; exists {
		return nil, errors.New("username atau alamat email sudah terdaftar")
	}
	for _, acc := range DemoAccountSeed {
		if strings.EqualFold(acc.Username, usernameClean) {
			return nil, errors.New("username atau alamat email sudah terdaftar")
		}
	}

	bsUUID, bankSampahName, wilayahRW := resolveWasteBankChoice(ctx, req.BankSampahID)
	hashedPwd := HashPassword(req.Password)

	userID := fmt.Sprintf("USR-%s-%d", strings.ToUpper(string(req.Role)[:3]), now.UnixNano()%1000000)
	var generatedKodeAnggota string
	if req.Role == common.RoleAnggota {
		generatedKodeAnggota = fmt.Sprintf("ANG-%03d", (now.UnixNano()%800)+150)
	}

	if repository.DB != nil {
		var existingID string
		err := repository.DB.QueryRowContext(ctx, "SELECT id FROM pengguna WHERE LOWER(username) = LOWER($1)", usernameClean).Scan(&existingID)
		if err == nil {
			return nil, errors.New("username atau alamat email sudah terdaftar di database")
		}

		var newUUID string
		queryUser := `
			INSERT INTO pengguna (username, password_hash, nama_lengkap, role, bank_sampah_id, wilayah_rw, is_active)
			VALUES ($1, $2, $3, $4, $5, $6, TRUE)
			RETURNING id::text
		`
		err = repository.DB.QueryRowContext(ctx, queryUser, usernameClean, hashedPwd, req.NamaLengkap, string(req.Role), bsUUID, wilayahRW).Scan(&newUUID)
		if err == nil {
			userID = newUUID
			if req.Role == common.RoleAnggota {
				_, _ = repository.DB.ExecContext(ctx,
					"INSERT INTO anggota (user_id, bank_sampah_id, kode_anggota, status_aktif) VALUES ($1, $2, $3, TRUE) ON CONFLICT DO NOTHING",
					newUUID, bsUUID, generatedKodeAnggota)
			}
			servicepengurus.GetDefaultStore().SyncFromSupabase()
		}
	}

	s.dynamicUsers[usernameClean] = dynamicAccount{
		ID:             userID,
		Username:       usernameClean,
		PasswordHash:   hashedPwd,
		NamaLengkap:    req.NamaLengkap,
		Role:           req.Role,
		KodeAnggota:    generatedKodeAnggota,
		BankSampahID:   bsUUID,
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
			BankSampahID:   &bsUUID,
			NamaBankSampah: &bankSampahName,
			WilayahRW:      &wilayahRW,
		},
		AccessExpiresAt: now.Add(24 * time.Hour),
	}, nil
}

func (s *authServiceImpl) ChangePassword(ctx context.Context, username string, req akun.GantiPasswordRequest) error {
	if err := req.Validate(); err != nil {
		return err
	}
	clean := strings.TrimSpace(strings.ToLower(username))
	if clean == "" {
		return errors.New("identitas akun wajib disertakan")
	}

	s.mu.Lock()
	defer s.mu.Unlock()

	newHash := HashPassword(req.PasswordBaru)

	if repository.DB != nil {
		var userID, currentHash string
		err := repository.DB.QueryRowContext(ctx, `
			SELECT id::text, password_hash FROM pengguna WHERE LOWER(username) = LOWER($1) OR id::text = $1 LIMIT 1
		`, clean).Scan(&userID, &currentHash)
		if err == nil {
			if !VerifyPasswordHash(currentHash, req.PasswordLama) {
				return errors.New("password lama tidak sesuai")
			}
			_, err = repository.DB.ExecContext(ctx, `
				UPDATE pengguna SET password_hash = $1, updated_at = NOW() WHERE id = $2
			`, newHash, userID)
			return err
		}
	}

	if dyn, ok := s.dynamicUsers[clean]; ok {
		if !VerifyPasswordHash(dyn.PasswordHash, req.PasswordLama) {
			return errors.New("password lama tidak sesuai")
		}
		dyn.PasswordHash = newHash
		s.dynamicUsers[clean] = dyn
		return nil
	}

	return nil
}

func (s *authServiceImpl) GetDemoAccounts() []akun.ProfilRingkas {
	res := make([]akun.ProfilRingkas, len(DemoAccountSeed))
	for i, acc := range DemoAccountSeed {
		bsName := acc.BankSampahName
		bsID := acc.BankSampahID
		rw := acc.WilayahRW
		var kAnggota *string
		if acc.KodeAnggota != "" {
			k := acc.KodeAnggota
			kAnggota = &k
		}
		res[i] = akun.ProfilRingkas{
			ID:             acc.ID,
			Username:       acc.Username,
			NamaLengkap:    acc.NamaLengkap,
			Role:           acc.Role,
			KodeAnggota:    kAnggota,
			BankSampahID:   &bsID,
			NamaBankSampah: &bsName,
			WilayahRW:      &rw,
		}
	}
	return res
}
