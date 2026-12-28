import type { Metadata } from "next";
import { PrimaryAction } from "@/components/ui/primary-action";

export const metadata: Metadata = {
  title: "Página não encontrada | Zapt",
};

export default function NotFound() {
  return (
    <main
      id="conteudo"
      className="flex flex-1 flex-col justify-center bg-[#08152c] text-white"
    >
      <div className="mx-auto w-full max-w-7xl px-6 py-16 sm:px-10 lg:px-8">
        <h1 className="max-w-[16ch] text-[clamp(2.5rem,6.4vw,5.75rem)] leading-[1.02] font-bold tracking-[-0.05em] text-balance">
          Página não encontrada
        </h1>
        <p className="mt-7 max-w-[41rem] text-base leading-7 text-pretty text-white/68 sm:text-lg">
          O endereço pode ter mudado ou ter sido digitado errado. Na página
          inicial você encontra os serviços, os projetos e o contato da Zapt.
        </p>
        <PrimaryAction href="/" className="mt-8">
          Voltar ao início
        </PrimaryAction>
      </div>
    </main>
  );
}
