package daftar_anggota

import (
	"strings"

	modelanggota "bankami/backend/internal/model/pengurus/daftar_anggota"
	servicepengurus "bankami/backend/internal/service/pengurus"
)

// AnggotaPosService mendefinisikan kontrak logika bisnis Fitur 6: Daftar Anggota Pos RW
type AnggotaPosService interface {
	GetDaftarAnggota(filter modelanggota.PencarianAnggotaPosFilter) ([]modelanggota.ItemAnggotaPos, error)
}

type anggotaPosServiceImpl struct {
	store *servicepengurus.PosStore
}

func NewAnggotaPosService(store *servicepengurus.PosStore) AnggotaPosService {
	if store == nil {
		store = servicepengurus.GetDefaultStore()
	}
	return &anggotaPosServiceImpl{store: store}
}

func (s *anggotaPosServiceImpl) GetDaftarAnggota(filter modelanggota.PencarianAnggotaPosFilter) ([]modelanggota.ItemAnggotaPos, error) {
	s.store.Mu.RLock()
	defer s.store.Mu.RUnlock()

	if strings.TrimSpace(filter.KataKunci) == "" {
		res := make([]modelanggota.ItemAnggotaPos, len(s.store.Members))
		copy(res, s.store.Members)
		return res, nil
	}

	kw := strings.ToLower(strings.TrimSpace(filter.KataKunci))
	var filtered []modelanggota.ItemAnggotaPos
	for _, m := range s.store.Members {
		if strings.Contains(strings.ToLower(m.NamaLengkap), kw) ||
			strings.Contains(strings.ToLower(m.KodeAnggota), kw) ||
			strings.Contains(strings.ToLower(m.Username), kw) {
			filtered = append(filtered, m)
		}
	}
	return filtered, nil
}
