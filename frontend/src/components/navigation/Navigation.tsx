'use client';

import Link from 'next/link';
import { cn } from '@/lib/cn';
import type { PrimaryNavItem } from './navConfig';
import { ServicesDropdown } from './ServicesDropdown';

interface NavigationProps {
  pathname: string;
  items: PrimaryNavItem[];
  isTransparent: boolean;
}

export function Navigation({ pathname, items, isTransparent }: NavigationProps) {
  return (
    <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 xl:gap-1 lg:flex">
      {items.map((item) => {
        const isActive =
          item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);

        if (item.hasDropdown) {
          return (
            <ServicesDropdown
              key={item.href}
              pathname={pathname}
              isActive={isActive}
              isTransparent={isTransparent}
            />
          );
        }

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? 'page' : undefined}
            className={cn(
              'relative whitespace-nowrap rounded-lg px-2.5 py-2 font-heading text-[13px] font-semibold transition-colors duration-200 xl:px-3 xl:text-sm',
              isTransparent
                ? isActive
                  ? 'text-cyan'
                  : 'text-slate-100 hover:bg-white/10 hover:text-white'
                : isActive
                  ? 'text-royal'
                  : 'text-ink-secondary hover:bg-surface hover:text-navy'
            )}
          >
            {item.label}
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
        );
      })}
    </nav>
  );
}
