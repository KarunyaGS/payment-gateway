import { CardType, FormErrors } from '@/types';

export function validateCardHolder(value: string): string | undefined {
  if (!value.trim()) return 'Cardholder name is required';
  if (value.trim().length < 3) return 'Name must be at least 3 characters';
  return undefined;
}

export function validateCardNumber(value: string, cardType: CardType): string | undefined {
  const cleaned = value.replace(/\s/g, '');
  if (!cleaned) return 'Card number is required';
  const expectedLen = cardType === 'amex' ? 15 : 16;
  if (cleaned.length !== expectedLen) return `Must be ${expectedLen} digits`;
  return undefined;
}

export function validateExpiry(value: string): string | undefined {
  if (!value) return 'Expiry date is required';
  const [monthStr, yearStr] = value.split('/');
  const month = parseInt(monthStr, 10);
  const year = parseInt(`20${yearStr}`, 10);
  if (!month || !year || month < 1 || month > 12) return 'Invalid expiry date';
  const now = new Date();
  const expDate = new Date(year, month - 1, 1);
  if (expDate < new Date(now.getFullYear(), now.getMonth(), 1)) {
    return 'Card has expired';
  }
  return undefined;
}

export function validateCVV(value: string, cardType: CardType): string | undefined {
  if (!value) return 'CVV is required';
  const expectedLen = cardType === 'amex' ? 4 : 3;
  if (value.length !== expectedLen) return `CVV must be ${expectedLen} digits`;
  return undefined;
}

export function validateAmount(value: string): string | undefined {
  const num = parseFloat(value);
  if (!value) return 'Amount is required';
  if (isNaN(num) || num <= 0) return 'Enter a valid amount';
  if (num > 1000000) return 'Amount too large';
  return undefined;
}

export function isFormValid(errors: FormErrors): boolean {
  return Object.values(errors).every((e) => e === undefined);
}