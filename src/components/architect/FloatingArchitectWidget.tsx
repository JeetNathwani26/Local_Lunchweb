'use client';
import Link from 'next/link';
import LiveBadge from '../ui/LiveBadge';
import PillButton from '../ui/PillButton';
import { architectPresets } from '@/data/architectPresets';
import { useArchitectSession } from '@/hooks/useArchitectSession';

export default function FloatingArchitectWidget() {
  const { session, addMessage } = useArchitectSession();

  return (
    <div className="fixed bottom-6 right-6 z-50 w-80 rounded-card border border-dark-border bg-dark-navy shadow-xl p-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <LiveBadge label="AI Project Architect • Online" />
        <Link href="/architect">
          <button className="text-micro text-brand-cyan hover:underline">Expand ↗</button>
        </Link>
      </div>
      <p className="font-mono text-xs text-dark-muted mb-4">Session #{session.sessionId}</p>

      {/* Preset chips */}
      <div className="flex flex-col gap-2">
        {architectPresets.slice(0, 3).map((p) => (
          <button
            key={p.label}
            onClick={() => addMessage({ role: 'user', content: p.prompt })}
            className="rounded-full border border-dark-border px-4 py-2 text-xs text-left text-white hover:border-brand-cyan transition-colors"
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="mt-4">
        <Link href="/architect" className="block">
          <PillButton variant="primary" size="sm" className="w-full justify-center">Open Full Studio →</PillButton>
        </Link>
      </div>
    </div>
  );
}
