import { cn } from "@/lib/utils";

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

export function WorkSteps({ className }: { className?: string }) {
  return (
    <ol
      className={cn("border-t border-ink/10", className)}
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
  );
}
