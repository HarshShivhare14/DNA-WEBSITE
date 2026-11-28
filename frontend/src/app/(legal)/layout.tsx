import type { ReactNode } from 'react';
import { Lock } from 'lucide-react';
import { Container } from '@/components/ui';

export default function LegalLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col">
      <div className="border-b border-border-subtle bg-surface py-2.5 text-xs text-ink-secondary">
        <Container className="flex items-center justify-between gap-4">
          <span className="inline-flex items-center gap-1.5 font-medium text-navy">
            <Lock className="h-3.5 w-3.5 text-royal" />
            <span>Public Website Governance &amp; Confidentiality Terms</span>
          </span>
          <span className="hidden font-mono text-[11px] text-ink-muted sm:inline">
            AUTHORISED ENGAGEMENTS ONLY
          </span>
        </Container>
      </div>
      {children}
    </div>
  );
}
