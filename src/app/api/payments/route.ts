import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';

// Razorpay order creation
export async function POST(req: NextRequest) {
  try {
    const { plan, billing_cycle, employer_id } = await req.json();

    const PLAN_PRICES: Record<string, Record<string, number>> = {
      starter:      { monthly: 99900,  yearly: 899900  },
      professional: { monthly: 249900, yearly: 2249900 },
      enterprise:   { monthly: 599900, yearly: 5399900 },
    };

    const amount = PLAN_PRICES[plan]?.[billing_cycle];
    if (!amount) {
      return NextResponse.json({ error: 'Invalid plan or billing cycle' }, { status: 400 });
    }

    const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!keyId || !keySecret) {
      return NextResponse.json({ error: 'Razorpay not configured' }, { status: 500 });
    }

    const auth = Buffer.from(`${keyId}:${keySecret}`).toString('base64');

    const orderRes = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Basic ${auth}`,
      },
      body: JSON.stringify({
        amount,
        currency: 'INR',
        receipt: `bc_${employer_id}_${Date.now()}`,
        notes: { plan, billing_cycle, employer_id },
      }),
    });

    if (!orderRes.ok) {
      const err = await orderRes.json();
      throw new Error((err as { error?: { description?: string } }).error?.description || 'Razorpay order creation failed');
    }

    const order = await orderRes.json() as { id: string; amount: number; currency: string };
    return NextResponse.json({
      success: true,
      data: {
        order_id: order.id,
        amount: order.amount,
        currency: order.currency,
        key: keyId,
      },
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Payment initialization failed';
    console.error('Razorpay order error:', error);
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

// Verify payment signature
export async function PUT(req: NextRequest) {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = await req.json() as {
      razorpay_order_id: string;
      razorpay_payment_id: string;
      razorpay_signature: string;
    };

    const body = `${razorpay_order_id}|${razorpay_payment_id}`;
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET || '')
      .update(body)
      .digest('hex');

    if (expectedSignature !== razorpay_signature) {
      return NextResponse.json({ success: false, error: 'Invalid signature' }, { status: 400 });
    }

    return NextResponse.json({ success: true, message: 'Payment verified' });
  } catch (error) {
    console.error('Payment verification error:', error);
    return NextResponse.json({ success: false, error: 'Verification failed' }, { status: 500 });
  }
}
