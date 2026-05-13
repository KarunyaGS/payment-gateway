// Transaction persistence improvements

'use client';
import { useState } from 'react';
import { Transaction } from '@/types';

interface Props {
  transactions: Transaction[];
}

const statusStyles: Record<string, string> = {
  success: 'bg-green-100 text-green-700',
  failed: 'bg-red-100 text-red-700',
  timeout: 'bg-yellow-100 text-yellow-700',
};

export default function TransactionHistory({ transactions }: Props) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  if (transactions.length === 0) {
    return (
      <div className="text-center text-gray-400 py-12 text-sm">
        <p className="text-4xl mb-3">📋</p>
        <p>No transactions yet.</p>
        <p>Your payment history will appear here.</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-700 mb-4">Transaction History</h2>
      <ul className="space-y-2" aria-label="Transaction history">
        {transactions.map((tx) => {
          const isOpen = selectedId === tx.id;
          return (
            <li key={tx.id}>
              <button
                onClick={() => setSelectedId(isOpen ? null : tx.id)}
                className="w-full text-left border rounded-xl px-4 py-3 hover:bg-gray-50 transition-colors"
                aria-expanded={isOpen}
              >
                <div className="flex justify-between items-center">
                  <span className="text-xs font-mono text-gray-400">{tx.id.slice(0, 8)}…</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusStyles[tx.status]}`}>
                    {tx.status}
                  </span>
                </div>
                <div className="flex justify-between mt-1">
                  <span className="font-semibold text-gray-800">
                    {tx.currency} {tx.amount.toFixed(2)}
                  </span>
                  <span className="text-gray-400 text-xs">
                    {new Date(tx.timestamp).toLocaleString()}
                  </span>
                </div>

                {isOpen && (
                  <div className="mt-3 pt-3 border-t text-xs text-gray-600 space-y-1 text-left">
                    <p><span className="font-medium">Transaction ID:</span> {tx.id}</p>
                    <p><span className="font-medium">Total Attempts:</span> {tx.attempts}</p>
                    {tx.failureReason && (
                      <p><span className="font-medium">Failure Reason:</span> {tx.failureReason}</p>
                    )}
                  </div>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}