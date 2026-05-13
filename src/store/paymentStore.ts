// Zustand localStorage persistence added

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { PaymentStatus, Transaction } from '@/types';

interface PaymentStore {
  status: PaymentStatus;
  currentTransactionId: string | null;
  attemptCount: number;
  failureReason: string | null;
  transactions: Transaction[];
  setStatus: (status: PaymentStatus) => void;
  setTransactionId: (id: string) => void;
  incrementAttempt: () => void;
  resetAttempts: () => void;
  setFailureReason: (reason: string | null) => void;
  addOrUpdateTransaction: (tx: Transaction) => void;
  resetPayment: () => void;
}

export const usePaymentStore = create<PaymentStore>()(
  persist(
    (set) => ({
      status: 'idle',
      currentTransactionId: null,
      attemptCount: 0,
      failureReason: null,
      transactions: [],

      setStatus: (status) => set({ status }),
      setTransactionId: (id) => set({ currentTransactionId: id }),
      incrementAttempt: () => set((s) => ({ attemptCount: s.attemptCount + 1 })),
      resetAttempts: () => set({ attemptCount: 0 }),
      setFailureReason: (reason) => set({ failureReason: reason }),
      addOrUpdateTransaction: (tx) =>
        set((s) => {
          const exists = s.transactions.findIndex((t) => t.id === tx.id);
          if (exists >= 0) {
            const updated = [...s.transactions];
            updated[exists] = tx;
            return { transactions: updated };
          }
          return { transactions: [tx, ...s.transactions] };
        }),
      resetPayment: () =>
        set({
          status: 'idle',
          currentTransactionId: null,
          attemptCount: 0,
          failureReason: null,
        }),
    }),
    {
      name: 'payment-store',
      partialize: (s) => ({ transactions: s.transactions }),
    }
  )
);