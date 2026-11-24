package setoran_manual

import (
	"fmt"
	"time"

	"bankami/backend/internal/model/common"
	modelpengurus "bankami/backend/internal/model/pengurus"
	modelmanual "bankami/backend/internal/model/pengurus/setoran_manual"
	servicepengurus "bankami/backend/internal/service/pengurus"
)

// InputManualService mendefinisikan kontrak logika bisnis Fitur 3: Input Setoran Manual
type InputManualService interface {
	CatatSetoranManual(req modelmanual.InputSetoranManualRequest) (*modelmanual.SetoranManualResponse, error)
}

type inputManualServiceImpl struct {
	store *servicepengurus.PosStore
}

func NewInputManualService(store *servicepengurus.PosStore) InputManualService {
	if store == nil {
		store = servicepengurus.GetDefaultStore()
	}
	return &inputManualServiceImpl{store: store}
}

func (s *inputManualServiceImpl) generateUniqueManualID() string {
	seq := len(s.store.Queue) + len(s.store.History) + 20
	for {
		candidate := fmt.Sprintf("MAN-2026-%03d", seq)
		exists := false
		for _, q := range s.store.Queue {
			if q.ID == candidate {
				exists = true
				break
			}
		}
		if !exists {
			for _, h := range s.store.History {
				if h.SetoranID == candidate || h.KodeSetoran == candidate {
					exists = true
					break
				}
			}
		}
		if !exists {
			return candidate
		}
		seq++
	}
}

func (s *inputManualServiceImpl) CatatSetoranManual(req modelmanual.InputSetoranManualRequest) (*modelmanual.SetoranManualResponse, error) {
	if err := req.Validate(); err != nil {
		return nil, err
	}

	s.store.Mu.Lock()
	defer s.store.Mu.Unlock()

	newID := s.generateUniqueManualID()
	tanpaVerifikasiKedua := req.RequiresSingleStaffAuditFlag()

	memberDisplayName := req.AnggotaID
	for _, m := range s.store.Members {
		if m.KodeAnggota == req.AnggotaID {
			memberDisplayName = m.NamaLengkap
			break
		}
	}

	normCategory := servicepengurus.NormalizeStandardCategoryName(req.KategoriID)

	queueItem := modelpengurus.StaffQueueItem{
		ID:                 newID,
		MemberCode:         req.AnggotaID,
		MemberName:         memberDisplayName,
		SubmittedAt:        time.Now().Format("15:04 WIB"),
		Category:           normCategory,
		EstimatedWeightKg:  req.BeratTimbanganKg,
		Confidence:         1.0,
		Status:             "SIAP_TIMBANG",
		PriorityGroup:      "SIAP_TIMBANG",
		IsDuplicateSuspect: false,
		PHashDistance:      99,
		SHA256Short:        "MANUAL-POS-RW04",
		PhotoName:          "tanpa_foto_hp.manual",
		Version:            1,
		Notes:              fmt.Sprintf("Setoran fisik meja timbang. %s Penanda audit: tanpa verifikasi kedua=%v.", req.CatatanPencatatan, tanpaVerifikasiKedua),
		IsManual:           true,
	}

	s.store.Queue = append(s.store.Queue, queueItem)

	// Simpan permanen ke PostgreSQL Supabase (tabel setoran & log_audit)
	servicepengurus.PersistManualDepositToSupabase(
		newID,
		req.AnggotaID,
		normCategory,
		req.BeratTimbanganKg,
		req.JadwalSesi,
		queueItem.Notes,
		req.IdempotencyKey,
		tanpaVerifikasiKedua,
	)

	return &modelmanual.SetoranManualResponse{
		SetoranID:            newID,
		KodeSetoran:          newID,
		Status:               common.StatusMenungguVerifikasi,
		IsManual:             true,
		TanpaVerifikasiKedua: tanpaVerifikasiKedua,
		LabelAudit:           "Penanda audit otomatis 'tanpa verifikasi kedua' diterapkan",
		CreatedAt:            time.Now(),
	}, nil
}
