'use client';

import { useEffect, useId, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import Link from 'next/link';
import { AnimatePresence, m } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { ServiceIcon } from '@/components/sections/services/ServiceIcon';
import { getAllServices } from '@/data/servicesData';
import { cn } from '@/lib/cn';

interface ServicesDropdownProps {
  pathname: string;
  isActive: boolean;
}

export function ServicesDropdown({
  pathname,
  isActive,
}: ServicesDropdownProps) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuItemsRef = useRef<Array<HTMLAnchorElement | null>>([]);
  const closeTimeoutRef = useRef<number | null>(null);
  const menuId = useId();
  const services = getAllServices();

  function cancelClose() {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  }

  function openMenu() {
    cancelClose();
    setOpen(true);
  }

  function scheduleClose() {
    cancelClose();
    closeTimeoutRef.current = window.setTimeout(() => {
      setOpen(false);
      closeTimeoutRef.current = null;
    }, 120);
  }

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current !== null) {
        window.clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    const onClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('mousedown', onClickOutside);
    };
  }, [open]);

  function handleTriggerKeyDown(event: ReactKeyboardEvent<HTMLButtonElement>) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setOpen(true);
      requestAnimationFrame(() => {
        menuItemsRef.current[0]?.focus();
      });
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setOpen((prev) => !prev);
    }
  }

  function handleMenuItemKeyDown(index: number, event: ReactKeyboardEvent<HTMLAnchorElement>) {
    const total = services.length + 1; // 9 services + "View All Services"
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      menuItemsRef.current[(index + 1) % total]?.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      menuItemsRef.current[(index - 1 + total) % total]?.focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      menuItemsRef.current[0]?.focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      menuItemsRef.current[total - 1]?.focus();
    }
  }

  return (
    <div
      ref={wrapperRef}
      className="relative"
      onMouseEnter={openMenu}
      onMouseLeave={scheduleClose}
      onBlur={(event) => {
        if (wrapperRef.current && !wrapperRef.current.contains(event.relatedTarget as Node)) {
          cancelClose();
          setOpen(false);
        }
      }}
    >
      <div className="relative inline-flex items-center">
        <Link
          href="/services"
          onClick={() => setOpen(false)}
          className={cn(
            'whitespace-nowrap py-2 pr-1 font-heading text-[11px] uppercase tracking-[0.08em] transition-colors duration-200 xl:text-xs',
            isActive ? 'font-bold text-navy' : 'font-semibold text-slate-600 hover:text-royal'
          )}
        >
          Services
        </Link>

        <button
          ref={triggerRef}
          type="button"
          aria-expanded={open}
          aria-controls={menuId}
          aria-haspopup="menu"
          aria-label="Toggle Services submenu"
          onClick={() => setOpen((prev) => !prev)}
          onKeyDown={handleTriggerKeyDown}
          className={cn(
            'py-2 pl-0.5 transition-colors cursor-pointer',
            isActive ? 'text-royal' : 'text-slate-500 hover:text-royal'
          )}
        >
          <ChevronDown
            className={cn('h-3.5 w-3.5 transition-transform duration-200', open && 'rotate-180')}
          />
        </button>

        {isActive && (
          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[2.5px] rounded-full bg-royal"
          />
        )}
      </div>

      <AnimatePresence>
        {open && (
          <div className="absolute left-1/2 top-full z-50 w-[580px] max-w-[calc(100vw-2rem)] -translate-x-1/2 pt-3">
            <m.div
              id={menuId}
              role="menu"
              aria-label="Investigation Services"
              initial={{ opacity: 0, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.98 }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_28px_64px_-18px_rgba(7,23,43,0.38)]"
            >
            <div className="flex items-center justify-between gap-4 bg-gradient-to-r from-navy via-[#0D2547] to-[#123466] px-5 py-4 text-white">
              <div>
                <p className="font-heading text-xs font-bold uppercase tracking-[0.15em] text-cyan">
                  Claim Investigation Services
                </p>
                <p className="mt-0.5 text-xs text-slate-300">
                  Select a practice area to inspect verification scope and methodology.
                </p>
              </div>
              <Link
                ref={(el) => {
                  menuItemsRef.current[services.length] = el;
                }}
                href="/services"
                role="menuitem"
                onClick={() => setOpen(false)}
                onKeyDown={(e) => handleMenuItemKeyDown(services.length, e)}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-cyan px-3.5 py-1.5 font-heading text-xs font-bold text-navy transition hover:bg-[#38D6FF]"
              >
                <span>All 9 Services</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-1.5 p-4">
              {services.map((service, idx) => {
                const servicePath = `/services/${service.slug}`;
                const isServiceActive = pathname === servicePath;

                return (
                  <Link
                    key={service.slug}
                    ref={(el) => {
                      menuItemsRef.current[idx] = el;
                    }}
                    href={servicePath}
                    role="menuitem"
                    onClick={() => setOpen(false)}
                    onKeyDown={(e) => handleMenuItemKeyDown(idx, e)}
                    className={cn(
                      'group flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-xs font-medium transition-all duration-150',
                      isServiceActive
                        ? 'border-royal/30 bg-royal/8 font-semibold text-royal shadow-2xs'
                        : 'border-transparent text-navy hover:border-border-subtle hover:bg-surface hover:text-royal'
                    )}
                  >
                    <span
                      className={cn(
                        'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors',
                        isServiceActive
                          ? 'border-royal bg-royal text-white'
                          : 'border-border-subtle bg-surface text-royal group-hover:border-royal/30 group-hover:bg-white'
                      )}
                    >
                      <ServiceIcon iconKey={service.icon} className="h-3.5 w-3.5" />
                    </span>
                    <span className="leading-snug">{service.title}</span>
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center justify-between border-t border-border-subtle bg-surface/80 px-5 py-2.5 text-[11px] font-medium text-ink-muted">
              <span>Authorised Primary-Source Verification</span>
              <span className="font-mono text-royal">9 Specialized Practices</span>
            </div>
            </m.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
