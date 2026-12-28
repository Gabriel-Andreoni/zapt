"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { whatsappLink } from "@/lib/contact";

type SiteHeaderProps = {
  /** O contato existe em quase todas as páginas. A 404 aponta para o da inicial. */
  contactHref?: string;
  /** Cor de fundo da página. No azul, os links ficam brancos para dar contraste. */
  surface?: "dark" | "blue";
};

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-highlight";

const surfaceStyles = {
  dark: {
    link: "text-white/72 hover:text-white",
    action:
      "border-white/18 bg-white/[0.07] hover:border-brand-highlight/60 hover:bg-white/[0.11] hover:text-brand-highlight",
    menuButton: "border-white/18 bg-white/[0.07] hover:bg-white/[0.12]",
  },
  blue: {
    link: "text-white underline-offset-8 hover:underline",
    action: "border-white/45 hover:border-white hover:bg-ink/15",
    menuButton: "border-white/45 hover:border-white hover:bg-ink/15",
  },
};

export function SiteHeader({
  contactHref = "#contato",
  surface = "dark",
}: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const styles = surfaceStyles[surface];

  // As seções ficam na página inicial.
  const navigation = [
    { label: "Serviços", href: "/#produtos" },
    { label: "Projetos", href: "/#projetos" },
    { label: "Sobre", href: "/#sobre" },
    { label: "Contato", href: contactHref },
  ];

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
            className={`rounded-md py-3 text-sm font-semibold transition-colors duration-150 ${styles.link} ${focus}`}
          >
            {label}
          </a>
        ))}
      </nav>

      <a
        {...whatsappLink}
        data-enter="menu"
        aria-label="Pedir orçamento pelo WhatsApp (abre em uma nova aba)"
        className={`hidden min-h-11 items-center gap-2 rounded-lg border px-4 text-sm font-semibold text-white transition-[background-color,border-color,color] duration-150 md:inline-flex ${styles.action} ${focus}`}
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
        className={`flex size-12 items-center justify-center rounded-lg border text-white transition-colors duration-150 md:hidden ${styles.menuButton} ${focus}`}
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
            {...whatsappLink}
            onClick={() => setMenuOpen(false)}
            aria-label="Pedir orçamento pelo WhatsApp (abre em uma nova aba)"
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
