import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CallToAction } from "@/app/sections/CallToAction";
import { Footer } from "@/app/sections/Footer";
import { PageIntro } from "@/components/layout/page-intro";
import { EntranceAnimations } from "@/components/motion/entrance";
import { PrimaryAction } from "@/components/ui/primary-action";
import { WorkSteps } from "@/components/work-steps";
import { whatsappLink } from "@/lib/contact";
import { services, serviceUrl } from "@/lib/services";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

async function getService(params: Props["params"]) {
  const { slug } = await params;
  return services.find((service) => service.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = await getService(params);

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: serviceUrl(service.slug) },
  };
}

const headingClassName =
  "text-3xl font-bold tracking-[-0.04em] text-balance text-ink md:text-4xl";

const container = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";

export default async function ServicePage({ params }: Props) {
  const service = await getService(params);
  const otherServices = services.filter(({ slug }) => slug !== service.slug);

  return (
    <main
      id="conteudo"
      className="relative isolate min-h-screen overflow-x-clip bg-surface-canvas"
    >
      <PageIntro
        name={service.name}
        path={serviceUrl(service.slug)}
        parent={{ name: "Serviços", href: "/#produtos" }}
        title={service.title}
        intro={service.intro}
      >
        <PrimaryAction
          {...whatsappLink}
          aria-label="Pedir orçamento pelo WhatsApp (abre em uma nova aba)"
        >
          Pedir orçamento
        </PrimaryAction>
      </PageIntro>

      <section aria-labelledby="situations-title" className="py-12 md:py-16">
        <div className={`${container} grid gap-6 lg:grid-cols-12 lg:gap-8`}>
          <h2
            id="situations-title"
            className={`${headingClassName} lg:col-span-5`}
          >
            Quando faz sentido
          </h2>
          <ul
            className="border-t border-ink/10 lg:col-span-7"
            role="list"
          >
            {service.situations.map((situation) => (
              <li
                key={situation}
                className="border-b border-ink/10 py-4 text-base leading-7 text-ink/80 md:text-lg"
              >
                {situation}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        aria-labelledby="details-title"
        className="bg-surface-sky py-12 md:py-16"
      >
        <div className={container}>
          <h2 id="details-title" className={headingClassName}>
            {service.detailsTitle}
          </h2>
          <ul
            className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2 md:mt-10"
            role="list"
          >
            {service.details.map((detail) => (
              <li key={detail.title}>
                <h3 className="text-xl leading-7 font-semibold text-ink">
                  {detail.title}
                </h3>
                <p className="mt-2 max-w-lg text-base leading-7 text-pretty text-ink/70">
                  {detail.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="steps-title" className="py-12 md:py-16">
        <div className={`${container} grid gap-6 lg:grid-cols-12 lg:gap-8`}>
          <h2 id="steps-title" className={`${headingClassName} lg:col-span-5`}>
            Como funciona
          </h2>
          <WorkSteps className="lg:col-span-7" />
        </div>
      </section>

      <section aria-labelledby="questions-title" className="pb-12 md:pb-16">
        <div className={`${container} grid gap-6 lg:grid-cols-12 lg:gap-8`}>
          <h2
            id="questions-title"
            className={`${headingClassName} lg:col-span-5`}
          >
            Dúvidas comuns
          </h2>
          <div className="space-y-8 lg:col-span-7">
            {service.questions.map(({ question, answer }) => (
              <div key={question}>
                <h3 className="text-xl leading-7 font-semibold text-balance text-ink">
                  {question}
                </h3>
                <p className="mt-2 max-w-2xl text-base leading-7 text-pretty text-ink/70">
                  {answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <nav aria-labelledby="other-services-title" className="pb-12 md:pb-16">
        <div className={container}>
          <h2
            id="other-services-title"
            className="text-xl font-semibold text-ink"
          >
            Outros serviços
          </h2>
          <ul
            className="mt-2 flex flex-col gap-x-8 sm:flex-row sm:flex-wrap"
            role="list"
          >
            {otherServices.map(({ slug, name }) => (
              <li key={slug}>
                <Link
                  href={serviceUrl(slug)}
                  className="inline-flex min-h-11 items-center rounded-md text-base font-semibold text-brand-primary underline-offset-4 transition-colors duration-150 hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary"
                >
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <CallToAction />
      <Footer />
      <EntranceAnimations />
    </main>
  );
}
