package riwayat_setoran

import (
	modelriwayat "bankami/backend/internal/model/pengurus/riwayat_setoran"
	servicepengurus "bankami/backend/internal/service/pengurus"
)

// ArsipSetoranPosService mendefinisikan kontrak logika bisnis Fitur 4: Riwayat Setoran Pos
type ArsipSetoranPosService interface {
	GetDaftarRiwayat(filter modelriwayat.FilterRiwayatSetoranPos) ([]modelriwayat.ItemRiwayatSetoranPos, error)
}

type arsipSetoranPosServiceImpl struct {
	store *servicepengurus.PosStore
}

func NewArsipSetoranPosService(store *servicepengurus.PosStore) ArsipSetoranPosService {
	if store == nil {
		store = servicepengurus.GetDefaultStore()
	}
	return &arsipSetoranPosServiceImpl{store: store}
}

func (s *arsipSetoranPosServiceImpl) GetDaftarRiwayat(filter modelriwayat.FilterRiwayatSetoranPos) ([]modelriwayat.ItemRiwayatSetoranPos, error) {
	s.store.Mu.RLock()
	defer s.store.Mu.RUnlock()

	var result []modelriwayat.ItemRiwayatSetoranPos
	for _, h := range s.store.History {
		if filter.Status != nil && h.Status != *filter.Status {
			continue
		}
		if filter.HanyaManual != nil && *filter.HanyaManual && !h.IsManual {
			continue
		}
		result = append(result, h)
	}
	return result, nil
}
