import type { PortfolioProject } from '@/types/agency';

export const portfolio: PortfolioProject[] = [
  {
    id: 'fresh-bites',
    client: 'Fresh Bites Cafe',
    category: 'web',
    headline: '+142% online order growth via instant WhatsApp ordering and local search visibility.',
    roiBadge: '+142% Orders',
    image: '/images/portfolio/fresh-bites.webp',
  },
  {
    id: 'fitzone',
    client: 'FitZone Gym',
    category: 'app',
    headline: 'Cross-platform iOS & Android member experience with push notifications and class booking.',
    roiBadge: 'iOS & Android',
    image: '/images/portfolio/fitzone.webp',
  },
  {
    id: 'urban-cuts',
    client: 'Urban Cuts Salon',
    category: 'marketing',
    headline: '+85 weekly appointments generated through targeted local creatives and direct booking funnels.',
    roiBadge: '+85 Bookings/wk',
    image: '/images/portfolio/urban-cuts.webp',
  },
  {
    id: 'greenhome',
    client: 'GreenHome Services',
    category: 'seo',
    headline: 'Top 3 Google Map Pack rankings driving consistent inbound residential service calls.',
    roiBadge: 'Top 3 Map Pack',
    image: '/images/portfolio/greenhome.webp',
  },
];
