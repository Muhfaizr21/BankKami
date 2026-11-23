package repository

import "bankami/backend/internal/model"

// DepositRepository mendefinisikan kontrak akses data ke database (Model Layer - Data Access)
type DepositRepository interface {
	Save(deposit *model.Deposit) error
	FindByID(id string) (*model.Deposit, error)
	FindByUserID(userID string) ([]model.Deposit, error)
}
