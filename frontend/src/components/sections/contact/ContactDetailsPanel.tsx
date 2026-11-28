import { Clock, Lock, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { Card, Heading, IconFrame, Text } from '@/components/ui';
import { contactPageContent } from '@/data/contactContent';

const detailIcons = [MapPin, Phone, Mail, Clock];

export function ContactDetailsPanel() {
  const { actualOfficeAddress, details, dataMinimizationNotice } = contactPageContent;

  return (
    <div className="space-y-6">
      <Card tone="white" interactive={false} className="space-y-6">
        <div>
          <Heading as="h2" variant="h3">
            {details.heading}
          </Heading>
          <Text variant="body" tone="secondary" className="mt-2 text-sm">
            {details.description}
          </Text>
        </div>

        <div className="space-y-4 border-t border-border-subtle pt-5">
          {details.items.map((item, idx) => {
            const Icon = detailIcons[idx % detailIcons.length] ?? Mail;
            return (
              <div key={item.label} className="flex items-start gap-3.5">
                <IconFrame tone="royal" className="h-10 w-10 shrink-0">
                  <Icon className="h-4 w-4" />
                </IconFrame>
                <div>
                  <p className="font-heading text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    {item.label}
                  </p>
                  <p className="mt-0.5 font-heading text-sm font-semibold text-navy">
                    {item.value}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-secondary">{item.note}</p>
                </div>
              </div>
            );
          })}
        </div>

        {actualOfficeAddress && (
          <div className="rounded-xl border border-border-subtle bg-surface p-4 text-xs text-ink-secondary">
            <p className="font-heading font-semibold text-navy">Office Location</p>
            <p className="mt-1">{actualOfficeAddress}</p>
          </div>
        )}
      </Card>

      <Card tone="dark" interactive={false} className="bg-navy text-white">
        <div className="flex items-start gap-3.5">
          <IconFrame tone="cyan" className="h-10 w-10 shrink-0">
            <Lock className="h-4 w-4" />
          </IconFrame>
          <div className="space-y-2">
            <Heading as="h3" variant="h4" dark>
              {dataMinimizationNotice.title}
            </Heading>
            <Text variant="body" tone="on-dark-muted" className="text-xs leading-relaxed sm:text-sm">
              {dataMinimizationNotice.body}
            </Text>
            <p className="inline-flex items-center gap-1.5 pt-1 text-xs font-medium text-cyan">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Authorised Verification Protocol Only</span>
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
