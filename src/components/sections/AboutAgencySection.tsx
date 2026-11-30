import { aboutMetrics, deliveryGuarantees } from '@/data/about';

interface AboutAgencySectionProps { fullPage?: boolean }

export default function AboutAgencySection({ fullPage }: AboutAgencySectionProps) {
  return (
    <section id="about" className="py-20">
      <div className="mx-auto max-w-container px-6">
        <h2 className="text-h2-sm md:text-h2 font-light text-light-text dark:text-white mb-4">
          Built for local businesses
        </h2>
        <p className="text-body-lg text-light-muted dark:text-dark-muted max-w-2xl mb-12">
          Local_launchweb is a high-velocity digital design, engineering, and local growth agency. We eliminate agency bloat and deliver neo-precision digital infrastructure in a guaranteed 14-day turnaround—with zero lock-in contracts and transparent flat-rate pricing.
        </p>

        {/* Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {aboutMetrics.map((m) => (
            <div key={m.label} className="text-center">
              <p className="text-h2-sm font-light text-brand-cyan">{m.value}</p>
              <p className="mt-1 text-micro text-light-muted dark:text-dark-muted">{m.label}</p>
            </div>
          ))}
        </div>

        {/* Guarantees */}
        <div className="flex flex-wrap gap-3">
          {deliveryGuarantees.map((g) => (
            <span key={g} className="rounded-full border border-light-border dark:border-dark-border px-4 py-1.5 text-body text-light-muted dark:text-dark-muted">
              ✓ {g}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
