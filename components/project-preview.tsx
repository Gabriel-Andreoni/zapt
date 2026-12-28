import Image from "next/image";
import { LockKeyhole } from "lucide-react";
import { getProjectUrl, type Project } from "@/lib/projects";

/** Imagem do site do cliente, com o endereço em cima. Abre o site em outra aba. */
export function ProjectPreview({
  project,
  sizes,
  preload = false,
}: {
  project: Project;
  sizes: string;
  preload?: boolean;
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
        sizes={sizes}
        preload={preload}
        className="aspect-[1.94] h-auto w-full object-cover object-top"
      />
      <span className="sr-only">(abre o site em uma nova aba)</span>
    </a>
  );
}
