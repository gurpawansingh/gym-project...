export const terms = [
  { id: 'monthly', label: 'Monthly', unit: 'month' },
  { id: 'quarterly', label: 'Quarterly', unit: 'quarter' },
  { id: 'half-yearly', label: 'Half-yearly', unit: '6 months' },
  { id: 'yearly', label: 'Yearly', unit: 'year' },
];

export const plans = [
  {
    name: 'Open Gym',
    description: 'A training floor and the freedom to use it at your own pace.',
    prices: { monthly: 1499, quarterly: 3999, 'half-yearly': 7599, yearly: 13999 },
    benefits: ['Gym floor access', 'Free weights and machines', 'New member induction'],
  },
  {
    name: 'All Access',
    description: 'Mix your own workouts with coach-led sessions throughout the week.',
    prices: { monthly: 2499, quarterly: 6799, 'half-yearly': 11999, yearly: 21999 },
    benefits: ['Everything in Open Gym', 'Group conditioning classes', 'Guided mobility sessions'],
    featured: true,
  },
  {
    name: 'Personal Coaching',
    description: 'Hands-on support and a program built around your goals.',
    prices: { monthly: 4499, quarterly: 11999, 'half-yearly': 21999, yearly: 41999 },
    benefits: ['Everything in All Access', 'Four one-on-one sessions per month', 'Training plan and progress reviews'],
  },
];

export const formatPrice = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
}).format;
