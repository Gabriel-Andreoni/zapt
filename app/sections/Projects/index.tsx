import Image, { type StaticImageData } from "next/image";
import { LockKeyhole } from "lucide-react";
import { PrimaryAction } from "@/components/ui/primary-action";
import mvQuiosques from "@/public/projects/mv-quiosques.jpg";
import valverdeEngenharia from "@/public/projects/valverde-engenharia.jpg";
import playgroundsMagia from "@/public/projects/playgrounds-magia.jpg";

type Project = {
  id: string;
  name: string;
  description: string;
  domain: string;
  image: StaticImageData;
  imageAlt: string;
};

const featuredProject: Project = {
  id: "mv-quiosques",
  name: "MV Quiosques",
  description:
    "Site para uma empresa de quiosques, decks e pergolados, com os serviços separados por tipo e pedido de orçamento.",
  domain: "mvquiosques.com.br",
  image: mvQuiosques,
  imageAlt:
    "Página inicial da MV Quiosques, com quiosques de sapê à beira da piscina e a chamada Quiosques de Madeira Sob Medida.",
};

const projects: Project[] = [
  {
    id: "valverde-engenharia",
    name: "Valverde Engenharia",
    description:
      "Site para uma empresa de segurança contra incêndio, com os serviços de AVCB e CLCB e agendamento de vistoria.",
    domain: "valverdeengenharia.com.br",
    image: valverdeEngenharia,
    imageAlt:
      "Página inicial da Valverde Engenharia, com destaque para segurança contra incêndio e agendamento de vistoria.",
  },
  {
    id: "playgrounds-magia",
    name: "Playgrounds Magia",
    description:
      "Site para uma fabricante de playgrounds de madeira, com modelos, projetos sob medida e contato para orçamento.",
    domain: "playgroundsmagia.com.br",
    image: playgroundsMagia,
    imageAlt:
      "Página inicial da Playgrounds Magia, com playground de madeira em um jardim e a chamada Crie Memórias Incríveis.",
  },
];

function getProjectUrl(project: Project) {
  return `https://www.${project.domain}/`;
}

function ProjectPreview({
  project,
  featured = false,
}: {
  project: Project;
  featured?: boolean;
}) {
  return (
    <a
      href={getProjectUrl(project)}
      target="_blank"
      rel="noopener noreferrer"
      className="block min-w-0 overflow-hidden rounded-xl border border-brand-primary/10 bg-surface-soft transition-colors duration-150 hover:border-brand-primary/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary motion-reduce:transition-none sm:rounded-2xl"
    >
      <div
        aria-hidden="true"
        className="flex h-9 items-center gap-3 border-b border-brand-primary/8 px-3 sm:h-10 sm:px-4"
      >
        <div className="hidden shrink-0 items-center gap-1.5 min-[360px]:flex">
          <span className="size-2 rounded-full bg-ink/20" />
          <span className="size-2 rounded-full bg-brand-secondary/60" />
          <span className="size-2 rounded-full bg-brand-primary/60" />
        </div>
        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-md bg-white/80 px-2.5 py-1 text-[0.625rem] font-medium text-ink/70 sm:text-xs">
          <LockKeyhole className="size-3 shrink-0" />
          <span className="truncate">{project.domain}</span>
        </div>
      </div>
      <Image
        data-enter="image"
        src={project.image}
        alt={project.imageAlt}
        placeholder="blur"
        sizes={
          featured
            ? "(min-width: 1280px) 700px, (min-width: 1024px) 57vw, (min-width: 640px) calc(100vw - 96px), calc(100vw - 64px)"
            : "(min-width: 1280px) 560px, (min-width: 768px) calc(50vw - 72px), (min-width: 640px) calc(100vw - 96px), calc(100vw - 64px)"
        }
        className="aspect-[1.94] h-auto w-full object-cover object-top"
      />
      <span className="sr-only">(abre o site em uma nova aba)</span>
    </a>
  );
}

function ProjectLink({ project }: { project: Project }) {
  return (
    <a
      href={getProjectUrl(project)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visitar site da ${project.name} (abre em uma nova aba)`}
      className="inline-flex min-h-11 w-fit items-center rounded-md text-base font-semibold text-brand-primary underline-offset-4 transition-colors duration-150 hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary motion-reduce:transition-none sm:text-lg"
    >
      Visitar site
    </a>
  );
}

const cardClassName =
  "min-w-0 rounded-3xl border border-brand-primary/10 bg-white";

export function Projects() {
  return (
    <section
      id="projetos"
      aria-labelledby="projects-title"
      className="relative isolate w-full scroll-mt-8 py-12 md:scroll-mt-16 md:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mb-8 md:mb-12">
          <h2
            id="projects-title"
            className="text-[clamp(2.5rem,5.4vw,4.5rem)] leading-[1.02] font-bold tracking-[-0.055em] text-ink"
          >
            Sites para empresas
            <span className="block text-brand-primary">que já estão no ar</span>
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-pretty text-ink/70 sm:text-lg">
            Três empresas que já usam um site feito pela Zapt. Clique para
            visitar cada um.
          </p>
        </header>

        <div className="grid gap-5 md:gap-6">
          <article
            aria-labelledby={`${featuredProject.id}-title`}
            className={`${cardClassName} grid items-center gap-6 p-4 sm:gap-8 sm:p-6 lg:grid-cols-12`}
          >
            <div className="min-w-0 lg:order-2 lg:col-span-7">
              <ProjectPreview project={featuredProject} featured />
            </div>
            <div className="min-w-0 px-2 pb-1 sm:px-2 lg:order-1 lg:col-span-5 lg:p-4">
              <h3
                id={`${featuredProject.id}-title`}
                className="text-3xl font-bold tracking-[-0.04em] text-ink sm:text-4xl"
              >
                {featuredProject.name}
              </h3>
              <p className="mt-4 max-w-lg text-base leading-7 text-ink/70 sm:text-lg">
                {featuredProject.description}
              </p>
              <div className="mt-3">
                <ProjectLink project={featuredProject} />
              </div>
            </div>
          </article>

          <div className="grid gap-5 md:grid-cols-2 md:gap-6">
            {projects.map((project) => (
              <article
                key={project.id}
                aria-labelledby={`${project.id}-title`}
                className={`${cardClassName} flex flex-col p-4 sm:p-6`}
              >
                <ProjectPreview project={project} />
                <div className="flex flex-1 flex-col px-2 pt-6 pb-1">
                  <h3
                    id={`${project.id}-title`}
                    className="text-[1.75rem] leading-tight font-bold tracking-[-0.04em] text-ink sm:text-3xl"
                  >
                    {project.name}
                  </h3>
                  <p className="mt-3 text-base leading-7 text-ink/70 sm:text-lg">
                    {project.description}
                  </p>
                  <div className="mt-auto pt-3">
                    <ProjectLink project={project} />
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="relative isolate flex flex-col gap-6 overflow-hidden rounded-3xl bg-[#08152c] p-6 text-white sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h3 className="text-2xl leading-tight font-bold tracking-[-0.035em] text-balance sm:text-3xl">
                Precisa de um site ou de um sistema?
              </h3>
              <p className="mt-2 text-base text-white/75 sm:text-lg">
                Conte o que a sua empresa faz e o que falta hoje.
              </p>
            </div>
            <PrimaryAction
              href="#contato"
              className="w-full shrink-0 sm:w-fit sm:text-base"
            >
              Conversar sobre meu projeto
            </PrimaryAction>
          </div>
        </div>
      </div>
    </section>
  );
}
