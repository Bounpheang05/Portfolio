import { Section } from "../components/ui/Section";
import { Skills } from "../data/skillsData";
import { useLanguage } from "../i18n/context";
import { Phrases } from "../i18n/Phrases";

export default function About() {
  const { t, lang } = useLanguage();
  const a = t.about;

  return (
    <Section id="about" title={a.title} lead={a.lead}>
      <div className="max-w-[62ch] space-y-5 text-lg text-muted">
        {a.bio.map((para) => (
          <p key={para}>
            <Phrases text={para} />
          </p>
        ))}
      </div>

      <dl className="mt-12 grid gap-x-10 border-b border-line sm:grid-cols-2">
        {a.facts.map((f) => (
          <div key={f.term} className="border-t border-line py-4">
            <dt className="text-base text-muted">{f.term}</dt>
            <dd className="mt-1 font-medium text-fg"><Phrases text={f.detail} /></dd>
          </div>
        ))}
      </dl>

      <div className="mt-16 grid gap-12 sm:grid-cols-[1.6fr_1fr] sm:gap-10">
        <div>
          <h3 className="text-lg font-semibold text-fg">{a.stack}</h3>
          <ul className="mt-4 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
            {Skills.map(({ id, Icon, name, text }) => (
              <li key={id} className="flex gap-3 border-t border-line py-3.5">
                <Icon
                  aria-hidden="true"
                  focusable="false"
                  className="mt-0.5 h-6 w-6 shrink-0 text-accent"
                />
                <span>
                  <span className="block font-medium text-fg">{name}</span>
                  <span className="block text-base text-muted"><Phrases text={text[lang]} /></span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-fg">{a.languages}</h3>
          <dl className="mt-4">
            {a.languageList.map((l) => (
              <div
                key={l.name}
                className="flex items-baseline justify-between gap-4 border-t border-line py-3.5"
              >
                <dt className="font-medium text-fg">{l.name}</dt>
                <dd className="text-base text-muted">{l.level}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
