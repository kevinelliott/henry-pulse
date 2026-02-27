import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder', {
  apiVersion: '2024-06-20',
})

export const PLANS = {
  free: {
    name: 'Free',
    price: 0,
    surveys: 1,
    responses: 100,
    features: ['1 active survey', '100 responses/mo', 'Basic NPS dashboard', 'Email support'],
  },
  starter: {
    name: 'Starter',
    price: 9,
    priceId: process.env.STRIPE_STARTER_PRICE_ID,
    surveys: 5,
    responses: 1000,
    features: ['5 active surveys', '1,000 responses/mo', 'Advanced analytics', 'QR codes', 'Priority support'],
  },
  growth: {
    name: 'Growth',
    price: 29,
    priceId: process.env.STRIPE_GROWTH_PRICE_ID,
    surveys: -1,
    responses: -1,
    features: ['Unlimited surveys', 'Unlimited responses', 'API access', 'MCP integration', 'White-label', 'Dedicated support'],
  },
}
