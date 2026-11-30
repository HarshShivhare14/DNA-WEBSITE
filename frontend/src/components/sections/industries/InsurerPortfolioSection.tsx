import Link from 'next/link';
import { ArrowRight, Building2, ShieldCheck } from 'lucide-react';
import { GsapScrollReveal } from '@/components/animations/GsapScrollReveal';
import { Badge, ButtonLink, Container, Section, SectionHeader } from '@/components/ui';
import { investigatedCompanies } from '@/data/processIndustriesWhyData';
import { cn } from '@/lib/cn';

const sectorBadgeStyles: Record<string, string> = {
  'Health Insurance': 'border-cyan/30 bg-cyan/10 text-cyan',
  'General Insurance': 'border-royal/30 bg-royal/15 text-sky-200',
  'Life Insurance': 'border-indigo-400/30 bg-indigo-500/15 text-indigo-200',
  'TPA / Health Claims': 'border-emerald-400/30 bg-emerald-500/15 text-emerald-200',
};

const lightSectorBadgeStyles: Record<string, string> = {
  'Health Insurance': 'border-royal/20 bg-royal/10 text-royal',
  'General Insurance': 'border-navy/15 bg-navy/5 text-navy',
  'Life Insurance': 'border-indigo-200 bg-indigo-50 text-indigo-800',
  'TPA / Health Claims': 'border-emerald-200 bg-emerald-50 text-emerald-800',
};

interface InsurerPortfolioSectionProps {
  tone?: 'navy' | 'light' | 'white';
  compactHeader?: boolean;
}

export function InsurerPortfolioSection({
  tone = 'navy',
  compactHeader = false,
}: InsurerPortfolioSectionProps) {
  const isDark = tone === 'navy';

  return (
    <Section id="insurer-portfolio" tone={tone} spacing="default" withGrid={isDark}>
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            dark={isDark}
            eyebrow="Claim Portfolios Investigated"
            title="Insurers & TPAs Whose Claims We Investigate"
            description="Independent field investigations, hospital verifications, motor inquiries, and life claim corroboration conducted across active insurance carrier and TPA mandates."
          />

          <div className="shrink-0">
            <ButtonLink
              href={compactHeader ? '/industries' : '/contact'}
              variant={isDark ? 'outline-light' : 'outline-dark'}
              size="md"
            >
              <span>{compactHeader ? 'Explore Industries Scope' : 'Initiate Assignment'}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </ButtonLink>
          </div>
        </div>

        <GsapScrollReveal className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {investigatedCompanies.map((company, idx) => (
            <div key={company.id} data-scroll-item className="h-full">
              <div
                className={cn(
                  'group flex h-full flex-col justify-between rounded-2xl border p-5 transition-all duration-300',
                  isDark
                    ? 'border-white/12 bg-navy-elevated/90 text-white hover:-translate-y-1 hover:border-cyan/45 hover:bg-navy-elevated hover:shadow-[0_18px_36px_-18px_rgba(0,200,255,0.28)]'
                    : 'card-elevated border-border-subtle bg-white text-navy hover:border-royal/35'
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        'inline-flex h-10 w-10 items-center justify-center rounded-xl border font-heading text-xs font-extrabold tracking-wider',
                        isDark
                          ? 'border-cyan/30 bg-cyan/10 text-cyan'
                          : 'border-royal/20 bg-royal/10 text-royal'
                      )}
                    >
                      {company.shortCode}
                    </span>
                    <span
                      className={cn(
                        'font-mono text-[11px] font-semibold',
                        isDark ? 'text-slate-400' : 'text-ink-muted'
                      )}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3
                    className={cn(
                      'mt-4 font-heading text-sm font-bold leading-snug',
                      isDark ? 'text-white' : 'text-navy'
                    )}
                  >
                    {company.name}
                  </h3>

                  <p
                    className={cn(
                      'mt-2 text-xs leading-relaxed',
                      isDark ? 'text-slate-300/90' : 'text-ink-secondary'
                    )}
                  >
                    {company.scopeNote}
                  </p>
                </div>

                <div
                  className={cn(
                    'mt-4 border-t pt-3',
                    isDark ? 'border-white/10' : 'border-border-subtle'
                  )}
                >
                  <span
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-heading text-[10px] font-semibold uppercase tracking-wider',
                      isDark
                        ? sectorBadgeStyles[company.sector] ?? 'border-cyan/30 bg-cyan/10 text-cyan'
                        : lightSectorBadgeStyles[company.sector] ?? 'border-royal/20 bg-royal/10 text-royal'
                    )}
                  >
                    <Building2 className="h-2.5 w-2.5" />
                    <span>{company.sector}</span>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </GsapScrollReveal>

        <div
          className={cn(
            'mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border px-6 py-4 text-xs sm:flex-row sm:items-center',
            isDark
              ? 'border-white/10 bg-white/5 text-slate-300'
              : 'border-border-subtle bg-surface text-ink-secondary'
          )}
        >
          <div className="flex items-center gap-2.5">
            <ShieldCheck className={cn('h-4 w-4 shrink-0', isDark ? 'text-cyan' : 'text-royal')} />
            <span>
              Assignments executed across health, general, life, and TPA lines strictly under
              written authorisation and statutory compliance.
            </span>
          </div>
          <Link
            href="/services"
            className={cn(
              'inline-flex shrink-0 items-center gap-1 font-heading font-semibold transition',
              isDark ? 'text-cyan hover:text-white' : 'text-royal hover:text-navy'
            )}
          >
            <span>Inspect Service Scopes</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </Container>
    </Section>
  );
}

export function InsurerMarqueeBadgeRow() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {investigatedCompanies.map((company) => (
        <Badge key={company.id} variant="outline-light" className="text-[11px]">
          {company.name}
        </Badge>
      ))}
    </div>
  );
}
