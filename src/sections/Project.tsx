import { FaGithub } from "react-icons/fa";
import { HiArrowUpRight } from "react-icons/hi2";
import { projects } from "../data/projectData";
import { Section } from "../components/ui/Section";
import { useLanguage } from "../i18n/context";
import { Phrases } from "../i18n/Phrases";

export default function Project() {
  const { t, lang } = useLanguage();
  const w = t.work;

  return (
    <Section id="work" title={w.title} lead={w.lead}>
      <ul className="border-b border-line">
        {projects.map((p) => (
          <li
            key={p.id}
            className="grid gap-3 border-t border-line py-8 sm:grid-cols-[1fr_auto] sm:gap-x-10"
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="text-h3 leading-heading font-semibold tracking-heading text-fg">
                  {p.title}
                </h3>
                <span className="text-base text-muted">{p.tag[lang]}</span>
              </div>
              <p className="mt-2 max-w-[60ch] text-lg text-muted"><Phrases text={p.desc[lang]} /></p>
              <p className="mt-3 text-base text-muted">
                <span className="sr-only">{w.builtWith} </span>
                {p.tech.join(", ")}
              </p>
            </div>

            <div className="flex items-start gap-6 text-base font-medium sm:pt-1">
              <a
                href={p.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={w.demoLabel(p.title)}
                className="inline-flex min-h-11 items-center gap-1.5 text-fg transition-colors hover:text-accent"
              >
                {w.demo}
                <HiArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={w.codeLabel(p.title)}
                className="inline-flex min-h-11 items-center gap-2 text-muted transition-colors hover:text-accent"
              >
                <FaGithub className="h-5 w-5" aria-hidden="true" />
                {w.code}
              </a>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
