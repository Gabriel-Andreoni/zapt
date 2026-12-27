import { Check } from "lucide-react";
import { PrimaryAction } from "@/components/ui/primary-action";
import { whatsappUrl } from "@/lib/contact";

export function CallToAction() {
  return (
    <section
      id="contato"
      className="w-full scroll-mt-32 pb-12 md:pb-16"
      aria-labelledby="cta-title"
      aria-describedby="cta-description"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative isolate overflow-hidden rounded-[2rem] border border-white/15 bg-brand-primary text-white">
          <div
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.30)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.30)_1px,transparent_1px)] bg-[size:40px_40px] opacity-[0.13] [mask-image:radial-gradient(circle_at_80%_45%,black,transparent_68%)]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-40 -left-32 size-80 rounded-full border border-white/10"
            aria-hidden="true"
          />

          <header className="relative z-10 flex flex-col items-start justify-center px-6 py-10 sm:px-10 sm:py-14 lg:p-16">
            <h2
              id="cta-title"
              className="max-w-[16ch] text-[clamp(2.25rem,5vw,4rem)] leading-[0.98] font-semibold tracking-[-0.055em] text-balance"
            >
              Fale com a Zapt sobre{" "}
              <span className="text-white/70">o seu projeto</span>
            </h2>

            <p
              id="cta-description"
              className="mt-5 max-w-lg text-base leading-7 text-white/85 md:text-lg"
            >
              Conte o que a sua empresa precisa resolver. A partir daí,
              conversamos sobre o que faz sentido construir.
            </p>

            <PrimaryAction
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8"
              aria-label="Chamar no WhatsApp (abre em uma nova aba)"
            >
              Chamar no WhatsApp
            </PrimaryAction>

            <p className="mt-4 flex items-center gap-2 text-sm text-white/85">
              <Check
                className="size-4 text-brand-highlight"
                strokeWidth={2.5}
                aria-hidden="true"
              />
              Uma conversa direta, sem compromisso.
            </p>
          </header>
        </div>
      </div>
    </section>
  );
}
