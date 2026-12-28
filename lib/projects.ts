import type { StaticImageData } from "next/image";
import mvQuiosques from "@/public/projects/mv-quiosques.jpg";
import valverdeEngenharia from "@/public/projects/valverde-engenharia.jpg";
import playgroundsMagia from "@/public/projects/playgrounds-magia.jpg";

/**
 * Projetos da página inicial e das páginas em /projetos. O primeiro da lista é o
 * destaque. Os textos descrevem só o que está no ar em cada site: prazos e
 * resultados entram quando o cliente confirmar.
 */
export type Project = {
  id: string;
  name: string;
  description: string;
  domain: string;
  image: StaticImageData;
  imageAlt: string;
  metaDescription: string;
  /** Quem é o cliente. */
  client: string;
  features: { title: string; description: string }[];
};

export const projects: Project[] = [
  {
    id: "mv-quiosques",
    name: "MV Quiosques",
    description:
      "Site para uma empresa de quiosques, decks e pergolados, com os serviços separados por tipo e pedido de orçamento.",
    domain: "mvquiosques.com.br",
    image: mvQuiosques,
    imageAlt:
      "Página inicial da MV Quiosques, com quiosques de sapê à beira da piscina e a chamada Quiosques de Madeira Sob Medida.",
    metaDescription:
      "Conheça o site da MV Quiosques, feito pela Zapt: uma página para cada tipo de quiosque, deck e pergolado, artigos e pedido de orçamento.",
    client:
      "A MV Quiosques fabrica quiosques, pergolados, decks e playgrounds de madeira. Fica em Valinhos, no interior de São Paulo, e trabalha com madeira desde 1985.",
    features: [
      {
        title: "Uma página para cada serviço",
        description:
          "Quiosques, decks, pergolados, playgrounds e espaço pet têm cada um a sua página.",
      },
      {
        title: "Quiosques por tipo de cobertura",
        description:
          "Sapê, telha, piaçava e palha Santa Fé ficam separados, para o cliente ir direto ao modelo que procura.",
      },
      {
        title: "Pedido de orçamento",
        description:
          "O botão de orçamento fica no menu, e o WhatsApp também está à mão.",
      },
      {
        title: "Dicas e guias",
        description:
          "Artigos respondem a dúvidas de quem está pesquisando, como os cuidados com um deck de madeira.",
      },
    ],
  },
  {
    id: "valverde-engenharia",
    name: "Valverde Engenharia",
    description:
      "Site para uma empresa de segurança contra incêndio, com os serviços de AVCB e CLCB e agendamento de vistoria.",
    domain: "valverdeengenharia.com.br",
    image: valverdeEngenharia,
    imageAlt:
      "Página inicial da Valverde Engenharia, com destaque para segurança contra incêndio e agendamento de vistoria.",
    metaDescription:
      "Conheça o site da Valverde Engenharia, feito pela Zapt: uma página única que explica o AVCB e o CLCB e leva ao agendamento de vistoria.",
    client:
      "A Valverde Engenharia cuida da segurança contra incêndio de estabelecimentos e da documentação para obter o AVCB e o CLCB, os certificados do Corpo de Bombeiros. Fica em Valinhos, no interior de São Paulo.",
    features: [
      {
        title: "Tudo em uma página",
        description:
          "Serviços, empresa e contato aparecem em sequência, com atalhos no menu.",
      },
      {
        title: "Agendamento de vistoria",
        description:
          "O mesmo convite aparece no topo, no meio e no fim da página.",
      },
      {
        title: "O serviço em etapas",
        description:
          "Da avaliação preliminar à certificação, o visitante entende o que acontece em cada fase.",
      },
      {
        title: "AVCB e CLCB explicados",
        description:
          "Um texto curto mostra o que são os certificados e por que o estabelecimento precisa deles.",
      },
    ],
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
    metaDescription:
      "Conheça o site da Playgrounds Magia, feito pela Zapt: modelos de playground com página própria, projetos sob medida e pedido de orçamento.",
    client:
      "A Playgrounds Magia fabrica playgrounds de madeira para escolas, condomínios e parques, com modelos prontos e projetos sob medida. Fica em Valinhos, no interior de São Paulo.",
    features: [
      {
        title: "Catálogo de modelos",
        description:
          "Os playgrounds ficam reunidos em uma página, e cada modelo tem a sua própria.",
      },
      {
        title: "Projetos sob medida",
        description:
          "Uma parte do site é para quem precisa de um playground adaptado ao espaço.",
      },
      {
        title: "Pedido de orçamento",
        description:
          "Uma página só para o orçamento, com acesso direto pelo menu.",
      },
      {
        title: "Contato pelo WhatsApp",
        description: "O número aparece no rodapé e abre a conversa com um toque.",
      },
    ],
  },
];

/** Endereço do site do cliente. */
export function getProjectUrl(project: Project) {
  return `https://www.${project.domain}/`;
}

/** Endereço da página do projeto no site da Zapt. */
export function projectPageUrl(id: string) {
  return `/projetos/${id}`;
}
