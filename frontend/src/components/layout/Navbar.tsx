'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, ShieldCheck, X } from 'lucide-react';
import { BrandLogo, ButtonLink, Container } from '@/components/ui';
import { cn } from '@/lib/cn';
import { publicEnv } from '@/lib/env';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/process', label: 'Process' },
  { href: '/industries', label: 'Industries' },
  { href: '/about', label: 'About' },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        scrolled
          ? 'border-b border-border-subtle bg-white/95 shadow-[0_8px_30px_-18px_rgba(7,23,43,0.25)] backdrop-blur-md'
          : 'border-b border-border-subtle/70 bg-white/90 backdrop-blur-md'
      )}
    >
      {/* Corporate Compliance Strip */}
      <div className="hidden border-b border-navy-border bg-navy text-xs text-slate-300 sm:block">
        <Container className="flex items-center justify-between py-1.5">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-3.5 w-3.5 text-cyan" />
            <span>Licensed Independent Claim Investigation &amp; SIU Support</span>
          </div>
          <span className="font-mono text-[11px] tracking-wider text-slate-400">
            STRICT CONFIDENTIALITY · COURT-ADMISSIBLE REPORTING
          </span>
        </Container>
      </div>

      <Container className="flex h-18 items-center justify-between gap-6">
        <Link href="/" className="rounded-lg focus-visible:outline-cyan">
          <BrandLogo agencyName={publicEnv.agencyName} />
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {navLinks.map((item) => {
            const isActive =
              item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'relative rounded-lg px-3.5 py-2 font-heading text-sm font-semibold transition-colors duration-200',
                  isActive ? 'text-royal' : 'text-ink-secondary hover:bg-surface hover:text-navy'
                )}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-royal"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <ButtonLink href="/contact" variant="primary" size="sm">
            <span>Contact Us</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </ButtonLink>
        </div>

        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle text-navy transition hover:bg-surface md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="overflow-hidden border-t border-border-subtle bg-white md:hidden"
          >
            <Container className="flex flex-col gap-2 py-5">
              {navLinks.map((item) => {
                const isActive =
                  item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      'rounded-lg px-3 py-2.5 font-heading text-sm font-semibold transition',
                      isActive ? 'bg-surface text-royal' : 'text-ink-secondary hover:bg-surface'
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="pt-2" onClick={() => setMobileOpen(false)}>
                <ButtonLink href="/contact" variant="primary" size="md" className="w-full">
                  <span>Contact Us</span>
                  <ArrowUpRight className="h-4 w-4" />
                </ButtonLink>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
