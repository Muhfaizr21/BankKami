package controller

import (
	"net/http"

	"bankami/backend/internal/service"
	"bankami/backend/internal/view"
)

// DepositController menangani request HTTP untuk setoran (Controller Layer)
type DepositController struct {
	depositService service.DepositService
}

func NewDepositController(svc service.DepositService) *DepositController {
	return &DepositController{depositService: svc}
}

// Create menangani endpoint POST /api/v1/deposits
func (c *DepositController) Create(w http.ResponseWriter, r *http.Request) {
	view.SendSuccess(w, "Setoran berhasil diunggah", nil)
}

// GetByID menangani endpoint GET /api/v1/deposits/{id}
func (c *DepositController) GetByID(w http.ResponseWriter, r *http.Request) {
	view.SendSuccess(w, "Detail setoran ditemukan", nil)
}
