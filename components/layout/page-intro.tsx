import type { ReactNode } from "react";
import Link from "next/link";
import { siteUrl } from "@/lib/site";
import { JsonLd } from "@/components/seo/json-ld";
import { SiteHeader } from "./site-header";

type PageIntroProps = {
  /** Nome e endereço da página, para a trilha de navegação. */
  name: string;
  path: string;
  /** Seção da página inicial de onde a página parte. */
  parent: { name: string; href: string };
  title: string;
  intro: string;
  children: ReactNode;
};

/** Topo das páginas internas: menu, trilha de navegação, título e ação. */
export function PageIntro({
  name,
  path,
  parent,
  title,
  intro,
  children,
}: PageIntroProps) {
  return (
    <section
      aria-labelledby="page-title"
      className="relative isolate bg-[#08152c] text-white"
    >
      <SiteHeader />

      <div className="mx-auto w-full max-w-7xl px-6 pt-6 pb-12 sm:px-10 sm:pt-10 sm:pb-16 lg:px-8 lg:pb-20">
        <nav aria-label="Trilha de navegação">
          <ol
            className="flex flex-wrap items-center gap-x-2 text-sm text-white/70"
            role="list"
          >
            {[{ name: "Início", href: "/" }, parent].map((item) => (
              <li key={item.href} className="flex items-center gap-2">
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center rounded-md transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-highlight"
                >
                  {item.name}
                </Link>
                <span aria-hidden="true">/</span>
              </li>
            ))}
            <li aria-current="page" className="text-white">
              {name}
            </li>
          </ol>
        </nav>

        <h1
          id="page-title"
          className="mt-4 max-w-[20ch] text-[clamp(2.25rem,5vw,4.25rem)] leading-[1.04] font-bold tracking-[-0.05em] text-balance"
        >
          {title}
        </h1>
        <p className="mt-6 max-w-[41rem] text-base leading-7 text-pretty text-white/70 sm:text-lg lg:text-xl lg:leading-8">
          {intro}
        </p>
        <div className="mt-8">{children}</div>
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Início",
              item: `${siteUrl}/`,
            },
            {
              "@type": "ListItem",
              position: 2,
              name,
              item: `${siteUrl}${path}`,
            },
          ],
        }}
      />
    </section>
  );
}
