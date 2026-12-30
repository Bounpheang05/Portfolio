import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { HiBars3, HiOutlineMoon, HiOutlineSun, HiXMark } from "react-icons/hi2";
import logoMark from "../assets/logo-mark.png";
import { cn } from "../lib/cn";
import { useActiveSection } from "../hooks/useActiveSection";
import { useLanguage } from "../i18n/context";
import type { Lang } from "../i18n/strings";
import { useTheme } from "../theme/useTheme";

const SECTION_IDS = ["hero", "experience", "projects", "skills", "services", "about", "contact"];

const LANGS: { code: Lang; label: string }[] = [
  { code: "lo", label: "ລາວ" },
  { code: "en", label: "EN" },
];

const iconButton =
  "inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-line text-fg transition-colors hover:border-line-strong";

export default function Navbar() {
  const { t, lang, setLang } = useLanguage();
  const { theme, toggle } = useTheme();
  const active = useActiveSection(SECTION_IDS);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const links = [
    { id: "experience", label: t.nav.experience },
    { id: "projects", label: t.nav.projects },
    { id: "skills", label: t.nav.skills },
    { id: "services", label: t.nav.services },
    { id: "about", label: t.nav.about },
    { id: "contact", label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const isDark = theme === "dark";

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-colors duration-300",
        scrolled || open
          ? "border-line bg-bg/90 backdrop-blur-md"
          : "border-transparent"
      )}
    >
      <nav
        aria-label={t.nav.label}
        className="mx-auto flex h-18 max-w-5xl items-center gap-3 px-5 sm:px-8"
      >
        <Link
          to="/"
          aria-label={t.nav.home}
          className="mr-auto flex items-center gap-2.5 text-xl font-semibold tracking-tight text-fg"
        >
          <img
            src={logoMark}
            alt=""
            width={40}
            height={40}
            className="h-10 w-10 shrink-0"
          />
          <span className="hidden sm:inline">Bounpheang</span>
        </Link>

        <ul className="hidden items-center lg:flex">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={active === l.id ? "location" : undefined}
                className={cn(
                  "inline-flex h-11 items-center px-2.5 text-base font-medium whitespace-nowrap transition-colors xl:px-3",
                  active === l.id ? "text-accent" : "text-muted hover:text-fg"
                )}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 lg:ml-2 lg:border-l lg:border-line lg:pl-4">
          <div
            role="group"
            aria-label={t.nav.language}
            className="flex h-11 items-center rounded-lg border border-line p-1"
          >
            {LANGS.map(({ code, label }) => (
              <button
                key={code}
                type="button"
                lang={code}
                aria-pressed={lang === code}
                onClick={() => setLang(code)}
                className={cn(
                  "h-full min-w-11 cursor-pointer rounded-md px-2.5 text-sm font-semibold transition-colors",
                  lang === code ? "bg-fg text-bg" : "text-muted hover:text-fg"
                )}
              >
                {label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={toggle}
            aria-label={isDark ? t.nav.toLight : t.nav.toDark}
            title={isDark ? t.nav.toLight : t.nav.toDark}
            className={iconButton}
          >
            {isDark ? (
              <HiOutlineSun className="h-6 w-6" aria-hidden="true" />
            ) : (
              <HiOutlineMoon className="h-6 w-6" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className={cn(iconButton, "lg:hidden")}
          >
            {open ? (
              <HiXMark className="h-6 w-6" aria-hidden="true" />
            ) : (
              <HiBars3 className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      <div id="mobile-nav" hidden={!open} className="border-t border-line lg:hidden">
        <ul className="mx-auto flex max-w-5xl flex-col px-5 py-3 sm:px-8">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                aria-current={active === l.id ? "location" : undefined}
                className={cn(
                  "flex min-h-13 items-center text-lg font-medium transition-colors",
                  active === l.id ? "text-accent" : "text-fg hover:text-accent"
                )}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
