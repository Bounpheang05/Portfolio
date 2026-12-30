import { Section } from "../components/ui/Section";
import { skillGroups } from "../data/skillsData";
import { useLanguage } from "../i18n/context";

export default function Skills() {
  const { t, lang } = useLanguage();

  return (
    <Section id="skills" title={t.skills.title} lead={t.skills.lead}>
      <ul className="grid gap-x-10 border-b border-line sm:grid-cols-2">
        {skillGroups.map(({ id, Icon, title, items }) => (
          <li key={id} className="flex gap-4 border-t border-line py-6">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <Icon className="h-6 w-6" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h3 className="font-semibold text-fg">{title[lang]}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {items.map((item) => {
                  const label = typeof item === "string" ? item : item[lang];
                  return (
                    <li
                      key={label}
                      className="rounded-md border border-line bg-surface/70 px-2.5 py-1 text-base text-fg"
                    >
                      {label}
                    </li>
                  );
                })}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
