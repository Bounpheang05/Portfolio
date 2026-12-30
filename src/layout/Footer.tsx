import { Container } from "../components/ui/Container";
import { EMAIL, GITHUB_URL, LINKEDIN_URL, WHATSAPP_NUMBER } from "../data/profile";
import { useLanguage } from "../i18n/context";

export default function Footer() {
  const { t } = useLanguage();
  const socials = [
    { label: "GitHub", href: GITHUB_URL, external: true },
    ...(LINKEDIN_URL ? [{ label: "LinkedIn", href: LINKEDIN_URL, external: true }] : []),
    { label: t.footer.email, href: `mailto:${EMAIL}`, external: false },
    { label: "WhatsApp", href: `https://wa.me/${WHATSAPP_NUMBER}`, external: true },
  ];

  return (
    <footer>
      <Container>
        <div className="flex flex-col gap-4 border-t border-line py-10 text-base text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Bounpheang Khampanyakhoun</p>
          <ul className="flex flex-wrap gap-x-6">
            {socials.map(({ label, href, external }) => (
              <li key={href}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="link inline-flex min-h-11 items-center"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
