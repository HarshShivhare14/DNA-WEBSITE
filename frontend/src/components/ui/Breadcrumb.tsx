import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';
import { cn } from '@/lib/cn';
import { buildBreadcrumbJsonLd } from '@/lib/seo';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  dark?: boolean;
  className?: string;
}

export function Breadcrumb({ items, dark = true, className }: BreadcrumbProps) {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(items);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <nav aria-label="Breadcrumb" className={cn('text-xs font-medium', className)}>
        <ol className="flex flex-wrap items-center gap-1.5">
          <li className="inline-flex items-center">
            <Link
              href="/"
              className={cn(
                'inline-flex items-center gap-1 transition-colors',
                dark ? 'text-slate-300 hover:text-cyan' : 'text-ink-muted hover:text-royal'
              )}
            >
              <Home className="h-3.5 w-3.5" />
              <span>Home</span>
            </Link>
          </li>
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
                <ChevronRight
                  aria-hidden="true"
                  className={cn('h-3.5 w-3.5', dark ? 'text-slate-500' : 'text-slate-400')}
                />
                {item.href && !isLast ? (
                  <Link
                    href={item.href}
                    className={cn(
                      'transition-colors',
                      dark ? 'text-slate-300 hover:text-cyan' : 'text-ink-muted hover:text-royal'
                    )}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span
                    aria-current={isLast ? 'page' : undefined}
                    className={cn(dark ? 'text-cyan' : 'text-navy font-semibold')}
                  >
                    {item.label}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
