import BentoCard from '../ui/BentoCard';
import { services } from '@/data/services';

export default function CapabilitiesGrid() {
  return (
    <section id="services" className="py-20">
      <div className="mx-auto max-w-container px-6">
        <h2 className="text-h2-sm md:text-h2 font-light text-light-text dark:text-white mb-12">What we build</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <BentoCard key={s.id}>
              <span className="text-3xl">{s.icon}</span>
              <h3 className="mt-4 text-h3 text-light-text dark:text-white">{s.title}</h3>
              <p className="mt-2 text-body text-light-muted dark:text-dark-muted">{s.description}</p>
            </BentoCard>
          ))}
        </div>
      </div>
    </section>
  );
}
