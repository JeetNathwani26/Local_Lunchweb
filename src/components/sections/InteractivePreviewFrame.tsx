'use client';

import { useState } from 'react';
import LiveBadge from '../ui/LiveBadge';
import PillButton from '../ui/PillButton';
import { buildWhatsAppLink } from '@/lib/whatsapp';

type PreviewTab = 'ordering' | 'timeline';

const BAKERY_ITEMS = [
  { id: 'sourdough', name: 'Country Sourdough Loaf', price: 8, tag: 'Best Seller' },
  { id: 'croissant', name: 'Butter Croissant Box (4x)', price: 14, tag: 'Fresh 7AM' },
  { id: 'latte', name: 'Oat Flat White + Pastry', price: 11, tag: 'Combo' },
];

const SPRINT_TIMELINE = [
  { phase: 'Days 1–4', title: 'Discovery & Design', status: 'Completed', progress: '100%' },
  { phase: 'Days 5–11', title: 'Build, SEO & WhatsApp Hooks', status: 'Active', progress: '85%' },
  { phase: 'Days 12–14', title: 'Lighthouse 100 QA & Launch', status: 'Scheduled', progress: 'Ready' },
];

export default function InteractivePreviewFrame() {
  const [activeTab, setActiveTab] = useState<PreviewTab>('ordering');
  const [selectedIds, setSelectedIds] = useState<string[]>(['sourdough', 'croissant']);

  const toggleItem = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedItems = BAKERY_ITEMS.filter((item) => selectedIds.includes(item.id));
  const orderTotal = selectedItems.reduce((sum, item) => sum + item.price, 0);
  const orderSummary =
    selectedItems.length > 0
      ? selectedItems.map((i) => `${i.name} ($${i.price})`).join(', ')
      : 'Artisan Bakery sample order';

  return (
    <div className="mt-14 rounded-hero border border-light-border bg-light-surface p-4 sm:p-6 md:p-8">
      {/* Browser/Frame Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-light-border pb-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-light-border" />
            <span className="h-2.5 w-2.5 rounded-full bg-light-border" />
            <span className="h-2.5 w-2.5 rounded-full bg-light-border" />
          </div>
          <span className="font-mono text-xs text-light-muted">
            {activeTab === 'ordering'
              ? 'artisan-bakery.local-launchweb.preview'
              : 'timeline-studio.local-launchweb.preview'}
          </span>
        </div>

        {/* Switchable Showcase Tabs */}
        <div
          className="inline-flex rounded-full border border-light-border bg-light-bg p-1"
          role="tablist"
          aria-label="Interactive showcase mode"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'ordering'}
            onClick={() => setActiveTab('ordering')}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors duration-200 ${
              activeTab === 'ordering'
                ? 'bg-brand-gradient text-white'
                : 'text-light-muted hover:text-light-text'
            }`}
          >
            Client Ordering Engine
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'timeline'}
            onClick={() => setActiveTab('timeline')}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors duration-200 ${
              activeTab === 'timeline'
                ? 'bg-brand-gradient text-white'
                : 'text-light-muted hover:text-light-text'
            }`}
          >
            Campaign &amp; Timeline Studio
          </button>
        </div>
      </div>

      {/* Tab Panel 1: Artisan Bakery & Coffee WhatsApp Ordering */}
      {activeTab === 'ordering' && (
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-panel border border-light-border bg-light-bg p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-micro uppercase text-brand-blue">Artisan Bakery &amp; Coffee</span>
                <h2 className="mt-1 text-h3 text-light-text">Instant WhatsApp Ordering</h2>
              </div>
              <LiveBadge label="0.4s Edge Load" />
            </div>

            <p className="mt-2 text-body text-light-muted">
              Click items below to simulate a local customer building a quick pickup order.
            </p>

            <div className="mt-5 space-y-3">
              {BAKERY_ITEMS.map((item) => {
                const isSelected = selectedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    className={`flex w-full items-center justify-between rounded-panel border px-4 py-3 text-left transition-colors duration-200 ${
                      isSelected
                        ? 'border-brand-blue bg-light-surface/70'
                        : 'border-light-border bg-light-bg hover:border-brand-cyan'
                    }`}
                  >
                    <div>
                      <span className="block text-body font-semibold text-light-text">{item.name}</span>
                      <span className="font-mono text-xs text-light-muted">{item.tag}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm font-bold text-light-text">${item.price}</span>
                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                          isSelected
                            ? 'bg-brand-gradient text-white'
                            : 'border border-light-border text-light-muted'
                        }`}
                      >
                        {isSelected ? '✓' : '+'}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between rounded-panel border border-light-border bg-light-bg p-6">
            <div>
              <span className="font-mono text-xs uppercase text-light-muted">Live WhatsApp Payload</span>
              <div className="mt-3 rounded-panel border border-light-border bg-light-surface p-4">
                <p className="font-mono text-xs text-light-muted">SELECTED ITEMS ({selectedItems.length})</p>
                <p className="mt-2 text-body text-light-text">
                  {selectedItems.length > 0
                    ? selectedItems.map((i) => `${i.name} — $${i.price}`).join(' · ')
                    : 'Tap any menu item to add to order'}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-light-border pt-3">
                  <span className="text-micro uppercase text-light-muted">Order Total</span>
                  <span className="text-h3 text-light-text">${orderTotal}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-light-muted">
                <span>Lighthouse Performance</span>
                <span className="font-semibold text-light-text">100 / 100</span>
              </div>
              <a
                href={buildWhatsAppLink(
                  `Hi Artisan Bakery! I'd like to order: ${orderSummary} (Total: $${orderTotal}).`
                )}
                target="_blank"
                rel="noreferrer"
                className="block"
              >
                <PillButton variant="whatsapp" size="md" className="w-full justify-center">
                  💬 Send Order on WhatsApp
                </PillButton>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Tab Panel 2: Campaign & Timeline Studio */}
      {activeTab === 'timeline' && (
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 flex flex-col justify-between rounded-panel border border-light-border bg-light-bg p-6">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-micro uppercase text-brand-blue">Timeline Studio</span>
                <LiveBadge label="+312% Growth" />
              </div>
              <h2 className="mt-2 text-h3 text-light-text">Local Campaign &amp; Reach</h2>
              <p className="mt-2 text-body text-light-muted">
                Projected local views and direct WhatsApp booking attribution across Meta, Google Map Pack, and Search.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-panel border border-light-border bg-light-surface p-4">
                <span className="font-mono text-xs text-light-muted">PROJECTED VIEWS</span>
                <p className="mt-1 text-h3 text-brand-blue">+312%</p>
              </div>
              <div className="rounded-panel border border-light-border bg-light-surface p-4">
                <span className="font-mono text-xs text-light-muted">MAP PACK RANK</span>
                <p className="mt-1 text-h3 text-light-text">Top 3</p>
              </div>
              <div className="rounded-panel border border-light-border bg-light-surface p-4">
                <span className="font-mono text-xs text-light-muted">AVG. CPL DROP</span>
                <p className="mt-1 text-h3 text-light-text">-41%</p>
              </div>
              <div className="rounded-panel border border-light-border bg-light-surface p-4">
                <span className="font-mono text-xs text-light-muted">DELIVERY</span>
                <p className="mt-1 text-h3 text-light-text">14 Days</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-panel border border-light-border bg-light-bg p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-h3 text-light-text">14-Day Sprint Execution</h3>
              <span className="font-mono text-xs text-light-muted">ZERO LOCK-IN</span>
            </div>

            <div className="mt-5 space-y-3">
              {SPRINT_TIMELINE.map((step) => (
                <div
                  key={step.phase}
                  className="flex items-center justify-between rounded-panel border border-light-border bg-light-surface/60 px-4 py-3.5"
                >
                  <div>
                    <span className="font-mono text-xs font-semibold text-brand-blue">{step.phase}</span>
                    <p className="text-body font-semibold text-light-text">{step.title}</p>
                  </div>
                  <div className="text-right">
                    <span className="inline-block rounded-full border border-light-border bg-light-bg px-3 py-1 font-mono text-xs text-light-text">
                      {step.status} · {step.progress}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
