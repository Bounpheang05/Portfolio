import { HiOutlineArrowDownTray } from "react-icons/hi2";
import portrait from "../assets/portrait.webp";
import { CV_FILE } from "../data/profile";
import { Container } from "../components/ui/Container";
import { Button } from "../components/ui/Button";
import { Reveal } from "../components/ui/Reveal";
import { useLanguage } from "../i18n/context";
import { Phrases } from "../i18n/Phrases";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="overflow-x-clip"
    >
      <Container>
        <Reveal
          stagger
          className="grid gap-x-12 pt-10 pb-(--space-section) sm:pt-16 lg:grid-cols-[1fr_auto] lg:pt-24"
        >
          <div className="relative mt-8 mb-20 ml-6 w-56 sm:w-64 lg:col-start-2 lg:row-span-4 lg:row-start-1 lg:mt-8 lg:mr-8 lg:mb-0 lg:ml-0 lg:w-80 lg:self-start">
            <div
              aria-hidden="true"
              className="portrait-glow absolute -inset-10 rounded-full"
            />
            <div
              aria-hidden="true"
              className="portrait-orbit absolute -inset-6 rounded-full"
            />
            <div
              aria-hidden="true"
              className="portrait-ring absolute -inset-2 rounded-full"
            />
            <img
              src={portrait}
              alt={t.hero.portraitAlt}
              width={760}
              height={760}
              fetchPriority="high"
              className="relative aspect-square w-full rounded-full border-4 border-bg object-cover"
            />
          </div>

          <p
            lang="lo"
            title={t.hero.greetingTitle}
            className="font-lao text-display leading-none font-semibold tracking-tight text-accent lg:col-start-1 lg:row-start-1"
          >
            ສະບາຍດີ
          </p>

          <h1
            id="hero-heading"
            className="mt-8 text-lead leading-heading font-semibold tracking-heading text-fg lg:col-start-1"
          >
            <span className="block">{t.hero.name}</span>
            <span className="mt-1 block font-medium text-muted">
              <Phrases text={t.hero.role} />
            </span>
          </h1>

          <p className="mt-6 max-w-[52ch] text-lg text-muted lg:col-start-1">
            <Phrases text={t.hero.summary} />
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 lg:col-start-1">
            <Button as="a" href="#contact" size="lg">
              {t.hero.cta}
            </Button>
            {CV_FILE && (
              <Button
                as="a"
                href={`${import.meta.env.BASE_URL}${CV_FILE}`}
                download
                variant="outline"
                size="lg"
              >
                <HiOutlineArrowDownTray className="h-5 w-5" aria-hidden="true" />
                {t.hero.downloadCv}
              </Button>
            )}
            <a href="#projects" className="link text-lg font-medium text-fg">
              {t.hero.seeWork}
            </a>
            <span className="flex items-center gap-2 text-base text-muted">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-full bg-success"
              />
              {t.hero.available}
            </span>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
