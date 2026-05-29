import { NextResponse } from 'next/server';
import midtransClient from 'midtrans-client';

const snap = new midtransClient.Snap({
  isProduction: false,
  serverKey: process.env.MIDTRANS_SERVER_KEY || '',
  clientKey: process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY || ''
});

export async function POST(request) {
  try {
    const body = await request.json();
    const parameter = {
      transaction_details: {
        order_id: body.order_id || `PKG-${Date.now()}`,
        gross_amount: body.amount || 150000 
      }
    };
    
    const transaction = await snap.createTransaction(parameter);
    return NextResponse.json({ token: transaction.token });
  } catch (error) {
    console.error('Midtrans error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}