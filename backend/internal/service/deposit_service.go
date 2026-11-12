package service

import "bankami/backend/model"

// DepositService defines the interface for deposit operations
type DepositService interface {
	Create(*model.Deposit) error
	GetByID(string) (*model.Deposit, error)
	ListByUser(string) ([]model.Deposit, error)
}