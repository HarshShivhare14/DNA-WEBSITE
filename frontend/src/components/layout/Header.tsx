'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { MobileMenu, Navigation, primaryNavLinks } from '@/components/navigation';
import { BrandLogo, ButtonLink, Container } from '@/components/ui';
import { cn } from '@/lib/cn';
import { publicEnv } from '@/lib/env';

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openOnPath, setOpenOnPath] = useState<string | null>(null);
  const mobileOpen = openOnPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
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
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <Container size="wide" className="px-0 sm:px-0 lg:px-4">
        <div
          className={cn(
            'pointer-events-auto mx-auto flex h-16 items-center justify-between gap-3 rounded-full border px-4 transition-all duration-300 sm:px-6',
            scrolled
              ? 'border-slate-200/95 bg-white/97 shadow-[0_18px_46px_-14px_rgba(7,23,43,0.22)] backdrop-blur-xl'
              : 'border-white/90 bg-white/92 shadow-[0_14px_38px_-14px_rgba(21,94,239,0.18)] backdrop-blur-xl'
          )}
        >
          <Link href="/" className="min-w-0 rounded-full focus-visible:outline-royal">
            <BrandLogo agencyName={publicEnv.agencyName} dark={false} />
          </Link>

          <Navigation pathname={pathname} items={primaryNavLinks} />

          <div className="hidden shrink-0 items-center gap-3 lg:flex">
            <ButtonLink
              href="/contact"
              variant="secondary"
              size="sm"
              shape="pill"
              className="bg-navy px-4 py-2 text-xs font-semibold text-white shadow-[0_10px_24px_-10px_rgba(7,23,43,0.65)] hover:bg-royal xl:px-5 xl:py-2.5"
            >
              <span className="h-2 w-2 rounded-full bg-cyan shadow-[0_0_8px_#00C8FF]" />
              <span>Request an Enquiry</span>
            </ButtonLink>
          </div>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setOpenOnPath((prev) => (prev === pathname ? null : pathname))}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-surface text-navy transition hover:border-royal/40 hover:bg-royal/5 hover:text-royal lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <div className="pointer-events-auto">
          <MobileMenu
            key={pathname}
            id="mobile-navigation"
            open={mobileOpen}
            pathname={pathname}
            navItems={primaryNavLinks}
            onClose={() => setOpenOnPath(null)}
          />
        </div>
      </Container>
    </header>
  );
}
