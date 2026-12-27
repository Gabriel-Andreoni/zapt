"use client";

import { Fragment, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";
import { PrimaryAction } from "@/components/ui/primary-action";

const navigation = [
  { label: "Serviços", href: "#produtos" },
  { label: "Projetos", href: "#projetos" },
  { label: "Sobre", href: "#sobre" },
  { label: "Contato", href: "#contato" },
];

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-highlight";

function HeroNavigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      onKeyDown={(event) => {
        if (menuOpen && event.key === "Escape") {
          setMenuOpen(false);
          event.currentTarget
            .querySelector<HTMLButtonElement>(
              "button[aria-controls='hero-mobile-menu']",
            )
            ?.focus();
        }
      }}
      className="relative z-30 mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-6 py-5 sm:px-10 lg:px-8 lg:py-7"
    >
      <Link
        href="/"
        data-enter="menu"
        aria-label="Zapt — página inicial"
        className={`group flex shrink-0 items-center gap-3 rounded-lg ${focus}`}
      >
        <span className="flex size-10 items-center justify-center rounded-lg bg-white p-1.5 shadow-sm ring-1 ring-white/15 transition-transform duration-150 group-hover:-rotate-3 sm:size-11">
          <Image
            src="/logo.png"
            alt=""
            width={120}
            height={180}
            priority
            className="h-full w-auto"
          />
        </span>
        <span className="text-2xl font-bold tracking-[-0.055em] text-white">
          Zapt
        </span>
      </Link>

      <nav
        data-enter="menu"
        aria-label="Navegação principal"
        className="hidden items-center gap-8 md:flex"
      >
        {navigation.map(({ label, href }) => (
          <a
            key={href}
            href={href}
            className={`rounded-md py-3 text-sm font-semibold text-white/72 transition-colors duration-150 hover:text-white ${focus}`}
          >
            {label}
          </a>
        ))}
      </nav>

      <a
        href="#contato"
        data-enter="menu"
        className={`hidden min-h-11 items-center gap-2 rounded-lg border border-white/18 bg-white/[0.07] px-4 text-sm font-semibold text-white transition-[background-color,border-color,color] duration-150 hover:border-brand-highlight/60 hover:bg-white/[0.11] hover:text-brand-highlight md:inline-flex ${focus}`}
      >
        Pedir orçamento
        <ArrowUpRight className="size-4" aria-hidden="true" />
      </a>

      <button
        type="button"
        data-enter="menu"
        aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
        aria-expanded={menuOpen}
        aria-controls="hero-mobile-menu"
        onClick={() => setMenuOpen((open) => !open)}
        className={`flex size-12 items-center justify-center rounded-lg border border-white/18 bg-white/[0.07] text-white transition-colors duration-150 hover:bg-white/[0.12] md:hidden ${focus}`}
      >
        {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>

      {menuOpen && (
        <nav
          id="hero-mobile-menu"
          aria-label="Navegação móvel"
          className="absolute top-[calc(100%_-_0.25rem)] right-6 left-6 rounded-xl border border-white/15 bg-[#0a1730] p-2 shadow-[0_24px_65px_rgba(0,0,0,0.35)] transition-[opacity,translate] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none md:hidden starting:-translate-y-2 starting:opacity-0"
        >
          {navigation.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className={`block rounded-lg px-4 py-3.5 font-semibold text-white/80 transition-[background-color,color] duration-150 hover:bg-white/[0.08] hover:text-white ${focus}`}
            >
              {label}
            </a>
          ))}
          <a
            href="#contato"
            onClick={() => setMenuOpen(false)}
            className={`mt-1 flex items-center justify-between rounded-lg bg-brand-highlight px-4 py-3.5 font-bold text-ink ${focus}`}
          >
            Pedir orçamento
            <ArrowUpRight className="size-5" aria-hidden="true" />
          </a>
        </nav>
      )}
    </header>
  );
}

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

      <HeroNavigation />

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
            href="#contato"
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
