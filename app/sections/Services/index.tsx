import {
  ArrowRight,
  Code2,
  Database,
  RefreshCw,
  Rocket,
} from "lucide-react";
import Link from "next/link";
import { serviceUrl, type ServiceSlug } from "@/lib/services";

type ProductTone = "primary" | "paper" | "sky" | "highlight";

interface Product {
  id: string;
  slug: ServiceSlug;
  linkLabel: string;
  title: string;
  subtitle?: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  tone: ProductTone;
}

const products: Product[] = [
  {
    id: "landing-pages",
    slug: "criacao-de-sites",
    linkLabel: "Ver criação de sites",
    title: "Sites institucionais e landing pages",
    description:
      "Apresentam a sua empresa e levam o visitante até o contato. Cuidamos do design, dos textos e da velocidade da página.",
    icon: Rocket,
    tone: "primary",
  },
  {
    id: "web-apps",
    slug: "aplicacoes-web",
    linkLabel: "Ver aplicações web",
    title: "Aplicações web",
    description:
      "Sistemas que rodam no navegador, feitos para uma tarefa específica da sua equipe ou dos seus clientes.",
    icon: Code2,
    tone: "paper",
  },
  {
    id: "erp-crm",
    slug: "sistemas-de-gestao",
    linkLabel: "Ver sistemas de gestão",
    title: "Sistemas de gestão",
    subtitle: "ERP e CRM",
    description:
      "Reúnem cadastros, processos e dados em um só lugar, seguindo a rotina da sua empresa.",
    icon: Database,
    tone: "sky",
  },
  {
    id: "consulting",
    slug: "modernizacao-de-sistemas",
    linkLabel: "Ver modernização de sistemas",
    title: "Consultoria técnica",
    subtitle: "e modernização de sistemas",
    description:
      "Revisamos sistemas antigos para corrigir lentidão, atualizar a tecnologia e facilitar a manutenção.",
    icon: RefreshCw,
    tone: "highlight",
  },
];

const toneStyles: Record<
  ProductTone,
  {
    card: string;
    icon: string;
    subtitle: string;
    description: string;
    action: string;
  }
> = {
  primary: {
    card: "border-white/15 bg-brand-primary text-white",
    icon: "bg-white/10 text-white ring-white/20",
    subtitle: "text-white/70",
    description: "text-white/85",
    action: "text-white",
  },
  paper: {
    card: "border-ink/10 bg-white text-ink",
    icon: "bg-brand-primary text-white ring-brand-primary/10",
    subtitle: "text-brand-primary/65",
    description: "text-ink/65",
    action: "text-brand-primary",
  },
  sky: {
    card: "border-brand-secondary/15 bg-surface-sky text-ink",
    icon:
      "bg-white/70 text-brand-secondary-strong ring-brand-secondary/20",
    subtitle: "text-brand-secondary-strong",
    description: "text-ink/65",
    action: "text-brand-primary",
  },
  highlight: {
    card: "border-ink/10 bg-brand-highlight text-ink",
    icon: "bg-ink text-brand-highlight ring-ink/10",
    subtitle: "text-ink/55",
    description: "text-ink/65",
    action: "text-ink",
  },
};

const cardBase =
  "group relative flex overflow-hidden rounded-3xl border p-6 shadow-[0_18px_50px_rgba(16,24,43,0.07)] transition-[translate,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_26px_70px_rgba(16,24,43,0.13)] motion-reduce:transition-none md:p-8";

export function Services() {
  return (
    <section
      id="produtos"
      className="w-full scroll-mt-32 pt-8 pb-8 md:pt-12 md:pb-12 lg:pt-16 lg:pb-16"
      aria-labelledby="services-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mb-10 md:mb-14">
          <h2
            id="services-title"
            className="max-w-3xl text-3xl font-bold tracking-[-0.04em] text-balance text-ink md:text-4xl lg:text-5xl"
          >
            Criação de sites e sistemas para empresas
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-7 text-ink/65 md:text-lg">
            Do site que apresenta a empresa ao sistema que organiza o dia a dia
            dela.
          </p>
        </header>

        <ul
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6"
          aria-label="Serviços da Zapt"
          role="list"
        >
          {products.map((product) => {
            const tone = toneStyles[product.tone];

            return (
              <li
                key={product.id}
                data-enter="rise"
                className={`${cardBase} ${tone.card}`}
                aria-labelledby={`${product.id}-title`}
              >
                <div className="relative z-10 flex h-full w-full flex-col">
                  <span
                    className={`mb-5 inline-flex size-12 items-center justify-center rounded-2xl ring-1 ${tone.icon}`}
                    aria-hidden="true"
                  >
                    <product.icon className="size-6" />
                  </span>

                  <h3
                    id={`${product.id}-title`}
                    className="max-w-xl text-xl leading-tight font-bold tracking-[-0.025em] md:text-2xl"
                  >
                    {product.title}
                    {product.subtitle && (
                      <span className={`block ${tone.subtitle}`}>
                        {product.subtitle}
                      </span>
                    )}
                  </h3>

                  <p
                    className={`mt-3 max-w-xl text-sm leading-relaxed md:text-base ${tone.description}`}
                  >
                    {product.description}
                  </p>

                  <div className="mt-auto pt-3">
                    <Link
                      href={serviceUrl(product.slug)}
                      className={`inline-flex min-h-11 items-center gap-2 rounded-md text-base font-semibold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current ${tone.action}`}
                    >
                      {product.linkLabel}
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
