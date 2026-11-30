'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, ShieldCheck, X } from 'lucide-react';
import { MobileMenu, Navigation, primaryNavLinks } from '@/components/navigation';
import { BrandLogo, ButtonLink, Container } from '@/components/ui';
import { cn } from '@/lib/cn';
import { publicEnv } from '@/lib/env';

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openOnPath, setOpenOnPath] = useState<string | null>(null);
  const mobileOpen = openOnPath === pathname;

  const isHomeHero = pathname === '/';
  const isTransparent = isHomeHero && !scrolled && !mobileOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenOnPath(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        'z-50 w-full transition-all duration-300',
        isHomeHero ? 'fixed inset-x-0 top-0' : 'sticky top-0',
        isTransparent
          ? 'border-b border-white/10 bg-navy/35 backdrop-blur-md'
          : 'border-b border-border-subtle bg-white/95 shadow-[0_8px_30px_-18px_rgba(7,23,43,0.22)] backdrop-blur-md'
      )}
    >
      {/* Top Corporate Strip */}
      <div
        className={cn(
          'hidden border-b text-xs transition-colors duration-300 sm:block',
          isTransparent
            ? 'border-white/10 bg-navy/50 text-slate-300'
            : 'border-navy-border bg-navy text-slate-300'
        )}
      >
        <Container className="flex items-center justify-between py-1.5">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-3.5 w-3.5 text-cyan" />
            <span>Independent Claim Investigation &amp; Verification</span>
          </div>
          <span className="font-mono text-[11px] tracking-wider text-slate-400">
            CONFIDENTIAL INTAKE · OBJECTIVE REPORTING
          </span>
        </Container>
      </div>

      <Container className="flex h-18 items-center justify-between gap-3 lg:px-6 xl:gap-4 xl:px-12">
        <Link href="/" className="min-w-0 rounded-lg focus-visible:outline-cyan">
          <BrandLogo agencyName={publicEnv.agencyName} dark={isTransparent} />
        </Link>

        <Navigation
          pathname={pathname}
          items={primaryNavLinks}
          isTransparent={isTransparent}
        />

        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <ButtonLink
            href="/contact"
            variant={isTransparent ? 'accent' : 'primary'}
            size="sm"
          >
            <span>Request an Enquiry</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </ButtonLink>
        </div>

        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setOpenOnPath((prev) => (prev === pathname ? null : pathname))}
          className={cn(
            'inline-flex h-10 w-10 items-center justify-center rounded-lg border transition lg:hidden',
            isTransparent
              ? 'border-white/25 bg-white/10 text-white hover:bg-white/20'
              : 'border-border-subtle text-navy hover:bg-surface'
          )}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      <MobileMenu
        key={pathname}
        id="mobile-navigation"
        open={mobileOpen}
        pathname={pathname}
        navItems={primaryNavLinks}
        onClose={() => setOpenOnPath(null)}
      />
    </header>
  );
}
