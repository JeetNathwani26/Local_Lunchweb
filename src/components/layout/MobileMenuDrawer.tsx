'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import PillButton from '../ui/PillButton';
import LiveBadge from '../ui/LiveBadge';
import { buildWhatsAppLink } from '@/lib/whatsapp';

export interface NavLinkItem {
  label: string;
  href: string;
  sectionId?: string;
}

interface MobileMenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  links: NavLinkItem[];
  activeHref: string;
  onOpenQuote: () => void;
}

export default function MobileMenuDrawer({
  isOpen,
  onClose,
  links,
  activeHref,
  onOpenQuote,
}: MobileMenuDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-light-text/30 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Full-height Drawer */}
      <div className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col justify-between border-l border-light-border bg-light-bg p-6">
        <div>
          {/* Top row */}
          <div className="flex items-center justify-between border-b border-light-border pb-4">
            <span className="font-mono text-sm font-bold tracking-tight text-light-text">
              Local_launchweb
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-light-border text-light-text hover:border-brand-blue transition-colors"
            >
              ✕
            </button>
          </div>

          {/* Nav links */}
          <nav className="mt-6 flex flex-col gap-2">
            {links.map((l) => {
              const isActive = activeHref === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={onClose}
                  className={`rounded-2xl px-4 py-3 text-body font-medium transition-colors ${
                    isActive
                      ? 'bg-light-surface text-brand-blue font-semibold'
                      : 'text-light-text hover:bg-light-surface'
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom quick actions */}
        <div className="space-y-3 border-t border-light-border pt-6">
          <div className="pb-1">
            <LiveBadge label="14-Day Sprint • Open" />
          </div>

          <Link href="/architect" onClick={onClose} className="block">
            <PillButton variant="outline" size="md" className="w-full justify-center">
              🤖 AI Project Architect
            </PillButton>
          </Link>

          <a
            href={buildWhatsAppLink("Hi! I'd like to speak with an engineer about my project.")}
            target="_blank"
            rel="noreferrer"
            className="block"
          >
            <PillButton variant="whatsapp" size="md" className="w-full justify-center">
              💬 Direct WhatsApp Chat
            </PillButton>
          </a>

          <PillButton
            variant="primary"
            size="md"
            className="w-full justify-center"
            onClick={() => {
              onClose();
              onOpenQuote();
            }}
          >
            Get a quote
          </PillButton>
        </div>
      </div>
    </div>
  );
}
