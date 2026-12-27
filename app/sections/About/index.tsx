const steps = [
  {
    title: "Entender",
    description:
      "Conversamos sobre os objetivos e a rotina da empresa antes de escolher a tecnologia.",
  },
  {
    title: "Construir",
    description:
      "Desenvolvemos o projeto e mostramos o andamento, para decidir as prioridades com você.",
  },
  {
    title: "Acompanhar",
    description:
      "Depois do lançamento, continuamos por perto para orientar os próximos passos.",
  },
];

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

        <ol
          className="border-t border-ink/10 lg:col-span-5 lg:col-start-8"
          aria-label="Etapas do trabalho da Zapt"
          role="list"
        >
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="border-b border-ink/10 py-6"
            >
              <div data-enter="rise" className="grid grid-cols-[2rem_1fr]">
                <span
                  className="text-xl leading-7 font-medium text-brand-primary tabular-nums"
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-xl leading-7 font-semibold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-base leading-7 text-ink/70">
                    {step.description}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
