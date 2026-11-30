// Agency domain types

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface PortfolioProject {
  id: string;
  client: string;
  category: 'web' | 'app' | 'seo' | 'marketing';
  headline: string;
  roiBadge: string;
  image: string;
}

export interface PricingTier {
  id: string;
  name: string;
  price: string;
  period: 'one-time' | 'month';
  highlight: boolean;
  features: string[];
  cta: string;
  whatsappLabel: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface AboutMetric {
  value: string;
  label: string;
}
