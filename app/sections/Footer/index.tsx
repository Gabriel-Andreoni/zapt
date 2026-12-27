import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PrimaryAction } from "@/components/ui/primary-action";

const footerLinks = [
  { name: "Serviços", href: "#produtos" },
  { name: "Projetos", href: "#projetos" },
  { name: "Sobre", href: "#sobre" },
  { name: "Contato", href: "#contato" },
];

const whatsappMessage = encodeURIComponent(
  "Olá! Conheci a Zapt pelo site e quero conversar sobre um projeto.",
);

export function Footer() {
  return (
    <footer
      className="w-full"
      aria-labelledby="footer-title"
      aria-describedby="footer-description"
    >
      <div className="relative isolate overflow-hidden bg-[#061f63] text-white">
          <div
            className="pointer-events-none absolute inset-0 -z-30 bg-[linear-gradient(rgba(255,255,255,0.10)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.10)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent_82%)]"
            aria-hidden="true"
          />

          <div
            className="pointer-events-none absolute -top-40 -right-44 -z-20 size-[34rem] rounded-full border border-[#c7f33f]/25 sm:-right-32"
            aria-hidden="true"
          >
            <span className="absolute top-28 left-12 size-3 rounded-full bg-[#c7f33f]" />
            <span className="absolute bottom-8 left-36 size-2 rounded-full bg-[#c7f33f]" />
          </div>

          <div className="relative mx-auto grid w-full max-w-7xl gap-8 px-6 pt-12 pb-8 sm:gap-12 sm:px-10 sm:pt-16 sm:pb-10 lg:min-h-[33rem] lg:grid-cols-12 lg:items-end lg:gap-8 lg:px-14 lg:pt-20 lg:pb-14 xl:px-16">
            <div className="lg:col-span-7">
              <h2
                id="footer-title"
                className="max-w-[9ch] text-[clamp(3.25rem,9vw,6.75rem)] leading-[0.86] font-semibold tracking-[-0.075em] text-balance"
              >
                Fale com{" "}
                <span className="block text-[#c7f33f]">a gente</span>
              </h2>

              <p
                id="footer-description"
                className="mt-7 max-w-md text-base leading-7 text-white/68 sm:text-lg"
              >
                Mande uma mensagem contando o que a sua empresa precisa.
              </p>

              <PrimaryAction
                href={`https://wa.me/?text=${whatsappMessage}`}
                target="_blank"
                rel="noreferrer"
                className="mt-8"
                aria-label="Chamar a Zapt no WhatsApp (abre em uma nova aba)"
              >
                Chamar no WhatsApp
              </PrimaryAction>
            </div>

            <nav
              className="rounded-[1.4rem] border border-white/15 bg-[#0d2a75] p-4 sm:p-6 lg:col-span-4 lg:col-start-9"
              aria-labelledby="footer-navigation-title"
            >
              <p
                id="footer-navigation-title"
                className="font-mono text-[0.62rem] font-bold tracking-[0.16em] text-white/65 uppercase"
              >
                Navegue
              </p>

              <ul className="mt-4" role="list">
                {footerLinks.map((item) => (
                  <li
                    key={item.name}
                    className="border-b border-white/12 last:border-b-0"
                  >
                    <a
                      href={item.href}
                      className="group flex items-center justify-between gap-4 py-2.5 text-base font-semibold text-white transition-colors hover:text-[#c7f33f] focus-visible:rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c7f33f] sm:py-3.5"
                    >
                      {item.name}
                      <ArrowUpRight
                        className="size-4 text-[#c7f33f] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="border-t border-white/13">
            <div className="mx-auto grid w-full max-w-7xl grid-cols-2 items-center gap-4 px-6 py-5 text-sm text-white/65 sm:px-10 sm:py-6 lg:grid-cols-[1fr_auto_1fr] lg:px-14 xl:px-16">
            <a
              href="#"
              className="group inline-flex w-fit items-center gap-2.5 font-bold text-white focus-visible:rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c7f33f]"
              aria-label="Voltar ao início"
            >
              <span className="inline-flex size-10 items-center justify-center rounded-xl bg-white p-1.5 shadow-sm transition-transform group-hover:-rotate-3 group-hover:scale-105">
                <Image
                  src="/logo.png"
                  alt=""
                  width={120}
                  height={180}
                  className="h-full w-auto"
                />
              </span>
              Zapt
            </a>

            <small className="text-right text-sm lg:text-center">
              © 2026 Zapt
            </small>

              <p className="col-span-2 flex items-center gap-2 lg:col-span-1 lg:justify-self-end">
                <span
                  className="size-2 rounded-full bg-[#c7f33f]"
                  aria-hidden="true"
                />
                Brasil · projetos digitais
              </p>
            </div>
          </div>
        </div>
    </footer>
  );
}
