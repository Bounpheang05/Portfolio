import type { IconType } from "react-icons";
import {
  HiOutlineBuildingStorefront,
  HiOutlineGlobeAlt,
  HiOutlineSquares2X2,
  HiOutlineUserCircle,
} from "react-icons/hi2";
import { Section } from "../components/ui/Section";
import { Button } from "../components/ui/Button";
import { useLanguage } from "../i18n/context";
import { Phrases } from "../i18n/Phrases";

const ICONS: Record<string, IconType> = {
  website: HiOutlineGlobeAlt,
  landing: HiOutlineBuildingStorefront,
  personal: HiOutlineUserCircle,
  app: HiOutlineSquares2X2,
};

export default function Services() {
  const { t } = useLanguage();
  const s = t.services;

  return (
    <Section id="services" title={s.title} lead={s.lead}>
      <p className="max-w-[62ch] text-lg text-muted">
        <Phrases text={s.intro} />
      </p>

      {/* What I offer */}
      <ul className="mt-12 grid gap-x-10 border-b border-line sm:grid-cols-2">
        {s.items.map((item) => {
          const Icon = ICONS[item.id] ?? HiOutlineGlobeAlt;
          return (
            <li key={item.id} className="flex gap-4 border-t border-line py-7">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h3 className="text-h3 leading-heading font-semibold tracking-heading text-fg">
                  <Phrases text={item.title} />
                </h3>
                <p className="mt-2 text-muted">
                  <Phrases text={item.desc} />
                </p>
              </div>
            </li>
          );
        })}
      </ul>

      {/* How it works — a real sequence, so it's numbered */}
      <h3 className="mt-16 text-lg font-semibold text-fg">{s.processTitle}</h3>
      <ol className="mt-6 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {s.process.map((step, i) => (
          <li key={step.title} className="border-t-2 border-line pt-5">
            <span
              aria-hidden="true"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-base font-semibold text-on-accent"
            >
              {i + 1}
            </span>
            <p className="mt-4 font-semibold text-fg">{step.title}</p>
            <p className="mt-1 text-base text-muted">
              <Phrases text={step.desc} />
            </p>
          </li>
        ))}
      </ol>

      {/* Hand-off to Contact */}
      <div className="mt-16 flex flex-col items-start gap-5 rounded-2xl border border-line bg-surface/70 p-6 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <p className="text-h3 leading-heading font-semibold tracking-heading text-fg">
          <Phrases text={s.ctaText} />
        </p>
        <Button as="a" href="#contact" size="lg" className="shrink-0">
          {s.cta}
        </Button>
      </div>
    </Section>
  );
}
