package service

import "bankami/backend/internal/model"

// DepositService mendefinisikan kontrak logika bisnis untuk setoran
type DepositService interface {
	Create(deposit *model.Deposit) error
	GetByID(id string) (*model.Deposit, error)
	ListByUser(userID string) ([]model.Deposit, error)
}
