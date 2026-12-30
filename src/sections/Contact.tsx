import { useState, type FormEvent } from "react";
import { HiCheckCircle, HiExclamationCircle, HiOutlineClipboardDocument } from "react-icons/hi2";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiWhatsapp } from "react-icons/si";
import { Section } from "../components/ui/Section";
import {
  EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
} from "../data/profile";
import { useLanguage } from "../i18n/context";
import { Phrases } from "../i18n/Phrases";
import type { ContactErrorKey } from "../i18n/strings";
import { Button } from "../components/ui/Button";
import {
  Field,
  FieldError,
  FieldLabel,
  Input,
  Textarea,
} from "../components/ui/Field";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Errors = { name?: ContactErrorKey; email?: ContactErrorKey; message?: ContactErrorKey };
/** What the last action did. The form text is never cleared, so nothing is lost. */
type Status = "idle" | "email" | "whatsapp" | "copied" | "copyFailed";

const channels = [
  { label: "GitHub", value: "@Bounpheang05", href: GITHUB_URL, Icon: FaGithub },
  { label: "WhatsApp", value: WHATSAPP_DISPLAY, href: `https://wa.me/${WHATSAPP_NUMBER}`, Icon: SiWhatsapp },
  ...(LINKEDIN_URL
    ? [{ label: "LinkedIn", value: "LinkedIn", href: LINKEDIN_URL, Icon: FaLinkedin }]
    : []),
];

const validate = (v: { name: string; email: string; message: string }): Errors => {
  const e: Errors = {};
  if (!v.name.trim()) e.name = "nameRequired";
  if (!v.email.trim()) e.email = "emailRequired";
  else if (!EMAIL_RE.test(v.email)) e.email = "emailInvalid";
  if (!v.message.trim()) e.message = "messageRequired";
  else if (v.message.trim().length < 10) e.message = "messageShort";
  return e;
};

export default function Contact() {
  const { t } = useLanguage();
  const c = t.contact;
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [submitFailed, setSubmitFailed] = useState(false);

  const onChange =
    (field: keyof typeof values) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((p) => ({ ...p, [field]: e.target.value }));
      if (errors[field]) setErrors((p) => ({ ...p, [field]: undefined }));
    };

  const onBlur = (field: keyof typeof values) => () =>
    setErrors((p) => ({ ...p, [field]: validate(values)[field] }));

  /** Validates; on failure shows errors and focuses the first bad field. */
  const check = () => {
    const next = validate(values);
    setErrors(next);
    const bad = Object.keys(next);
    setSubmitFailed(bad.length > 0);
    if (bad.length > 0) {
      setStatus("idle");
      document.getElementById(bad[0])?.focus();
      return false;
    }
    return true;
  };

  const fullText = () =>
    `${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`;

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!check()) return;
    const subject = encodeURIComponent(c.subject(values.name.trim()));
    const body = encodeURIComponent(fullText());
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setStatus("email");
  };

  const onWhatsApp = () => {
    if (!check()) return;
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(fullText())}`,
      "_blank",
      "noopener,noreferrer"
    );
    setStatus("whatsapp");
  };

  const onCopy = async () => {
    if (!check()) return;
    try {
      await navigator.clipboard.writeText(fullText());
      setStatus("copied");
    } catch {
      setStatus("copyFailed");
    }
  };

  const statusText: Record<Exclude<Status, "idle">, string> = {
    email: c.emailOpened,
    whatsapp: c.whatsappOpened,
    copied: c.copied,
    copyFailed: c.copyFailed,
  };

  return (
    <Section
      id="contact"
      title={c.title}
      lead={c.lead}
    >
      <div className="grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div>
          <p className="text-lg text-muted"><Phrases text={c.emailNote} /></p>
          <a
            href={`mailto:${EMAIL}`}
            className="link mt-3 inline-block text-lg font-semibold whitespace-nowrap text-fg sm:text-xl"
          >
            {EMAIL}
          </a>

          <dl className="mt-10">
            {channels.map(({ label, value, href, Icon }) => (
              <div
                key={label}
                className="flex items-center justify-between gap-4 border-t border-line py-3"
              >
                <dt className="flex items-center gap-3 text-base text-muted">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                  {label}
                </dt>
                <dd>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link inline-flex min-h-11 items-center font-medium text-fg"
                  >
                    {value}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <form noValidate onSubmit={onSubmit} aria-label={c.formLabel}>
          <div className="space-y-5">
            <p className="text-base text-muted">
              <Phrases text={c.formNote} />
            </p>
            <Field>
              <FieldLabel htmlFor="name" required>
                {c.name}
              </FieldLabel>
              <Input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                value={values.name}
                onChange={onChange("name")}
                onBlur={onBlur("name")}
                invalid={!!errors.name}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "name-error" : undefined}
              />
              {errors.name && <FieldError id="name-error">{c.errors[errors.name]}</FieldError>}
            </Field>

            <Field>
              <FieldLabel htmlFor="email" required>
                {c.email}
              </FieldLabel>
              <Input
                id="email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                value={values.email}
                onChange={onChange("email")}
                onBlur={onBlur("email")}
                invalid={!!errors.email}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-error" : undefined}
              />
              {errors.email && (
                <FieldError id="email-error">{c.errors[errors.email]}</FieldError>
              )}
            </Field>

            <Field>
              <FieldLabel htmlFor="message" required>
                {c.message}
              </FieldLabel>
              <Textarea
                id="message"
                name="message"
                rows={5}
                value={values.message}
                onChange={onChange("message")}
                onBlur={onBlur("message")}
                invalid={!!errors.message}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "message-error" : undefined}
              />
              {errors.message && (
                <FieldError id="message-error">{c.errors[errors.message]}</FieldError>
              )}
            </Field>

            <div className="flex flex-wrap gap-3">
              <Button type="submit" size="lg" className="w-full sm:w-auto">
                {c.sendEmail}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={onWhatsApp}
                className="w-full sm:w-auto"
              >
                <SiWhatsapp className="h-5 w-5" aria-hidden="true" />
                {c.sendWhatsApp}
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="lg"
                onClick={onCopy}
                className="w-full px-4 sm:w-auto"
              >
                <HiOutlineClipboardDocument className="h-5 w-5" aria-hidden="true" />
                {c.copy}
              </Button>
            </div>

            <p aria-live="polite" className="min-h-6 text-base">
              {submitFailed && Object.keys(errors).length > 0 ? (
                <span className="text-danger">{c.fixFields}</span>
              ) : status === "copyFailed" ? (
                <span className="inline-flex items-start gap-1.5 text-danger">
                  <HiExclamationCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                  {statusText[status]}
                </span>
              ) : status !== "idle" ? (
                <span className="inline-flex items-start gap-1.5 text-success">
                  <HiCheckCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>
                    <Phrases text={statusText[status]} />
                  </span>
                </span>
              ) : null}
            </p>
          </div>
        </form>
      </div>
    </Section>
  );
}
