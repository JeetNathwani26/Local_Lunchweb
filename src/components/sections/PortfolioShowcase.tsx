import BentoCard from '../ui/BentoCard';
import { portfolio } from '@/data/portfolio';

export default function PortfolioShowcase() {
  return (
    <section id="projects" className="py-20">
      <div className="mx-auto max-w-container px-6">
        <h2 className="text-h2-sm md:text-h2 font-light text-light-text dark:text-white mb-12">Client results</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {portfolio.map((p) => (
            <BentoCard key={p.id} statusBadge={p.roiBadge}>
              <span className="text-micro text-brand-cyan uppercase">{p.category}</span>
              <h3 className="mt-2 text-h3 text-light-text dark:text-white">{p.client}</h3>
              <p className="mt-2 text-body text-light-muted dark:text-dark-muted">{p.headline}</p>
            </BentoCard>
          ))}
        </div>
      </div>
    </section>
  );
}
