'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import PillButton from '../ui/PillButton';
import MobileMenuDrawer, { type NavLinkItem } from './MobileMenuDrawer';
import QuoteRequestModal from '../modals/QuoteRequestModal';

const NAV_LINKS: NavLinkItem[] = [
  { label: 'Services',  href: '/#services', sectionId: 'services' },
  { label: 'Projects',  href: '/#projects', sectionId: 'projects' },
  { label: 'Process',   href: '/#process',  sectionId: 'process'  },
  { label: 'Pricing',   href: '/#pricing',  sectionId: 'pricing'  },
  { label: 'About Us',  href: '/about'                            },
  { label: 'FAQ',       href: '/#faq',      sectionId: 'faq'      },
];

export default function Navbar() {
  const pathname = usePathname();
  const [activeHref, setActiveHref] = useState<string>('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);

  // Scroll-spy for homepage sections + /about route highlight
  useEffect(() => {
    if (pathname !== '/') {
      setActiveHref(pathname);
      return;
    }

    const sectionIds = NAV_LINKS.map((l) => l.sectionId).filter(Boolean) as string[];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      let current = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = `/#${id}`;
        }
      }
      setActiveHref(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-light-border bg-light-bg/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-container items-center justify-between px-6 py-4">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-2 font-mono text-sm font-bold tracking-tight text-light-text">
            <span className="inline-block h-2 w-2 rounded-full bg-brand-cyan" />
            Local_launchweb
          </Link>

          {/* Desktop nav with scroll-spy */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary navigation">
            {NAV_LINKS.map((l) => {
              const isActive = activeHref === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`text-body transition-colors ${
                    isActive
                      ? 'text-brand-blue font-semibold'
                      : 'text-light-muted hover:text-brand-blue'
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Link href="/architect" aria-label="Open AI Project Architect" className="hidden sm:inline-flex">
              <PillButton variant="outline" size="sm">🤖 AI Architect</PillButton>
            </Link>
            <PillButton size="sm" onClick={() => setQuoteOpen(true)}>
              Get a quote
            </PillButton>

            {/* Mobile menu trigger */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-light-border text-light-text hover:border-brand-blue transition-colors lg:hidden"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <MobileMenuDrawer
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        links={NAV_LINKS}
        activeHref={activeHref}
        onOpenQuote={() => setQuoteOpen(true)}
      />

      {quoteOpen && <QuoteRequestModal onClose={() => setQuoteOpen(false)} />}
    </>
  );
}
