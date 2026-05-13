// Real-time card validation improvements

'use client';
import { useState, useCallback } from 'react';
import { CardType, Currency, FormErrors } from '@/types';
import { detectCardType } from '@/utils/cardDetection';
import { formatCardNumber, formatExpiry } from '@/utils/formatting';
import {
  validateCardHolder, validateCardNumber,
  validateExpiry, validateCVV, validateAmount,
} from '@/utils/validation';
import CardPreview from './CardPreview';

interface SubmitData{
  cardHolder: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
  amount: number;
  currency: Currency;
}

interface Props {
  onSubmit: (data: SubmitData) => void;
  isProcessing: boolean;
  attemptCount: number;
  maxRetries: number;
}

export default function CardInput({ onSubmit, isProcessing, attemptCount, maxRetries }: Props) {
  const [cardHolder, setCardHolder] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [amount, setAmount] = useState('');
  const [currency, setCurrency] = useState<Currency>('INR');
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const cardType: CardType = detectCardType(cardNumber);

  const validate = useCallback(() => {
    setErrors({
      cardHolder: validateCardHolder(cardHolder),
      cardNumber: validateCardNumber(cardNumber, cardType),
      expiry: validateExpiry(expiry),
      cvv: validateCVV(cvv, cardType),
      amount: validateAmount(amount),
    });
  }, [cardHolder, cardNumber, expiry, cvv, amount, cardType]);

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    validate();
  };

  const getError = (field: keyof FormErrors) =>
    touched[field] ? errors[field] : undefined;

  const isValid =
    !validateCardHolder(cardHolder) &&
    !validateCardNumber(cardNumber, cardType) &&
    !validateExpiry(expiry) &&
    !validateCVV(cvv, cardType) &&
    !validateAmount(amount);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched({ cardHolder: true, cardNumber: true, expiry: true, cvv: true, amount: true });
    validate();
    if (!isValid) return;
    onSubmit({ cardHolder, cardNumber, expiry, cvv, amount: parseFloat(amount), currency });
  }

  return (
    <div className="space-y-6">
      <CardPreview cardNumber={cardNumber} cardHolder={cardHolder} expiry={expiry} cardType={cardType} />

      <form onSubmit={handleSubmit} noValidate className="space-y-4">

        {/* Cardholder Name */}
        <div>
          <label htmlFor="cardHolder" className="block text-sm font-medium text-gray-700 mb-1">
            Cardholder Name
          </label>
          <input
            id="cardHolder"
            type="text"
            value={cardHolder}
            onChange={(e) => { setCardHolder(e.target.value); validate(); }}
            onBlur={() => handleBlur('cardHolder')}
            aria-describedby={getError('cardHolder') ? 'cardHolder-error' : undefined}
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="John Doe"
          />
          {getError('cardHolder') && (
            <p id="cardHolder-error" role="alert" className="text-red-500 text-xs mt-1">
              {getError('cardHolder')}
            </p>
          )}
        </div>

        {/* Card Number */}
        <div>
          <label htmlFor="cardNumber" className="block text-sm font-medium text-gray-700 mb-1">
            Card Number
            {cardType !== 'unknown' && (
              <span className="ml-2 text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded uppercase">
                {cardType}
              </span>
            )}
          </label>
          <input
            id="cardNumber"
            type="text"
            inputMode="numeric"
            value={cardNumber}
            onChange={(e) => { setCardNumber(formatCardNumber(e.target.value, cardType)); validate(); }}
            onBlur={() => handleBlur('cardNumber')}
            aria-describedby={getError('cardNumber') ? 'cardNumber-error' : undefined}
            className="w-full border rounded-lg px-3 py-2 font-mono focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="4242 4242 4242 4242"
            maxLength={cardType === 'amex' ? 17 : 19}
          />
          {getError('cardNumber') && (
            <p id="cardNumber-error" role="alert" className="text-red-500 text-xs mt-1">
              {getError('cardNumber')}
            </p>
          )}
        </div>

        {/* Expiry + CVV */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="expiry" className="block text-sm font-medium text-gray-700 mb-1">
              Expiry (MM/YY)
            </label>
            <input
              id="expiry"
              type="text"
              inputMode="numeric"
              value={expiry}
              onChange={(e) => { setExpiry(formatExpiry(e.target.value)); validate(); }}
              onBlur={() => handleBlur('expiry')}
              aria-describedby={getError('expiry') ? 'expiry-error' : undefined}
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="MM/YY"
              maxLength={5}
            />
            {getError('expiry') && (
              <p id="expiry-error" role="alert" className="text-red-500 text-xs mt-1">
                {getError('expiry')}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="cvv" className="block text-sm font-medium text-gray-700 mb-1">
              CVV {cardType === 'amex' && <span className="text-xs text-gray-400">(4 digits)</span>}
            </label>
            <input
              id="cvv"
              type="password"
              inputMode="numeric"
              value={cvv}
              onChange={(e) => {
                setCvv(e.target.value.replace(/\D/g, '').slice(0, cardType === 'amex' ? 4 : 3));
                validate();
              }}
              onBlur={() => handleBlur('cvv')}
              aria-describedby={getError('cvv') ? 'cvv-error' : undefined}
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="•••"
            />
            {getError('cvv') && (
              <p id="cvv-error" role="alert" className="text-red-500 text-xs mt-1">
                {getError('cvv')}
              </p>
            )}
          </div>
        </div>

        {/* Amount + Currency */}
        <div>
          <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-1">
            Amount
          </label>
          <div className="flex gap-2">
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value as Currency)}
              aria-label="Currency"
              className="border rounded-lg px-2 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            >
              <option value="INR">INR</option>
              <option value="USD">USD</option>
            </select>
            <input
              id="amount"
              type="number"
              value={amount}
              onChange={(e) => { setAmount(e.target.value); validate(); }}
              onBlur={() => handleBlur('amount')}
              aria-describedby={getError('amount') ? 'amount-error' : undefined}
              className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="0.00"
              min="0"
              step="0.01"
            />
          </div>
          {getError('amount') && (
            <p id="amount-error" role="alert" className="text-red-500 text-xs mt-1">
              {getError('amount')}
            </p>
          )}
        </div>

        {attemptCount > 0 && (
          <p className="text-sm text-gray-400 text-center">
            Attempt {attemptCount} of {maxRetries}
          </p>
        )}
        <button
          type="submit"
          disabled={!isValid || isProcessing}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700 transition-colors"
        >
          {isProcessing ? 'Processing…' : 'Pay Now'}
        </button>
      </form>
    </div>
  );
}