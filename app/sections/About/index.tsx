import { WorkSteps } from "@/components/work-steps";

export function About() {
  return (
    <section
      id="sobre"
      className="w-full scroll-mt-8 py-12 md:py-16 lg:py-20"
      aria-labelledby="about-title"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        <div className="lg:col-span-6">
          <h2
            id="about-title"
            className="text-3xl font-bold tracking-[-0.04em] text-balance text-ink md:text-4xl lg:text-5xl"
          >
            Como a Zapt trabalha
          </h2>
          <div className="mt-5 max-w-xl space-y-4 text-base leading-7 text-pretty text-ink/70 md:text-lg md:leading-8">
            <p>
              A Zapt faz sites, aplicativos e sistemas para empresas. São
              nossos os sites da MV Quiosques, da Valverde Engenharia e da
              Playgrounds Magia.
            </p>
            <p>
              Antes de escrever código, entendemos o que precisa mudar no
              negócio. Você acompanha as escolhas e fala direto com a gente do
              início ao fim.
            </p>
          </div>
        </div>

        <WorkSteps className="lg:col-span-5 lg:col-start-8" />
      </div>
    </section>
  );
}
