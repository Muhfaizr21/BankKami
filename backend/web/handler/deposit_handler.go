package handler

import "net/http"

// DepositHandler defines the interface for deposit HTTP handlers
type DepositHandler interface {
	Create() func(w http.ResponseWriter, r *http.Request)
	GetByID() func(w http.ResponseWriter, r *http.Request)
	ListByUser() func(w http.ResponseWriter, r *http.Request)
}
