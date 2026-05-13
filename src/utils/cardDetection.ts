import { CardType } from '@/types';

export function detectCardType(cardNumber: string): CardType {
  const cleaned = cardNumber.replace(/\s/g, '');
  if (/^4/.test(cleaned)) return 'visa';
  if (/^5[1-5]/.test(cleaned) || /^2[2-7]/.test(cleaned)) return 'mastercard';
  if (/^3[47]/.test(cleaned)) return 'amex';
  return 'unknown';
}

export const cardTypeLabels: Record<CardType, string> = {
  visa: 'VISA',
  mastercard: 'Mastercard',
  amex: 'Amex',
  unknown: '',
};