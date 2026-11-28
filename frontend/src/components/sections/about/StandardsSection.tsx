import { GsapScrollReveal } from '@/components/animations/GsapScrollReveal';
import { Card, Container, Heading, Section, SectionHeader, Text } from '@/components/ui';
import { aboutProfileContent } from '@/data/aboutContent';

export function StandardsSection() {
  return (
    <Section id="investigation-standards" tone="light" spacing="default" withGrid>
      <Container>
        <SectionHeader
          eyebrow="Investigation Standards"
          title="Consistent Quality Benchmarks Across Every File"
          description="Internal operating standards govern how evidence is verified, logged, reviewed, and communicated."
        />

        <GsapScrollReveal className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {aboutProfileContent.standards.map((standard) => (
            <div key={standard.code} data-scroll-item>
              <Card tone="white" className="flex h-full flex-col justify-between">
                <div>
                  <span className="inline-flex rounded-md border border-royal/20 bg-royal/10 px-2.5 py-1 font-mono text-xs font-bold text-royal">
                    {standard.code}
                  </span>
                  <Heading as="h3" variant="h4" className="mt-4">
                    {standard.title}
                  </Heading>
                  <Text variant="body" tone="secondary" className="mt-2 text-sm">
                    {standard.description}
                  </Text>
                </div>
                <div className="mt-6 h-0.5 w-12 rounded-full bg-royal/30" />
              </Card>
            </div>
          ))}
        </GsapScrollReveal>
      </Container>
    </Section>
  );
}
