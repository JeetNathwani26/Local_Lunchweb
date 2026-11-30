'use client';
import LiveBadge from '../ui/LiveBadge';
import PillButton from '../ui/PillButton';
import { architectPresets } from '@/data/architectPresets';
import { useArchitectSession } from '@/hooks/useArchitectSession';
import { architectEscalationLink } from '@/lib/whatsapp';
import { downloadBlueprint } from '@/lib/specExporter';
import ScopingBlueprintCard from './ScopingBlueprintCard';
import CompetitorAuditCard from './CompetitorAuditCard';
import PromptPresetBar from './PromptPresetBar';

type Tab = 'studio' | 'spec' | 'blueprint';

export default function FullscreenArchitectStudio() {
  const { session, updateSession, addMessage, resetSession } = useArchitectSession();
  const { sessionId, messages, blueprint, competitorAudit, activeTab } = session;

  const setTab = (t: Tab) => updateSession({ activeTab: t });

  return (
    <div className="min-h-screen flex flex-col bg-dark-bg text-white font-sans">
      {/* Top Header */}
      <header className="border-b border-dark-border px-6 py-4 flex items-center justify-between gap-4 flex-wrap">
        <LiveBadge label="AI Project Architect • Online" />
        <div className="flex items-center gap-2">
          {(['studio', 'spec', 'blueprint'] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`rounded-full px-4 py-1.5 text-micro uppercase transition-colors ${activeTab === t ? 'bg-brand-gradient text-white' : 'text-dark-muted hover:text-white'}`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          {blueprint && (
            <PillButton variant="outline" size="sm" onClick={() => downloadBlueprint(blueprint)}>
              ⬇ Download Spec
            </PillButton>
          )}
          <a href={architectEscalationLink(sessionId, messages.at(-1)?.content ?? '')} target="_blank" rel="noreferrer">
            <PillButton variant="whatsapp" size="sm">💬 WhatsApp Escalation</PillButton>
          </a>
          <PillButton variant="ghost" size="sm" onClick={resetSession}>Reset</PillButton>
        </div>
      </header>

      {/* Telemetry bar */}
      <div className="border-b border-dark-border px-6 py-2 font-mono text-xs text-dark-muted flex gap-6">
        <span>Session #{sessionId}</span>
        <span>Delivery Window: 14 Days</span>
      </div>

      {/* Body */}
      <div className="flex-1 p-6 max-w-4xl mx-auto w-full space-y-6">
        {activeTab === 'studio' && (
          <>
            <PromptPresetBar onSelect={(prompt) => addMessage({ role: 'user', content: prompt })} />
            <div className="space-y-3 max-h-[50vh] overflow-y-auto">
              {messages.map((m) => (
                <div key={m.id} className={`rounded-panel p-4 text-body ${m.role === 'user' ? 'bg-dark-surface ml-8' : 'bg-dark-navy mr-8'}`}>
                  <span className="text-micro text-dark-muted uppercase block mb-1">{m.role}</span>
                  {m.content}
                </div>
              ))}
              {messages.length === 0 && (
                <p className="text-dark-muted text-body">Select a preset above or describe your project to begin scoping.</p>
              )}
            </div>
          </>
        )}

        {activeTab === 'spec' && blueprint && <ScopingBlueprintCard blueprint={blueprint} />}
        {activeTab === 'blueprint' && blueprint && competitorAudit && (
          <CompetitorAuditCard audit={competitorAudit} />
        )}
        {(activeTab === 'spec' || activeTab === 'blueprint') && !blueprint && (
          <p className="text-dark-muted text-body">Complete a Studio session first to generate specs.</p>
        )}
      </div>
    </div>
  );
}
