import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { LanguageContext } from "./context";
import { strings, type Lang } from "./strings";

const STORAGE_KEY = "lang";

/** Lao is the default; English only if the visitor chose it before. */
function readLang(): Lang {
  try {
    return localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "lo";
  } catch {
    return "lo";
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = strings[lang].meta.title;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage blocked: the choice just won't persist */
    }
  }, []);

  const value = useMemo(
    () => ({ lang, setLang, t: strings[lang] }),
    [lang, setLang]
  );

  return <LanguageContext value={value}>{children}</LanguageContext>;
}
