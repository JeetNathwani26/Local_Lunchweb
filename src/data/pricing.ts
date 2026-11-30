import type { PricingTier } from '@/types/agency';

export const pricingTiers: PricingTier[] = [
  {
    id: 'website-creation',
    name: 'Website Creation',
    price: '$499',
    period: 'one-time',
    highlight: true,
    features: [
      'Custom mobile-first design',
      'SEO foundation & speed setup',
      'WhatsApp booking integration',
      '14-day turnaround guaranteed',
    ],
    cta: 'Order via WhatsApp',
    whatsappLabel: 'Website Creation ($499)',
  },
  {
    id: 'website-support',
    name: 'Website Support',
    price: '$49',
    period: 'month',
    highlight: false,
    features: [
      'High-speed hosting & SSL',
      'Unlimited small updates & text edits',
      'Monthly visitor analytics',
      '24/7 uptime monitoring',
    ],
    cta: 'Subscribe via WhatsApp',
    whatsappLabel: 'Website Support ($49/mo)',
  },
  {
    id: 'seo',
    name: 'Local SEO',
    price: '$199',
    period: 'month',
    highlight: false,
    features: [
      'Google Business Profile boost',
      'Local business citation building',
      'Targeted keyword optimization',
      'Monthly ranking & calls audit',
    ],
    cta: 'Start via WhatsApp',
    whatsappLabel: 'Local SEO ($199/mo)',
  },
  {
    id: 'marketing',
    name: 'Performance Marketing',
    price: '$299',
    period: 'month',
    highlight: false,
    features: [
      'Meta & Google Ad management',
      'High-converting local creatives',
      'WhatsApp direct conversion tracking',
      'Weekly ROI & booking breakdown',
    ],
    cta: 'Inquire via WhatsApp',
    whatsappLabel: 'Performance Marketing ($299/mo)',
  },
];
