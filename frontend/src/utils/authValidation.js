import { AUTH_CONFIG } from '../constants/authConstants';

/**
 * Fungsi murni (Pure Functions) untuk validasi form Login dan Register
 * Menerapkan Single Responsibility Principle (SRP)
 */

export const validateLoginForm = ({ identifier, password }) => {
  const errors = {};
  const cleanId = (identifier || '').trim();

  if (!cleanId) {
    errors.identifier = 'Username atau alamat email wajib diisi (FR-01).';
  }

  if (!password) {
    errors.password = 'Kata sandi wajib diisi.';
  } else if (password.length < 6) {
    errors.password = 'Kata sandi minimal 6 karakter.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export const validateRegisterForm = ({
  fullName,
  identifier,
  password,
  wasteBankId,
}) => {
  const errors = {};

  if (!(fullName || '').trim() || fullName.trim().length < 3) {
    errors.fullName = 'Nama lengkap wajib diisi minimal 3 karakter.';
  }

  if (!(identifier || '').trim()) {
    errors.identifier = 'Alamat email atau username wajib diisi.';
  }

  if (!wasteBankId) {
    errors.wasteBankId = 'Unit pos bank sampah wajib dipilih.';
  }

  if (!password) {
    errors.password = 'Kata sandi wajib diisi.';
  } else if (password.length < AUTH_CONFIG.MIN_PASSWORD_LENGTH) {
    errors.password = `Kata sandi minimal ${AUTH_CONFIG.MIN_PASSWORD_LENGTH} karakter.`;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};
