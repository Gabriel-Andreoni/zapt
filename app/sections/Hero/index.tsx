import { Fragment } from "react";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { PrimaryAction } from "@/components/ui/primary-action";
import { whatsappLink } from "@/lib/contact";

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-highlight";

/** Wraps each word so the headline can enter line by line at any width. */
function TitleWords({ children }: { children: string }) {
  return children.split(" ").map((word, index) => (
    <Fragment key={index}>
      {index > 0 && " "}
      <span data-enter="title" className="inline-block">
        {word}
      </span>
    </Fragment>
  ));
}

export default function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-[#08152c] text-white"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.055)_1px,transparent_1px)] bg-[size:48px_48px] opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_88%)]"
        aria-hidden="true"
      />

      <SiteHeader />

      <div className="mx-auto w-full max-w-7xl px-6 pt-12 pb-12 sm:px-10 sm:pt-20 sm:pb-16 lg:px-8 lg:pt-24">
        <h1
          id="hero-title"
          className="max-w-[19ch] text-[clamp(2.5rem,6.4vw,5.75rem)] leading-[1.02] font-bold tracking-[-0.05em] text-balance"
        >
          <TitleWords>Sites, aplicativos e sistemas</TitleWords>{" "}
          <span
            data-enter="title"
            className="inline-block whitespace-nowrap text-brand-highlight"
          >
            sob medida
          </span>{" "}
          <TitleWords>para a sua empresa</TitleWords>
        </h1>

        <p
          data-enter="hero"
          className="mt-7 max-w-[41rem] text-base leading-7 text-pretty text-white/68 sm:text-lg lg:text-xl lg:leading-8"
        >
          A Zapt entende como o seu negócio funciona, desenvolve o que ele
          precisa e continua por perto depois do lançamento.
        </p>

        <div
          data-enter="hero"
          className="mt-8 flex flex-col items-stretch gap-3 sm:mt-9 sm:flex-row sm:items-center"
        >
          <PrimaryAction
            {...whatsappLink}
            aria-label="Começar um projeto pelo WhatsApp (abre em uma nova aba)"
            className="gap-2 px-5 sm:px-5"
            labelClassName="whitespace-nowrap"
          >
            Começar um projeto
          </PrimaryAction>
          <a
            href="#produtos"
            className={`inline-flex min-h-14 items-center justify-center gap-3 rounded-lg px-4 text-sm font-bold whitespace-nowrap text-white/78 transition-[background-color,color] duration-150 hover:bg-white/[0.07] hover:text-white sm:min-h-16 sm:text-base ${focus}`}
          >
            Ver serviços
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-14 grid grid-cols-3 border-t border-white/12 pt-5 sm:mt-20 sm:pt-6">
          {[
            ["01", "Entender"],
            ["02", "Construir"],
            ["03", "Acompanhar"],
          ].map(([number, label]) => (
            <div
              key={number}
              className="min-w-0 border-r border-white/10 px-3 first:pl-0 last:border-r-0"
            >
              <div data-enter="hero">
                <p className="font-mono text-[0.62rem] font-bold text-brand-secondary">
                  {number}
                </p>
                <p className="mt-1 truncate text-xs font-semibold text-white/56 sm:text-sm">
                  {label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
