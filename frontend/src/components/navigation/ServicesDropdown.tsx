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
  isTransparent: boolean;
}

export function ServicesDropdown({
  pathname,
  isActive,
  isTransparent,
}: ServicesDropdownProps) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuItemsRef = useRef<Array<HTMLAnchorElement | null>>([]);
  const menuId = useId();
  const services = getAllServices();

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
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(event) => {
        if (wrapperRef.current && !wrapperRef.current.contains(event.relatedTarget as Node)) {
          setOpen(false);
        }
      }}
    >
      <div className="inline-flex items-center">
        <Link
          href="/services"
          onClick={() => setOpen(false)}
          className={cn(
            'relative rounded-l-lg py-2 pl-2 pr-1 font-heading text-[13px] font-semibold transition-colors duration-200 xl:pl-3 xl:text-sm',
            isTransparent
              ? isActive
                ? 'text-cyan'
                : 'text-slate-100 hover:text-white'
              : isActive
                ? 'text-royal'
                : 'text-ink-secondary hover:text-navy'
          )}
        >
          Services
          {isActive && (
            <span
              aria-hidden="true"
              className={cn(
                'absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full',
                isTransparent ? 'bg-cyan' : 'bg-royal'
              )}
            />
          )}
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
            'rounded-r-lg py-2 pr-2.5 pl-1 transition-colors cursor-pointer',
            isTransparent
              ? isActive
                ? 'text-cyan'
                : 'text-slate-200 hover:text-white'
              : isActive
                ? 'text-royal'
                : 'text-ink-secondary hover:text-navy'
          )}
        >
          <ChevronDown
            className={cn('h-3.5 w-3.5 transition-transform duration-200', open && 'rotate-180')}
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            id={menuId}
            role="menu"
            aria-label="Investigation Services"
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-1/2 top-full z-50 mt-2 w-[560px] max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-2xl border border-border-subtle bg-white p-5 shadow-[0_28px_64px_-20px_rgba(7,23,43,0.32)]"
          >
            <div className="mb-3 flex items-center justify-between border-b border-border-subtle pb-3">
              <div>
                <p className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-royal">
                  Claim Investigation Services
                </p>
                <p className="mt-0.5 text-xs text-ink-muted">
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
                className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-surface px-3 py-1.5 font-heading text-xs font-semibold text-royal transition hover:bg-royal hover:text-white"
              >
                <span>All 9 Services</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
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
                      'flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-medium transition-colors',
                      isServiceActive
                        ? 'bg-royal/10 font-semibold text-royal'
                        : 'text-navy hover:bg-surface hover:text-royal'
                    )}
                  >
                    <span
                      className={cn(
                        'inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border',
                        isServiceActive
                          ? 'border-royal/30 bg-white text-royal'
                          : 'border-border-subtle bg-surface text-royal'
                      )}
                    >
                      <ServiceIcon iconKey={service.icon} className="h-3.5 w-3.5" />
                    </span>
                    <span className="leading-snug">{service.title}</span>
                  </Link>
                );
              })}
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
