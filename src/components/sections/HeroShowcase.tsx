'use client';

import { useState } from 'react';
import LiveBadge from '../ui/LiveBadge';
import PillButton from '../ui/PillButton';
import InteractivePreviewFrame from './InteractivePreviewFrame';
import QuoteRequestModal from '../modals/QuoteRequestModal';
import { buildWhatsAppLink } from '@/lib/whatsapp';

const VELOCITY_METRICS = [
  { title: 'Live in 14 days', detail: 'Guaranteed delivery from brief to domain + SSL' },
  { title: 'Page 1 on Google', detail: 'Local SEO setup & Google Business Profile schema' },
  { title: 'Mobile app ready', detail: 'iOS & Android ready with push & WhatsApp hooks' },
];

export default function HeroShowcase() {
  const [quoteOpen, setQuoteOpen] = useState(false);

  return (
    <>
      <section className="relative overflow-hidden py-16 md:py-24">
        <div className="mx-auto max-w-container px-6">
          {/* Badge */}
          <div className="mb-6">
            <LiveBadge label="450+ Trusted Local Clients • 14-Day Launch" />
          </div>

          {/* Headline */}
          <h1 className="text-display-sm md:text-display font-light text-light-text max-w-3xl">
            Websites and apps that{' '}
            <span className="bg-brand-gradient bg-clip-text text-transparent">bring you customers</span>
          </h1>

          <p className="mt-6 text-body-lg text-light-muted max-w-2xl">
            High-velocity websites, mobile apps, local SEO, and performance marketing built for local businesses, trades, clinics, cafes, salons, and boutique retail.
          </p>

          {/* Dual CTA Group */}
          <div className="mt-8 flex flex-wrap gap-4">
            <PillButton size="lg" variant="primary" onClick={() => setQuoteOpen(true)}>
              Start your project →
            </PillButton>
            <a
              href={buildWhatsAppLink("Hi! I'd like to chat about launching a website or app for my business.")}
              target="_blank"
              rel="noreferrer"
            >
              <PillButton size="lg" variant="whatsapp">
                💬 Chat on WhatsApp
              </PillButton>
            </a>
          </div>

          {/* Social Proof Strip */}
          <p className="mt-10 text-micro uppercase text-light-muted">
            Trusted by 450+ local clients · Fresh Bites Cafe · FitZone Gym · Urban Cuts Salon · GreenHome Services
          </p>

          {/* 32px Rounded Interactive Showcase Frame */}
          <InteractivePreviewFrame />

          {/* 3-Column Velocity Metrics Strip */}
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {VELOCITY_METRICS.map((metric) => (
              <div
                key={metric.title}
                className="rounded-card border border-light-border bg-light-surface/60 px-6 py-5"
              >
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-status-live" />
                  <h2 className="text-body font-bold text-light-text">{metric.title}</h2>
                </div>
                <p className="mt-1.5 text-body text-light-muted">{metric.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {quoteOpen && <QuoteRequestModal onClose={() => setQuoteOpen(false)} />}
    </>
  );
}
