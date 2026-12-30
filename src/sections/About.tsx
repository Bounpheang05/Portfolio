import { Section } from "../components/ui/Section";
import { useLanguage } from "../i18n/context";
import { Phrases } from "../i18n/Phrases";

export default function About() {
  const { t } = useLanguage();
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

      <div className="mt-16 max-w-md">
        <h3 className="text-lg font-semibold text-fg">{a.languages}</h3>
        <dl className="mt-4 border-b border-line">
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
    </Section>
  );
}
