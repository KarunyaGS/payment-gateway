export type CardType = 'visa' | 'mastercard' | 'amex' | 'unknown';
export type Currency = 'INR' | 'USD';
export type PaymentStatus = 'idle' | 'processing' | 'success' | 'failed' | 'timeout';

export interface CardDetails {
  cardNumber: string;
  cardHolder: string;
  expiry: string;
  cvv: string;
}

export interface PaymentPayload {
  transactionId: string;
  cardDetails: CardDetails;
  amount: number;
  currency: Currency;
  attempt: number;
}

export interface Transaction {
  id: string;
  amount: number;
  currency: Currency;
  status: 'success' | 'failed' | 'timeout';
  timestamp: string;
  failureReason?: string;
  attempts: number;
}

export interface FormErrors {
  cardHolder?: string;
  cardNumber?: string;
  expiry?: string;
  cvv?: string;
  amount?: string;
}

export interface GatewayResponse {
  success: boolean;
  transactionId: string;
  failureReason?: string;
}