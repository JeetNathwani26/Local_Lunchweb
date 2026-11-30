import BentoCard from '../ui/BentoCard';
import PillButton from '../ui/PillButton';
import { pricingTiers } from '@/data/pricing';
import { pricingWhatsAppLink } from '@/lib/whatsapp';
import { clsx } from 'clsx';

export default function PricingTiers() {
  return (
    <section id="pricing" className="py-20">
      <div className="mx-auto max-w-container px-6">
        <h2 className="text-h2-sm md:text-h2 font-light text-light-text dark:text-white mb-4">Transparent pricing</h2>
        <p className="text-body-lg text-light-muted dark:text-dark-muted mb-12">Flat rates. No surprises. No lock-in.</p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pricingTiers.map((tier) => (
            <BentoCard key={tier.id} className={clsx(tier.highlight && 'border-brand-blue ring-1 ring-brand-blue')}>
              {tier.highlight && (
                <span className="text-micro text-brand-cyan mb-3 block">★ Most Popular</span>
              )}
              <h3 className="text-h3 text-light-text dark:text-white">{tier.name}</h3>
              <p className="mt-2 text-display-sm font-light text-light-text dark:text-white">
                {tier.price}
                <span className="text-body text-light-muted dark:text-dark-muted">/{tier.period}</span>
              </p>
              <ul className="mt-4 space-y-2">
                {tier.features.map((f) => (
                  <li key={f} className="text-body text-light-muted dark:text-dark-muted flex gap-2">
                    <span className="text-status-live">✓</span> {f}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <a href={pricingWhatsAppLink(tier.whatsappLabel)} target="_blank" rel="noreferrer">
                  <PillButton variant="whatsapp" size="sm" className="w-full justify-center">
                    {tier.cta}
                  </PillButton>
                </a>
              </div>
            </BentoCard>
          ))}
        </div>
      </div>
    </section>
  );
}
