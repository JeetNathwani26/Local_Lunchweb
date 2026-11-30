import type { CompetitorAudit } from '@/types/architect';

interface Props { audit: CompetitorAudit }

export default function CompetitorAuditCard({ audit }: Props) {
  return (
    <div className="rounded-card border border-dark-border bg-dark-navy p-6 space-y-4">
      <h2 className="font-mono text-xs text-brand-cyan uppercase tracking-wider">Competitor & SEO Gap Analysis</h2>
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-panel bg-dark-surface p-4 text-center">
          <p className="text-display-sm font-light text-status-live">{audit.pageSpeedScore}</p>
          <p className="text-micro text-dark-muted">Your Target PageSpeed</p>
        </div>
        <div className="rounded-panel bg-dark-surface p-4 text-center">
          <p className="text-display-sm font-light text-dark-muted">{audit.localAvgScore}</p>
          <p className="text-micro text-dark-muted">Local Avg PageSpeed</p>
        </div>
        <div className="rounded-panel bg-dark-surface p-4 text-center">
          <p className="text-display-sm font-light text-brand-cyan">{audit.conversionUplift}</p>
          <p className="text-micro text-dark-muted">Conversion Uplift Potential</p>
        </div>
      </div>
      <div>
        <p className="text-micro text-dark-muted mb-2">Key Competitor Gaps</p>
        <ul className="space-y-2">
          {audit.keyGaps.map((g) => (
            <li key={g} className="flex gap-2 text-body text-white">
              <span className="text-status-live">→</span> {g}
            </li>
          ))}
        </ul>
      </div>
      <p className="text-micro text-dark-muted">Mobile Friction: <span className="text-white">{audit.mobileFrictionScore}</span></p>
    </div>
  );
}
