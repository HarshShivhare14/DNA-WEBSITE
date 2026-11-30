'use client';

import Link from 'next/link';
import { cn } from '@/lib/cn';
import type { PrimaryNavItem } from './navConfig';
import { ServicesDropdown } from './ServicesDropdown';

interface NavigationProps {
  pathname: string;
  items: PrimaryNavItem[];
}

export function Navigation({ pathname, items }: NavigationProps) {
  return (
    <nav
      aria-label="Primary navigation"
      className="hidden items-center gap-3 xl:gap-5 2xl:gap-6 lg:flex"
    >
      {items.map((item) => {
        const isActive =
          item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);

        if (item.hasDropdown) {
          return (
            <ServicesDropdown
              key={item.href}
              pathname={pathname}
              isActive={isActive}
            />
          );
        }

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? 'page' : undefined}
            className={cn(
              'relative whitespace-nowrap py-2 font-heading text-[11px] uppercase tracking-[0.08em] transition-colors duration-200 xl:text-xs',
              isActive
                ? 'font-bold text-navy'
                : 'font-semibold text-slate-600 hover:text-royal'
            )}
          >
            {item.label}
            {isActive && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[2.5px] rounded-full bg-royal"
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
