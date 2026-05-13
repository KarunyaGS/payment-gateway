// Payment status handling screen

'use client';
import { useEffect, useRef } from 'react';
import { PaymentStatus } from '@/types';

interface Props {
  status: PaymentStatus;
  failureReason: string | null;
  canRetry: boolean;
  attemptCount: number;
  maxRetries: number;
  onRetry: () => void;
  onReset: () => void;
}

export default function StatusScreen({
  status, failureReason, canRetry, attemptCount, maxRetries, onRetry, onReset,
}: Props) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => { if (status !== 'processing') headingRef.current?.focus(); }, [status]);

  if (status === 'processing') {
    return (
      <div className="flex flex-col items-center justify-center gap-6 py-16" aria-live="polite" aria-busy="true">
        <div className="relative">
          <div className="w-20 h-20 rounded-full border-4 border-white/10" />
          <div className="absolute inset-0 w-20 h-20 rounded-full border-4 border-t-blue-400 animate-spin" />
          <div className="absolute inset-3 w-14 h-14 rounded-full bg-blue-500/10 flex items-center justify-center">
            <span className="text-2xl">💳</span>
          </div>
        </div>
        <div className="text-center">
          <p className="text-white font-semibold text-lg">Processing Payment</p>
          <p className="text-slate-400 text-sm mt-1">Please wait, do not close this window…</p>
        </div>
        <div className="flex gap-1.5">
          {[0,1,2].map(i => (
            <div key={i} className="w-2 h-2 rounded-full bg-blue-400 animate-bounce"
              style={{ animationDelay: `${i * 0.15}s` }} />
          ))}
        </div>
      </div>
    );
  }

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center gap-5 py-10 text-center" aria-live="polite">
        <div className="w-24 h-24 rounded-full bg-green-500/20 flex items-center justify-center ring-4 ring-green-500/20">
          <div className="w-16 h-16 rounded-full bg-green-500/30 flex items-center justify-center">
            <span className="text-green-400 text-3xl">✓</span>
          </div>
        </div>
        <div>
          <h2 ref={headingRef} tabIndex={-1} className="text-2xl font-bold text-white outline-none">
            Payment Successful!
          </h2>
          <p className="text-slate-400 text-sm mt-2">Your transaction has been processed securely.</p>
        </div>
        <div className="w-full bg-green-500/10 border border-green-500/20 rounded-xl p-4 text-left">
          <p className="text-green-400 text-xs font-medium uppercase tracking-wider">Transaction Complete</p>
          <p className="text-slate-300 text-sm mt-1">A confirmation has been recorded in your history.</p>
        </div>
        <button onClick={onReset}
          className="w-full py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-green-600 to-green-500 text-white hover:from-green-500 hover:to-green-400 transition-all">
          Make Another Payment
        </button>
      </div>
    );
  }

  if (status === 'failed' || status === 'timeout') {
    const isExhausted = attemptCount >= maxRetries;
    return (
      <div className="flex flex-col items-center gap-5 py-10 text-center" aria-live="polite">
        <div className="w-24 h-24 rounded-full bg-red-500/20 flex items-center justify-center ring-4 ring-red-500/20">
          <div className="w-16 h-16 rounded-full bg-red-500/30 flex items-center justify-center">
            <span className="text-red-400 text-3xl">{status === 'timeout' ? '⏱' : '✕'}</span>
          </div>
        </div>
        <div>
          <h2 ref={headingRef} tabIndex={-1} className="text-2xl font-bold text-white outline-none">
            {status === 'timeout' ? 'Request Timed Out' : 'Payment Failed'}
          </h2>
          <p className="text-slate-400 text-sm mt-2">{failureReason ?? 'Something went wrong.'}</p>
        </div>

        <div className="w-full bg-white/5 border border-white/10 rounded-xl p-3">
          <div className="flex justify-between text-xs">
            {[1,2,3].map(i => (
              <div key={i} className={`flex items-center gap-1.5 ${i <= attemptCount ? 'text-red-400' : 'text-slate-600'}`}>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center text-[10px] font-bold
                  ${i < attemptCount ? 'bg-red-500/20 border-red-500' :
                    i === attemptCount ? 'bg-red-500/30 border-red-400' : 'border-slate-600'}`}>
                  {i < attemptCount ? '✕' : i}
                </div>
                Attempt {i}
              </div>
            ))}
          </div>
        </div>

        {isExhausted ? (
          <div className="w-full bg-red-500/10 border border-red-500/20 rounded-xl p-4">
            <p className="text-red-400 text-sm font-medium">Maximum attempts reached</p>
            <p className="text-slate-400 text-xs mt-1">Please use a different card or contact your bank.</p>
          </div>
        ) : canRetry && (
          <button onClick={onRetry}
            className="w-full py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-red-700 to-red-600 text-white hover:from-red-600 hover:to-red-500 transition-all">
            Retry Payment ({maxRetries - attemptCount} attempts left)
          </button>
        )}

        <button onClick={onReset}
          className="w-full py-3.5 rounded-xl font-semibold text-sm border border-white/10 text-slate-400 hover:bg-white/5 transition-all">
          Start Over
        </button>
      </div>
    );
  }

  return null;
}