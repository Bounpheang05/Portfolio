import { Section } from "../components/ui/Section";
import { TESTIMONIAL } from "../data/profile";
import { useLanguage } from "../i18n/context";
import { Phrases } from "../i18n/Phrases";

export default function Experience() {
  const { t, lang } = useLanguage();
  const e = t.experience;

  return (
    <Section id="experience" title={e.title} lead={e.lead}>
      <article className="max-w-[62ch]">
        <header>
          <h3 className="text-h3 leading-heading font-semibold tracking-heading text-fg">
            {e.company}
          </h3>
          <p className="mt-1 text-lg text-muted">
            <Phrases text={e.product} />
          </p>
        </header>

        <h4 className="sr-only">{e.rolesLabel}</h4>
        <ol className="mt-6 border-b border-line">
          {e.roles.map((r) => (
            <li
              key={r.start}
              className="flex flex-col gap-x-6 gap-y-1 border-t border-line py-4 sm:flex-row sm:items-baseline sm:justify-between"
            >
              <span className="font-medium text-fg">
                <Phrases text={r.title} />
              </span>
              <span className="shrink-0 text-base text-muted">
                <time dateTime={r.start}>{r.dates}</time>
              </span>
            </li>
          ))}
        </ol>

        <h4 className="mt-10 text-lg font-semibold text-fg">{e.pointsTitle}</h4>
        <ul className="mt-4 space-y-3 text-lg text-muted">
          {e.points.map((p) => (
            <li key={p} className="flex gap-3">
              <span
                aria-hidden="true"
                className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
              />
              <span>
                <Phrases text={p} />
              </span>
            </li>
          ))}
        </ul>
      </article>

      {TESTIMONIAL && (
        <figure className="mt-14 max-w-[62ch] rounded-2xl border border-line bg-surface/70 p-6 backdrop-blur-sm sm:p-8">
          <h4 className="text-base font-semibold text-muted">{e.testimonialTitle}</h4>
          <blockquote className="mt-3 text-lg text-fg">
            <p>
              <Phrases text={TESTIMONIAL.quote[lang]} />
            </p>
          </blockquote>
          <figcaption className="mt-4 text-base text-muted">
            <span className="font-medium text-fg">{TESTIMONIAL.name}</span>,{" "}
            {TESTIMONIAL.role[lang]}
          </figcaption>
        </figure>
      )}
    </Section>
  );
}
