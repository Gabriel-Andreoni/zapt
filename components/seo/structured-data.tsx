import { contact } from "@/lib/contact";
import { siteUrl } from "@/lib/site";

const organizationId = `${siteUrl}/#organization`;

// Dados da empresa para os buscadores. Não aparecem na página. Os contatos vêm
// de lib/contact.ts, e os que estão vazios ficam de fora.
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: "Zapt",
      url: `${siteUrl}/`,
      logo: `${siteUrl}/logo.png`,
      description:
        "Criação de sites, aplicações web e sistemas de gestão sob medida para empresas.",
      ...(contact.whatsapp && { telephone: `+${contact.whatsapp}` }),
      ...(contact.email && { email: contact.email }),
      ...(contact.instagram && {
        sameAs: [`https://www.instagram.com/${contact.instagram}/`],
      }),
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "Zapt",
      url: `${siteUrl}/`,
      inLanguage: "pt-BR",
      publisher: { "@id": organizationId },
    },
  ],
};

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
      }}
    />
  );
}
