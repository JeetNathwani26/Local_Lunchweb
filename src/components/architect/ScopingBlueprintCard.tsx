import type { ArchitectureBlueprint } from '@/types/architect';

interface Props { blueprint: ArchitectureBlueprint }

export default function ScopingBlueprintCard({ blueprint }: Props) {
  return (
    <div className="rounded-card border border-dark-border bg-dark-navy p-6 space-y-4">
      <h2 className="font-mono text-xs text-brand-cyan uppercase tracking-wider">Architecture Blueprint</h2>
      <h3 className="text-h3 text-white">{blueprint.businessName} <span className="text-dark-muted text-body">({blueprint.businessType})</span></h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <p className="text-micro text-dark-muted mb-1">Pages ({blueprint.pages.length})</p>
          <ul className="space-y-1">{blueprint.pages.map((p) => <li key={p} className="text-body text-white">• {p}</li>)}</ul>
        </div>
        <div>
          <p className="text-micro text-dark-muted mb-1">Integrations</p>
          <ul className="space-y-1">{blueprint.integrations.map((i) => <li key={i} className="text-body text-white">• {i}</li>)}</ul>
        </div>
        <div>
          <p className="text-micro text-dark-muted mb-1">Local SEO Schema</p>
          <ul className="space-y-1">{blueprint.localSeoSchema.map((s) => <li key={s} className="text-body text-white">• {s}</li>)}</ul>
        </div>
        <div>
          <p className="text-micro text-dark-muted mb-1">Performance Target</p>
          <p className="text-status-live font-mono">{blueprint.lighthouseTarget}</p>
        </div>
      </div>
      <div>
        <p className="text-micro text-dark-muted mb-2">Sprint Timeline (14 Days)</p>
        <div className="space-y-2">
          {blueprint.sprintTimeline.map((ph) => (
            <div key={ph.phase} className="rounded-panel bg-dark-surface p-3">
              <span className="text-micro text-brand-cyan">Phase {ph.phase}: {ph.label} </span>
              <span className="text-micro text-dark-muted">({ph.days})</span>
              <p className="text-body text-dark-muted mt-1">{ph.tasks.join(' · ')}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-dark-border pt-4">
        <p className="text-micro text-dark-muted">Estimate</p>
        <p className="text-h3 text-brand-cyan">{blueprint.quoteEstimate}</p>
      </div>
    </div>
  );
}
