import Link from "next/link";
import { ProjectPreview } from "@/components/project-preview";
import { PrimaryAction } from "@/components/ui/primary-action";
import { whatsappLink } from "@/lib/contact";
import {
  getProjectUrl,
  projectPageUrl,
  projects,
  type Project,
} from "@/lib/projects";

const [featuredProject, ...otherProjects] = projects;

const linkClassName =
  "inline-flex min-h-11 w-fit items-center rounded-md text-base font-semibold text-brand-primary underline-offset-4 transition-colors duration-150 hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary motion-reduce:transition-none sm:text-lg";

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap gap-x-6">
      <Link
        href={projectPageUrl(project.id)}
        aria-label={`Ver o projeto da ${project.name}`}
        className={linkClassName}
      >
        Ver o projeto
      </Link>
      <a
        href={getProjectUrl(project)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visitar site da ${project.name} (abre em uma nova aba)`}
        className={linkClassName}
      >
        Visitar site
      </a>
    </div>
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
              <ProjectPreview
                project={featuredProject}
                sizes="(min-width: 1280px) 700px, (min-width: 1024px) 57vw, (min-width: 640px) calc(100vw - 96px), calc(100vw - 64px)"
              />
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
                <ProjectLinks project={featuredProject} />
              </div>
            </div>
          </article>

          <div className="grid gap-5 md:grid-cols-2 md:gap-6">
            {otherProjects.map((project) => (
              <article
                key={project.id}
                aria-labelledby={`${project.id}-title`}
                className={`${cardClassName} flex flex-col p-4 sm:p-6`}
              >
                <ProjectPreview
                  project={project}
                  sizes="(min-width: 1280px) 560px, (min-width: 768px) calc(50vw - 72px), (min-width: 640px) calc(100vw - 96px), calc(100vw - 64px)"
                />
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
                    <ProjectLinks project={project} />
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
              {...whatsappLink}
              aria-label="Conversar sobre meu projeto pelo WhatsApp (abre em uma nova aba)"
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
