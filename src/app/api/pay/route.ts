// Mock payment gateway simulation

import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { transactionId } = body;
  const rand = Math.random();

  if (rand < 0.15) {
    await new Promise((res) => setTimeout(res, 8000));
    return NextResponse.json({
      success: false,
      transactionId,
      failureReason: 'Gateway timeout',
    });
  }

  await new Promise((res) => setTimeout(res, 1500));

  if (rand < 0.40) {
    const reasons = ['Insufficient funds', 'Card declined', 'Invalid card details'];
    const reason = reasons[Math.floor(Math.random() * reasons.length)];
    return NextResponse.json(
      { success: false, transactionId, failureReason: reason },
      { status: 402 }
    );
  }

  return NextResponse.json({ success: true, transactionId });
}