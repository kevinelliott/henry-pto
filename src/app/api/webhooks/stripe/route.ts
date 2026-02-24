import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  const body = await req.text()
  const sig = req.headers.get('stripe-signature') || ''

  try {
    const event = JSON.parse(body)

    switch (event.type) {
      case 'checkout.session.completed':
      case 'customer.subscription.created':
      case 'customer.subscription.updated':
        console.log('Stripe subscription event:', event.type)
        break
      case 'customer.subscription.deleted':
        console.log('Stripe subscription cancelled:', event.type)
        break
      default:
        console.log('Unhandled Stripe event:', event.type)
    }

    return NextResponse.json({ received: true })
  } catch (err) {
    console.error('Stripe webhook error:', err, 'sig:', sig)
    return NextResponse.json({ error: 'Webhook error' }, { status: 400 })
  }
}
