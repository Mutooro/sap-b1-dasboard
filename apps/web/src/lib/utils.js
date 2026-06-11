import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merge tailwind classes
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

/**
 * Format currency
 */
export function formatCurrency(value, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(value || 0);
}

/**
 * Format number
 */
export function formatNumber(value) {
  return new Intl.NumberFormat('en-US').format(value || 0);
}

/**
 * Format date
 */
export function formatDate(dateString) {
  if (!dateString) return '-';
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

/**
 * Format percentage with trend indicator
 */
export function formatTrend(value) {
  const sign = value > 0 ? '+' : '';
  return `${sign}${value}%`;
}
