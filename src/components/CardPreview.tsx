// Live card preview UI updates

'use client';
import { CardType } from '@/types';

interface Props {
  cardNumber: string;
  cardHolder: string;
  expiry: string;
  cardType: CardType;
}

const gradients: Record<CardType, string> = {
  visa:       'from-[#1a1f71] via-[#1565c0] to-[#0d47a1]',
  mastercard: 'from-[#1a0000] via-[#b71c1c] to-[#e65100]',
  amex:       'from-[#003300] via-[#1b5e20] to-[#004d40]',
  unknown:    'from-[#0f172a] via-[#1e293b] to-[#0f172a]',
};

const cardLogos: Record<CardType, string> = {
  visa: 'VISA',
  mastercard: 'MC',
  amex: 'AMEX',
  unknown: '',
};

export default function CardPreview({ cardNumber, cardHolder, expiry, cardType }: Props) {
  // Clean the number and build groups of 4 with • for missing digits
  const raw = cardNumber.replace(/\s/g, '');
  
  let groups: string[];
  if (cardType === 'amex') {
    // Amex: 4-6-5
    groups = [
      (raw.slice(0, 4) || '').padEnd(4, '•'),
      (raw.slice(4, 10) || '').padEnd(6, '•'),
      (raw.slice(10, 15) || '').padEnd(5, '•'),
    ];
  } else {
    // Others: 4-4-4-4
    groups = [
      (raw.slice(0, 4) || '').padEnd(4, '•'),
      (raw.slice(4, 8) || '').padEnd(4, '•'),
      (raw.slice(8, 12) || '').padEnd(4, '•'),
      (raw.slice(12, 16) || '').padEnd(4, '•'),
    ];
  }

  return (
    <div
      className={`relative w-full h-52 rounded-2xl bg-gradient-to-br ${gradients[cardType]} p-6 shadow-2xl overflow-hidden select-none mb-6`}
      aria-label="Card preview"
    >
      {/* Decorative circles */}
      <div className="absolute -top-10 -right-10 w-48 h-48 bg-white/5 rounded-full" />
      <div className="absolute -bottom-12 -left-6 w-40 h-40 bg-white/5 rounded-full" />

      {/* Top row */}
      <div className="relative flex justify-between items-start">
        {/* Chip */}
        <div className="w-11 h-8 bg-gradient-to-br from-yellow-300 to-yellow-500 rounded-md flex items-center justify-center">
          <div className="grid grid-cols-2 gap-px">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="w-1.5 h-1.5 bg-yellow-600/40 rounded-sm" />
            ))}
          </div>
        </div>

        {/* Card type badge */}
        {cardType !== 'unknown' && (
          <span className="text-white font-black text-lg tracking-widest opacity-90">
            {cardLogos[cardType]}
          </span>
        )}
      </div>

      {/* Card Number */}
      <div className="relative mt-6 flex gap-3">
        {groups.map((group, i) => (
          <span
            key={i}
            className="font-mono text-white text-lg tracking-[0.2em] font-medium"
          >
            {group}
          </span>
        ))}
      </div>

      {/* Bottom row */}
      <div className="relative mt-4 flex justify-between items-end">
        <div>
          <p className="text-white/40 text-[9px] uppercase tracking-widest mb-0.5">Card Holder</p>
          <p className="text-white text-sm font-semibold tracking-wider truncate max-w-[180px] uppercase">
            {cardHolder || 'YOUR NAME'}
          </p>
        </div>
        <div className="text-right">
          <p className="text-white/40 text-[9px] uppercase tracking-widest mb-0.5">Expires</p>
          <p className="text-white text-sm font-semibold tracking-wider">
            {expiry || 'MM/YY'}
          </p>
        </div>
      </div>
    </div>
  );
}