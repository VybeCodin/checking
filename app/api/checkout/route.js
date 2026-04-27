import Stripe from 'stripe';
import { NextResponse } from 'next/server';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const products = {
  starter: {
    name: 'Starter Pack',
    description: '7-day introductory meditation course',
    price: 999, // $9.99
  },
  essential: {
    name: 'Essential Bundle',
    description: '30-day guided meditation program with sleep content',
    price: 2499, // $24.99
  },
  deep_calm: {
    name: 'Deep Calm Collection',
    description: 'Full access to 200+ premium meditations & sleep resources',
    price: 4999, // $49.99
  },
  lifetime: {
    name: 'Lifetime Access',
    description: 'Unlock everything — forever. All current & future content.',
    price: 14999, // $149.99
  },
  sleep_series: {
    name: 'Sleep Series',
    description: '21-night sleep program with sleepcasts & soundscapes',
    price: 1999, // $19.99
  },
  focus_flow: {
    name: 'Focus & Flow',
    description: '14-day focus & productivity meditation program',
    price: 1499, // $14.99
  },
};

export async function POST(request) {
  try {
    const { productId } = await request.json();

    const product = products[productId];
    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 400 });
    }

    const origin = request.headers.get('origin') || 'http://localhost:3000';

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: product.name,
              description: product.description,
            },
            unit_amount: product.price,
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${origin}/shop/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/shop/cancel`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    return NextResponse.json(
      { error: err.message },
      { status: 500 }
    );
  }
}
