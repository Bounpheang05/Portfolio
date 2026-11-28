import { Container } from "../components/ui/Container";
import { useLanguage } from "../i18n/context";

export default function Footer() {
  const { t } = useLanguage();
  const socials = [
    { label: "GitHub", href: "https://github.com/Bounpheang05", external: true },
    { label: t.footer.email, href: "mailto:bounpheang088@gmail.com", external: false },
    { label: "WhatsApp", href: "https://wa.me/8562092942017", external: true },
  ];

  return (
    <footer>
      <Container>
        <div className="flex flex-col gap-4 border-t border-line py-10 text-base text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Bounpheang Khampanyakhoun</p>
          <ul className="flex gap-6">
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
