// Retry logic for failed transactions

'use client';
import { useRef } from 'react';
import { usePaymentStore } from '@/store/paymentStore';
import { Currency, Transaction } from '@/types';

const MAX_RETRIES = 3;
const TIMEOUT_MS = 6000;

interface SubmitPayload {
  cardDetails: {
    cardHolder: string;
    cardNumber: string;
    expiry: string;
    cvv: string;
  };
  amount: number;
  currency: Currency;
}

export function usePayment() {
  const {
    status, attemptCount, currentTransactionId, failureReason,
    setStatus, setTransactionId, incrementAttempt,
    setFailureReason, addOrUpdateTransaction, resetPayment,
  } = usePaymentStore();

  const abortRef = useRef<AbortController | null>(null);

  async function submitPayment(payload: SubmitPayload) {
    if (attemptCount >= MAX_RETRIES) return;

    let txId = currentTransactionId;
    if (!txId) {
      txId = crypto.randomUUID();
      setTransactionId(txId);
    }

    incrementAttempt();
    setStatus('processing');
    setFailureReason(null);

    abortRef.current = new AbortController();
    const timeoutId = setTimeout(() => abortRef.current?.abort(), TIMEOUT_MS);

    try {
      const res = await fetch('/api/pay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...payload,
          transactionId: txId,
          attempt: attemptCount + 1,
        }),
        signal: abortRef.current.signal,
      });

      clearTimeout(timeoutId);
      const data = await res.json();

      if (data.success) {
        setStatus('success');
        const tx: Transaction = {
          id: txId,
          amount: payload.amount,
          currency: payload.currency,
          status: 'success',
          timestamp: new Date().toISOString(),
          attempts: attemptCount + 1,
        };
        addOrUpdateTransaction(tx);
      } else {
        setStatus('failed');
        setFailureReason(data.failureReason ?? 'Payment failed');
        const tx: Transaction = {
          id: txId,
          amount: payload.amount,
          currency: payload.currency,
          status: 'failed',
          timestamp: new Date().toISOString(),
          failureReason: data.failureReason,
          attempts: attemptCount + 1,
        };
        addOrUpdateTransaction(tx);
      }
    } catch (err: unknown) {
      clearTimeout(timeoutId);
      const isAbort = err instanceof Error && err.name === 'AbortError';
      setStatus(isAbort ? 'timeout' : 'failed');
      const reason = isAbort ? 'Request timed out' : 'Network error. Please try again.';
      setFailureReason(reason);
      const tx: Transaction = {
        id: txId,
        amount: payload.amount,
        currency: payload.currency,
        status: isAbort ? 'timeout' : 'failed',
        timestamp: new Date().toISOString(),
        failureReason: reason,
        attempts: attemptCount + 1,
      };
      addOrUpdateTransaction(tx);
    }
  }

  return {
    status,
    attemptCount,
    failureReason,
    maxRetries: MAX_RETRIES,
    submitPayment,
    resetPayment,
    canRetry: attemptCount < MAX_RETRIES && (status === 'failed' || status === 'timeout'),
  };
}