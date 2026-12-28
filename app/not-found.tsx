import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { EntranceAnimations } from "@/components/motion/entrance";
import { TvIllustration } from "@/components/tv-illustration";
import { PrimaryAction } from "@/components/ui/primary-action";

export const metadata: Metadata = {
  title: "Página não encontrada | Zapt",
};

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col overflow-x-clip bg-brand-primary text-white">
      <SiteHeader surface="blue" contactHref="/#contato" />

      <main
        id="conteudo"
        className="mx-auto grid w-full max-w-7xl flex-1 content-center items-center gap-10 px-6 pt-2 pb-16 sm:px-10 md:grid-cols-2 md:gap-12 lg:gap-20 lg:px-8"
      >
        <div data-enter="hero">
          <TvIllustration className="mx-auto w-full max-w-[38rem]" />
        </div>

        <div>
          <h1 className="max-w-[10ch] text-[clamp(2.5rem,5.4vw,4.75rem)] leading-[1.02] font-bold tracking-[-0.05em] text-balance">
            Esta página saiu do ar
          </h1>
          <p
            data-enter="hero"
            className="mt-6 max-w-[34ch] text-base leading-7 text-pretty sm:text-lg"
          >
            O endereço pode ter mudado ou ter sido digitado errado.
          </p>
          <div data-enter="hero" className="mt-8">
            <PrimaryAction href="/">Voltar ao início</PrimaryAction>
          </div>
        </div>
      </main>

      <EntranceAnimations />
    </div>
  );
}
