'use client';
import { useCallback, useRef } from 'react';
import { usePayment } from '@/hooks/usePayment';
import { usePaymentStore } from '@/store/paymentStore';
import CardInput from '@/components/CardInput';
import StatusScreen from '@/components/StatusScreen';
import TransactionHistory from '@/components/TransactionHistory';
import { Currency } from '@/types';

interface FormData {
  cardHolder: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
  amount: number;
  currency: Currency;
}

export default function Home() {
  const { status, attemptCount, failureReason, maxRetries, submitPayment, resetPayment, canRetry } = usePayment();
  const transactions = usePaymentStore((s) => s.transactions);
  const lastPayloadRef = useRef<FormData | null>(null);

  const handleSubmit = useCallback((data: FormData) => {
    lastPayloadRef.current = data;
    submitPayment({
      cardDetails: {
        cardHolder: data.cardHolder,
        cardNumber: data.cardNumber,
        expiry: data.expiry,
        cvv: data.cvv,
      },
      amount: data.amount,
      currency: data.currency,
    });
  }, [submitPayment]);

  const handleRetry = useCallback(() => {
    if (!lastPayloadRef.current) return;
    const data = lastPayloadRef.current;
    submitPayment({
      cardDetails: {
        cardHolder: data.cardHolder,
        cardNumber: data.cardNumber,
        expiry: data.expiry,
        cvv: data.cvv,
      },
      amount: data.amount,
      currency: data.currency,
    });
  }, [submitPayment]);

  const showForm = status === 'idle';

  return (
    <main className="min-h-screen bg-[#f0f4f8] py-12 px-4">
      {/* Header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 bg-white px-4 py-1.5 rounded-full shadow-sm text-xs font-medium text-gray-500 mb-4">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          Secured with 256-bit SSL Encryption
        </div>
        <h1 className="text-4xl font-bold text-gray-900 tracking-tight">
          Payment Gateway
        </h1>
        <p className="text-gray-500 mt-2 text-sm">Fast, secure and seamless transactions</p>
      </div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Left: Payment Panel — dark themed */}
        <div className="lg:col-span-3 bg-[#0f172a] rounded-3xl shadow-2xl p-8 border border-white/5">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-white text-lg font-semibold">Complete Payment</h2>
              <p className="text-slate-400 text-xs mt-0.5">Enter your card details below</p>
            </div>
            <div className="flex gap-2">
              <img src="https://raw.githubusercontent.com/xtendui/xtendui/master/src/assets/media/dummy-image.jpg"
                alt="" className="hidden" />
              <span className="text-[10px] font-bold bg-blue-600 text-white px-2 py-1 rounded">VISA</span>
              <span className="text-[10px] font-bold bg-red-600 text-white px-2 py-1 rounded">MC</span>
              <span className="text-[10px] font-bold bg-green-600 text-white px-2 py-1 rounded">AMEX</span>
            </div>
          </div>

          {showForm ? (
            <CardInput
              onSubmit={handleSubmit}
              isProcessing={status === 'processing'}
              attemptCount={attemptCount}
              maxRetries={maxRetries}
            />
          ) : (
            <StatusScreen
              status={status}
              failureReason={failureReason}
              canRetry={canRetry}
              attemptCount={attemptCount}
              maxRetries={maxRetries}
              onRetry={handleRetry}
              onReset={() => {
                resetPayment();
                lastPayloadRef.current = null;
              }}
            />
          )}
        </div>

        {/* Right: History Panel — light */}
        <div className="lg:col-span-2 bg-white rounded-3xl shadow-lg p-6 border border-gray-100">
          <TransactionHistory transactions={transactions} />
        </div>
      </div>
    </main>
  );
}