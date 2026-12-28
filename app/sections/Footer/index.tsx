import Image from "next/image";
import Link from "next/link";
import { contact, whatsappUrl } from "@/lib/contact";

const footerLinks = [
  { name: "Serviços", href: "/#produtos" },
  { name: "Projetos", href: "/#projetos" },
  { name: "Sobre", href: "/#sobre" },
  { name: "Contato", href: "#contato" },
];

const contactLinks = [
  contact.whatsapp && { name: "WhatsApp", href: whatsappUrl },
  contact.email && { name: contact.email, href: `mailto:${contact.email}` },
  contact.instagram && {
    name: "Instagram",
    href: `https://www.instagram.com/${contact.instagram}/`,
  },
].filter((link) => !!link);

const linkClassName =
  "inline-flex min-h-11 items-center rounded-md text-base font-medium text-white/80 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-highlight";

export function Footer() {
  return (
    <footer className="w-full bg-[#08152c] text-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-12 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <Link
              href="/"
              aria-label="Zapt, página inicial"
              className="inline-flex items-center gap-3 rounded-lg text-xl font-bold tracking-[-0.04em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-highlight"
            >
              <span className="flex size-10 items-center justify-center rounded-lg bg-white p-1.5">
                <Image
                  src="/logo.png"
                  alt=""
                  width={120}
                  height={180}
                  className="h-full w-auto"
                />
              </span>
              Zapt
            </Link>
            <p className="mt-4 max-w-xs text-base leading-7 text-white/70">
              Sites, aplicativos e sistemas sob medida para empresas.
            </p>
          </div>

          <div className="flex flex-col gap-4 md:items-end">
            <nav aria-label="Navegação do rodapé">
              <ul className="flex flex-wrap gap-x-8" role="list">
                {footerLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className={linkClassName}>
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {contactLinks.length > 0 && (
              <ul
                className="flex flex-wrap gap-x-8"
                aria-label="Contatos da Zapt"
                role="list"
              >
                {contactLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className={linkClassName}>
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <small className="mt-8 block border-t border-white/12 pt-6 text-sm text-white/65">
          © 2026 Zapt
        </small>
      </div>
    </footer>
  );
}
