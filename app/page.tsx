import type { Metadata } from "next";
import Hero from "./sections/Hero";
import { About } from "./sections/About";
import { CallToAction } from "./sections/CallToAction";
import { Footer } from "./sections/Footer";
import { Services } from "./sections/Services";
import { Projects } from "./sections/Projects";
import { EntranceAnimations } from "@/components/motion/entrance";
import { StructuredData } from "@/components/seo/structured-data";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  // Título, descrição e imagem do link compartilhado. O título e a descrição são
  // os do layout; a imagem é app/opengraph-image.png.
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Zapt",
    url: "/",
  },
};

export default function Home() {
  return (
    <main id="conteudo" className="relative isolate min-h-screen overflow-x-clip bg-surface-canvas">
      <Hero />
      <Services />
      <Projects />
      <About />
      <CallToAction />
      <Footer />
      <EntranceAnimations />
      <StructuredData />
    </main>
  );
}
