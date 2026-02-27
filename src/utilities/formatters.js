// Utility helpers live here to keep logic out of UI components.
// This file holds tiny formatting helpers to keep components clean.
export const formatPrice = (value) => {
  if (!Number.isFinite(value)) {
    return '₱0';
  }

  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    maximumFractionDigits: 0
  }).format(value);
};
