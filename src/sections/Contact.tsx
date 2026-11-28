import { useState, type FormEvent } from "react";
import { HiCheckCircle } from "react-icons/hi2";
import { FaGithub } from "react-icons/fa";
import { SiWhatsapp } from "react-icons/si";
import { Section } from "../components/ui/Section";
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

const EMAIL_TO = "bounpheang088@gmail.com";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Errors = { name?: ContactErrorKey; email?: ContactErrorKey; message?: ContactErrorKey };
type Status = "idle" | "submitting" | "success";

const channels = [
  { label: "GitHub", value: "@Bounpheang05", href: "https://github.com/Bounpheang05", Icon: FaGithub },
  { label: "WhatsApp", value: "+856 20 9294 2017", href: "https://wa.me/8562092942017", Icon: SiWhatsapp },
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

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next = validate(values);
    setErrors(next);

    if (Object.keys(next).length > 0) {
      setSubmitFailed(true);
      document.getElementById(Object.keys(next)[0])?.focus();
      return;
    }

    setSubmitFailed(false);
    setStatus("submitting");
    const subject = encodeURIComponent(`Portfolio enquiry from ${values.name}`);
    const body = encodeURIComponent(
      `${values.message}\n\n— ${values.name} (${values.email})`
    );
    window.location.href = `mailto:${EMAIL_TO}?subject=${subject}&body=${body}`;
    setStatus("success");
    setValues({ name: "", email: "", message: "" });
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
            href={`mailto:${EMAIL_TO}`}
            className="link mt-3 inline-block text-h3 leading-heading font-semibold break-all text-fg"
          >
            {EMAIL_TO}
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

            <Button type="submit" size="lg" disabled={status === "submitting"} className="w-full sm:w-auto">
              {status === "submitting" ? c.sending : c.send}
            </Button>

            <p aria-live="polite" className="min-h-6 text-base">
              {status === "success" && (
                <span className="inline-flex items-center gap-1.5 text-success">
                  <HiCheckCircle className="h-5 w-5" aria-hidden="true" />
                  {c.success}
                </span>
              )}
              {submitFailed && Object.keys(errors).length > 0 && (
                <span className="text-danger">
                  {c.fixFields}
                </span>
              )}
            </p>
          </div>
        </form>
      </div>
    </Section>
  );
}
