import type { IconType } from "react-icons";
import {
  HiOutlineArchiveBox,
  HiOutlineChartBar,
  HiOutlineClock,
  HiOutlineLockClosed,
  HiOutlineReceiptPercent,
} from "react-icons/hi2";
import { projects } from "../data/projectData";
import type { Project as ProjectItem } from "../types/projectData";
import { Section } from "../components/ui/Section";
import { useLanguage } from "../i18n/context";
import { Phrases } from "../i18n/Phrases";

/** Shown in the screenshot frame until a real screenshot is added. */
const ICONS: Record<ProjectItem["id"], IconType> = {
  warehouse: HiOutlineArchiveBox,
  buffet: HiOutlineClock,
  "split-bill": HiOutlineReceiptPercent,
  "shift-report": HiOutlineChartBar,
};

export default function Project() {
  const { t, lang } = useLanguage();
  const w = t.projects;

  return (
    <Section id="projects" title={w.title} lead={w.lead}>
      <ul className="space-y-14">
        {projects.map((p) => {
          const Icon = ICONS[p.id];
          const title = p.title[lang];
          return (
            <li
              key={p.id}
              className="grid gap-6 border-t border-line pt-8 md:grid-cols-[minmax(0,15rem)_1fr] md:gap-10"
            >
              {/* Screenshot slot: a real image once `image` is set, otherwise a quiet frame. */}
              <div className="aspect-video overflow-hidden rounded-xl border border-line bg-surface/70 md:aspect-[4/3]">
                {p.image ? (
                  <img
                    src={`${import.meta.env.BASE_URL}${p.image}`}
                    alt={w.screenshotAlt(title)}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="flex h-full w-full items-center justify-center bg-accent/5"
                  >
                    <Icon className="h-12 w-12 text-accent/60" />
                  </div>
                )}
              </div>

              <div className="min-w-0">
                <h3 className="text-h3 leading-heading font-semibold tracking-heading text-fg">
                  {title}
                </h3>
                <p className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 text-sm font-medium text-muted">
                  <HiOutlineLockClosed className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {w.private}
                </p>

                <dl className="mt-5 space-y-4">
                  <div>
                    <dt className="text-base font-semibold text-fg">{w.problem}</dt>
                    <dd className="mt-1 text-lg text-muted">
                      <Phrases text={p.problem[lang]} />
                    </dd>
                  </div>
                  <div>
                    <dt className="text-base font-semibold text-fg">{w.did}</dt>
                    <dd className="mt-1 text-lg text-muted">
                      <Phrases text={p.did[lang]} />
                    </dd>
                  </div>
                  <div>
                    <dt className="text-base font-semibold text-fg">{w.tech}</dt>
                    <dd className="mt-2">
                      <ul className="flex flex-wrap gap-2">
                        {p.tech.map((name) => (
                          <li
                            key={name}
                            className="rounded-md bg-accent/10 px-2.5 py-1 text-sm font-medium text-accent"
                          >
                            {name}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                </dl>
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
