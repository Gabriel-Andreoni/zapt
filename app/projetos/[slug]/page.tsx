import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CallToAction } from "@/app/sections/CallToAction";
import { Footer } from "@/app/sections/Footer";
import { PageIntro } from "@/components/layout/page-intro";
import { EntranceAnimations } from "@/components/motion/entrance";
import { ProjectPreview } from "@/components/project-preview";
import { PrimaryAction } from "@/components/ui/primary-action";
import { getProjectUrl, projectPageUrl, projects } from "@/lib/projects";
import { serviceUrl } from "@/lib/services";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ id }) => ({ slug: id }));
}

async function getProject(params: Props["params"]) {
  const { slug } = await params;
  return projects.find((project) => project.id === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await getProject(params);

  return {
    title: `Site da ${project.name}: projeto da Zapt`,
    description: project.metaDescription,
    alternates: { canonical: projectPageUrl(project.id) },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: "Zapt",
      url: projectPageUrl(project.id),
      images: [
        {
          url: project.image.src,
          width: project.image.width,
          height: project.image.height,
          alt: project.imageAlt,
        },
      ],
    },
  };
}

const headingClassName =
  "text-3xl font-bold tracking-[-0.04em] text-balance text-ink md:text-4xl";

const linkClassName =
  "rounded-md font-semibold text-brand-primary underline-offset-4 transition-colors duration-150 hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary";

const container = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";

export default async function ProjectPage({ params }: Props) {
  const project = await getProject(params);
  const otherProjects = projects.filter(({ id }) => id !== project.id);

  return (
    <main
      id="conteudo"
      className="relative isolate min-h-screen overflow-x-clip bg-surface-canvas"
    >
      <PageIntro
        name={project.name}
        path={projectPageUrl(project.id)}
        parent={{ name: "Projetos", href: "/#projetos" }}
        title={`Site da ${project.name}`}
        intro={project.description}
      >
        <PrimaryAction
          href={getProjectUrl(project)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visitar site da ${project.name} (abre em uma nova aba)`}
        >
          Visitar site
        </PrimaryAction>
      </PageIntro>

      <div className={`${container} pt-8 md:pt-12`}>
        <ProjectPreview
          project={project}
          sizes="(min-width: 1280px) 1216px, calc(100vw - 32px)"
          preload
        />
      </div>

      <section aria-labelledby="client-title" className="py-12 md:py-16">
        <div className={`${container} grid gap-6 lg:grid-cols-12 lg:gap-8`}>
          <h2 id="client-title" className={`${headingClassName} lg:col-span-5`}>
            Quem é o cliente
          </h2>
          <p className="max-w-2xl text-base leading-7 text-pretty text-ink/80 md:text-lg md:leading-8 lg:col-span-7">
            {project.client}
          </p>
        </div>
      </section>

      <section
        aria-labelledby="features-title"
        className="bg-surface-sky py-12 md:py-16"
      >
        <div className={container}>
          <h2 id="features-title" className={headingClassName}>
            O que o site tem
          </h2>
          <ul
            className="mt-8 grid gap-8 sm:grid-cols-2 md:mt-10"
            role="list"
          >
            {project.features.map((feature) => (
              <li key={feature.title}>
                <h3 className="text-xl leading-7 font-semibold text-ink">
                  {feature.title}
                </h3>
                <p className="mt-2 max-w-lg text-base leading-7 text-pretty text-ink/70">
                  {feature.description}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-base leading-7 text-ink/80">
            Quer um site para a sua empresa? Veja como funciona a{" "}
            <Link
              href={serviceUrl("criacao-de-sites")}
              className={`${linkClassName} underline`}
            >
              criação de sites
            </Link>{" "}
            na Zapt.
          </p>
        </div>
      </section>

      <nav aria-labelledby="other-projects-title" className="py-12 md:py-16">
        <div className={container}>
          <h2
            id="other-projects-title"
            className="text-xl font-semibold text-ink"
          >
            Outros projetos
          </h2>
          <ul
            className="mt-2 flex flex-col gap-x-8 sm:flex-row sm:flex-wrap"
            role="list"
          >
            {otherProjects.map(({ id, name }) => (
              <li key={id}>
                <Link
                  href={projectPageUrl(id)}
                  className={`${linkClassName} inline-flex min-h-11 items-center`}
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
