import type { ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Container } from "./Container";
import { Phrases } from "../../i18n/Phrases";

type SectionProps = {
  id: string;
  /** Short section name, shown in the left column (sticky on desktop). */
  title: string;
  /** Optional opening statement above the content. */
  lead?: string;
  children: ReactNode;
  className?: string;
};

/**
 * Two-column section: name on the left, content on the right.
 * Collapses to a single column below `lg`.
 */
export function Section({ id, title, lead, children, className }: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("scroll-mt-18", className)}
    >
      <Container>
        <div className="grid gap-6 border-t border-line py-(--space-section) lg:grid-cols-[11rem_1fr] lg:gap-16">
          <h2
            id={headingId}
            className="text-lg font-semibold text-fg lg:sticky lg:top-28 lg:self-start"
          >
            {title}
          </h2>

          <div className="min-w-0">
            {lead && (
              <p className="mb-12 max-w-[30ch] text-lead leading-heading font-medium tracking-heading text-fg">
                <Phrases text={lead} />
              </p>
            )}
            {children}
          </div>
        </div>
      </Container>
    </section>
  );
}
