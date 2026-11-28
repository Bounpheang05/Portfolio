import { Fragment } from "react";
import { useLanguage } from "./context";

/** Chunks longer than this may wrap internally, so they can never overflow a narrow screen. */
const MAX_UNBROKEN = 22;

/**
 * Lao is written without spaces between words; spaces mark phrase breaks.
 * Chrome's Lao dictionary mis-splits loanwords (ຄອມພິວ|ເຕີ) and ignores
 * `word-break: keep-all`, so in Lao we keep each space-separated phrase
 * on one line and let lines break only at the spaces. English renders as-is.
 */
export function Phrases({ text }: { text: string }) {
  const { lang } = useLanguage();
  if (lang !== "lo") return <>{text}</>;

  const chunks = text.split(" ");
  return (
    <>
      {chunks.map((chunk, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          {chunk.length <= MAX_UNBROKEN ? (
            // Below 360px the column is too narrow for some headline phrases,
            // so very small phones fall back to the browser's own Lao breaking.
            <span className="min-[360px]:whitespace-nowrap">{chunk}</span>
          ) : (
            chunk
          )}
        </Fragment>
      ))}
    </>
  );
}
