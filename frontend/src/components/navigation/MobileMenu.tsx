'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, m } from 'framer-motion';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { ButtonLink, Container } from '@/components/ui';
import { getAllServices } from '@/data/servicesData';
import { cn } from '@/lib/cn';
import type { PrimaryNavItem } from './navConfig';

interface MobileMenuProps {
  id: string;
  open: boolean;
  pathname: string;
  navItems: PrimaryNavItem[];
  onClose: () => void;
}

export function MobileMenu({ id, open, pathname, navItems, onClose }: MobileMenuProps) {
  const [servicesExpanded, setServicesExpanded] = useState(
    pathname.startsWith('/services')
  );
  const services = getAllServices();

  return (
    <AnimatePresence>
      {open && (
        <m.div
          id={id}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden border-t border-border-subtle bg-white text-navy shadow-lg lg:hidden"
        >
          <Container className="flex max-h-[calc(100vh-5rem)] flex-col gap-1.5 overflow-y-auto py-5">
            {navItems.map((item) => {
              const isActive =
                item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);

              if (item.hasDropdown) {
                return (
                  <div key={item.href} className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <Link
                        href={item.href}
                        onClick={onClose}
                        aria-current={pathname === '/services' ? 'page' : undefined}
                        className={cn(
                          'flex-1 rounded-lg px-3 py-2.5 font-heading text-sm font-semibold transition',
                          isActive ? 'bg-surface text-royal' : 'text-ink-secondary hover:bg-surface'
                        )}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        aria-expanded={servicesExpanded}
                        aria-label="Toggle individual investigation services"
                        onClick={() => setServicesExpanded((prev) => !prev)}
                        className="rounded-lg border border-border-subtle p-2.5 text-ink-secondary transition hover:bg-surface hover:text-navy"
                      >
                        <ChevronDown
                          className={cn(
                            'h-4 w-4 transition-transform duration-200',
                            servicesExpanded && 'rotate-180'
                          )}
                        />
                      </button>
                    </div>

                    <AnimatePresence initial={false}>
                      {servicesExpanded && (
                        <m.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2, ease: 'easeOut' }}
                          className="ml-3 space-y-1 overflow-hidden border-l-2 border-royal/20 pl-3"
                        >
                          {services.map((service) => {
                            const serviceHref = `/services/${service.slug}`;
                            const activeService = pathname === serviceHref;
                            return (
                              <Link
                                key={service.slug}
                                href={serviceHref}
                                onClick={onClose}
                                aria-current={activeService ? 'page' : undefined}
                                className={cn(
                                  'block rounded-md px-2.5 py-2 text-xs font-medium transition',
                                  activeService
                                    ? 'bg-royal/10 font-semibold text-royal'
                                    : 'text-ink-secondary hover:bg-surface hover:text-royal'
                                )}
                              >
                                {service.title}
                              </Link>
                            );
                          })}
                        </m.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'rounded-lg px-3 py-2.5 font-heading text-sm font-semibold transition',
                    isActive ? 'bg-surface text-royal' : 'text-ink-secondary hover:bg-surface'
                  )}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="pt-3" onClick={onClose}>
              <ButtonLink href="/contact" variant="primary" size="md" className="w-full">
                <span>Request an Enquiry</span>
                <ArrowUpRight className="h-4 w-4" />
              </ButtonLink>
            </div>
          </Container>
        </m.div>
      )}
    </AnimatePresence>
  );
}
