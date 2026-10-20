import mypic from "../assets/mypic.png";
import { HiArrowDown, HiArrowUpRight } from "react-icons/hi2";
import { Container } from "../components/ui/Container";
import { Button } from "../components/ui/Button";
import { Reveal } from "../components/ui/Reveal";

export default function Hero() {
  return (
    <section id="hero" className="relative">
      <Container>
        <div className="grid items-center gap-12 pt-12 pb-24 sm:pt-16 sm:pb-28 lg:grid-cols-[1.3fr_0.7fr] lg:gap-14">
          {/* ---- Left: intro ---- */}
          <Reveal stagger className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-fg-muted">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
              </span>
              Available for work
            </p>

            <h1 className="mt-6">
              <span className="block font-mono text-sm font-medium uppercase tracking-[0.28em] text-primary-300">
                Frontend Developer
              </span>
              <span className="mt-3 block text-display font-bold leading-[0.95] tracking-[-0.025em] [hyphens:none]">
                Bounpheang
                <br />
                <span className="text-gradient">Khampanyakhoun</span>
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg-muted sm:text-xl">
              I build fast, accessible web applications with React, TypeScript
              and Tailwind &mdash; where clean code meets considered design.
            </p>

            <p className="mt-5 max-w-xl border-l-2 border-primary-500/60 pl-4 text-base leading-relaxed text-fg-muted sm:text-lg">
              But my goal reaches beyond the web. I&apos;m growing into a{" "}
              <span className="text-fg">software engineer</span> who applies
              technology to make everyday life easier &mdash; and to create real
              impact for my community and the world beyond it.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button as="a" href="#work" size="lg">
                View my work
                <HiArrowDown className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button as="a" href="#contact" variant="outline" size="lg">
                Get in touch
                <HiArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>

            <dl className="mt-14 grid max-w-md grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border font-mono text-sm sm:grid-cols-3">
              {[
                { label: "Focus", value: "Frontend / UI" },
                { label: "Stack", value: "React · TS" },
                { label: "Based in", value: "Laos" },
              ].map((item) => (
                <div key={item.label} className="bg-surface px-4 py-3">
                  <dt className="text-xs text-fg-subtle">{item.label}</dt>
                  <dd className="mt-1 text-fg">{item.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* ---- Right: portrait ---- */}
          <Reveal className="mx-auto w-full max-w-72 lg:max-w-none">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-8 rounded-full bg-primary-500/15 blur-3xl"
              />
              <img
                src={mypic}
                alt="Portrait of Bounpheang Khampanyakhoun"
                width={300}
                height={360}
                fetchPriority="high"
                className="card-surface relative aspect-5/6 w-full rounded-2xl object-cover"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
