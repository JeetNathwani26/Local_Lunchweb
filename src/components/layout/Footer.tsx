'use client';

import { useState } from 'react';
import Link from 'next/link';
import LiveBadge from '../ui/LiveBadge';
import PillButton from '../ui/PillButton';
import { buildWhatsAppLink } from '@/lib/whatsapp';

type LegalKey = 'privacy' | 'terms' | 'status' | null;

const LEGAL_CONTENT: Record<Exclude<LegalKey, null>, { title: string; body: string }> = {
  privacy: {
    title: 'Privacy Shield',
    body: 'Local_launchweb collects only the project details you explicitly submit via our quote form or AI Project Architect. We never sell or share client data with third-party brokers. All client sites ship with SSL encryption and GDPR-friendly analytics.',
  },
  terms: {
    title: 'Terms of Service',
    body: 'All monthly plans (Website Support, Local SEO, Performance Marketing) are contract-free and can be cancelled anytime. The $499 Website Creation package is a one-time flat fee with a guaranteed 14-day sprint delivery from brief approval.',
  },
  status: {
    title: 'System Status',
    body: 'All Local_launchweb edge nodes, WhatsApp lead routing hooks, and the AI Project Architect API are operational (99.98% uptime). Next.js standalone containers are monitored via /api/health.',
  },
};

export default function Footer() {
  const [legalModal, setLegalModal] = useState<LegalKey>(null);

  return (
    <>
      <footer className="border-t border-light-border bg-light-surface">
        <div className="mx-auto max-w-container px-6 py-12">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10">
            {/* Brand + WhatsApp dispatch */}
            <div className="max-w-xs">
              <div className="flex items-center gap-2 font-mono text-sm font-bold text-light-text">
                <span className="inline-block h-2 w-2 rounded-full bg-brand-cyan" />
                Local_launchweb
              </div>
              <p className="mt-2 text-body text-light-muted">
                Websites and apps that bring you customers.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <LiveBadge label="Q2 Intake: Open" />
              </div>
              <div className="mt-4">
                <a
                  href={buildWhatsAppLink("Hi! I'd like to connect with the Local_launchweb engineering desk.")}
                  target="_blank"
                  rel="noreferrer"
                >
                  <PillButton variant="whatsapp" size="sm">
                    💬 WhatsApp Dispatch
                  </PillButton>
                </a>
              </div>
            </div>

            {/* Navigation matrix */}
            <nav className="flex gap-12 flex-wrap text-body text-light-muted" aria-label="Footer navigation">
              <div className="flex flex-col gap-2">
                <span className="text-micro text-brand-blue mb-1">Services</span>
                <Link href="/#services" className="hover:text-light-text transition-colors">Websites</Link>
                <Link href="/#services" className="hover:text-light-text transition-colors">Apps</Link>
                <Link href="/#services" className="hover:text-light-text transition-colors">Local SEO</Link>
                <Link href="/#services" className="hover:text-light-text transition-colors">Marketing</Link>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-micro text-brand-blue mb-1">Company</span>
                <Link href="/about" className="hover:text-light-text transition-colors">About Us</Link>
                <Link href="/#projects" className="hover:text-light-text transition-colors">Projects</Link>
                <Link href="/#pricing" className="hover:text-light-text transition-colors">Pricing</Link>
                <Link href="/architect" className="hover:text-light-text transition-colors">AI Architect</Link>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-micro text-brand-blue mb-1">Legal &amp; Trust</span>
                <button
                  type="button"
                  onClick={() => setLegalModal('privacy')}
                  className="text-left hover:text-light-text transition-colors"
                >
                  Privacy Shield
                </button>
                <button
                  type="button"
                  onClick={() => setLegalModal('terms')}
                  className="text-left hover:text-light-text transition-colors"
                >
                  Terms of Service
                </button>
                <button
                  type="button"
                  onClick={() => setLegalModal('status')}
                  className="text-left hover:text-light-text transition-colors"
                >
                  System Status
                </button>
              </div>
            </nav>
          </div>

          <div className="mt-10 border-t border-light-border pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-micro text-light-muted">
            <span>© {new Date().getFullYear()} Local_launchweb. All rights reserved.</span>
            <a href="mailto:desk@locallaunchweb.com" className="hover:text-brand-blue transition-colors">
              desk@locallaunchweb.com
            </a>
          </div>
        </div>
      </footer>

      {/* Legal Modal */}
      {legalModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-light-text/40 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-label={LEGAL_CONTENT[legalModal].title}
        >
          <div className="w-full max-w-md rounded-card border border-light-border bg-light-bg p-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-h3 text-light-text">{LEGAL_CONTENT[legalModal].title}</h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Close modal"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-light-border text-light-muted hover:text-light-text"
              >
                ✕
              </button>
            </div>
            <p className="text-body text-light-muted">{LEGAL_CONTENT[legalModal].body}</p>
            <div className="mt-6 flex justify-end">
              <PillButton size="sm" variant="outline" onClick={() => setLegalModal(null)}>
                Close
              </PillButton>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
