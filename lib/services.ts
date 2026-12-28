// Conteúdo das páginas em /servicos. Uma página nova começa por um item aqui.
export type ServiceSlug =
  | "criacao-de-sites"
  | "aplicacoes-web"
  | "sistemas-de-gestao"
  | "modernizacao-de-sistemas";

export type Service = {
  slug: ServiceSlug;
  /** Nome curto, usado nos links e na trilha de navegação. */
  name: string;
  /** Título e descrição que aparecem no Google. */
  metaTitle: string;
  metaDescription: string;
  title: string;
  intro: string;
  /** Situações em que o serviço faz sentido. */
  situations: string[];
  detailsTitle: string;
  details: { title: string; description: string }[];
  questions: { question: string; answer: string }[];
};

export const services: Service[] = [
  {
    slug: "criacao-de-sites",
    name: "Criação de sites",
    metaTitle: "Criação de sites institucionais e landing pages | Zapt",
    metaDescription:
      "Criação de sites institucionais e landing pages para empresas, com design, textos e velocidade cuidados pela Zapt. Veja como funciona e peça um orçamento.",
    title: "Criação de sites para empresas",
    intro:
      "Um site que explica o que a sua empresa faz e leva o visitante até o contato. A Zapt cuida do design, dos textos e da velocidade da página.",
    situations: [
      "A empresa depende só de indicação ou das redes sociais para ser encontrada.",
      "O site atual é antigo, lento ou difícil de usar no celular.",
      "Os clientes fazem sempre as mesmas perguntas antes de pedir um orçamento.",
      "Um serviço ou uma campanha precisa de uma página própria.",
    ],
    detailsTitle: "O que fazemos",
    details: [
      {
        title: "Site institucional",
        description:
          "Apresenta a empresa, os serviços e os trabalhos já feitos, com um caminho claro até o contato.",
      },
      {
        title: "Landing page",
        description:
          "Uma página única para um serviço, um produto ou uma campanha, com um só objetivo.",
      },
      {
        title: "Design e textos",
        description:
          "O visual parte da marca da sua empresa. Os textos usam as palavras que os seus clientes usam.",
      },
      {
        title: "Velocidade e celular",
        description:
          "Imagens e código leves, em páginas que funcionam bem no computador e no celular.",
      },
    ],
    questions: [
      {
        question: "Quanto custa um site para empresa?",
        answer:
          "Depende de quantas páginas ele tem, dos textos e fotos que já existem e do que precisa além das páginas, como integrações. Por isso o orçamento vem depois de uma conversa sobre o projeto.",
      },
      {
        question: "Qual é a diferença entre site institucional e landing page?",
        answer:
          "O site institucional apresenta a empresa inteira e costuma ter várias páginas. A landing page tem uma página só e trata de um único assunto, como um serviço ou uma campanha.",
      },
      {
        question: "O que preciso ter pronto para começar?",
        answer:
          "Não precisa ter tudo pronto. Ajuda trazer o logo, fotos do seu trabalho e a lista dos serviços que você quer mostrar.",
      },
    ],
  },
  {
    slug: "aplicacoes-web",
    name: "Aplicações web",
    metaTitle: "Desenvolvimento de aplicações web sob medida | Zapt",
    metaDescription:
      "Desenvolvimento de aplicações web sob medida para a sua equipe ou os seus clientes: áreas do cliente, ferramentas internas e integrações. Fale com a Zapt.",
    title: "Desenvolvimento de aplicações web sob medida",
    intro:
      "Sistemas que rodam no navegador, feitos para uma tarefa específica da sua equipe ou dos seus clientes.",
    situations: [
      "Uma planilha que várias pessoas editam ficou difícil de controlar.",
      "A equipe copia a mesma informação de um lugar para outro.",
      "Os clientes ligam para saber algo que poderiam consultar sozinhos.",
      "Os programas prontos não acompanham o jeito como a empresa trabalha.",
    ],
    detailsTitle: "Exemplos do que dá para construir",
    details: [
      {
        title: "Área do cliente",
        description:
          "O cliente entra com login e consulta os seus pedidos, documentos ou solicitações.",
      },
      {
        title: "Ferramenta interna",
        description:
          "Uma tela para cada etapa do trabalho, no lugar de planilhas e mensagens soltas.",
      },
      {
        title: "Painel de acompanhamento",
        description:
          "Os números que a equipe precisa ver todo dia, reunidos em uma única tela.",
      },
      {
        title: "Integração entre sistemas",
        description:
          "Os programas que a empresa já usa trocam dados entre si, quando eles permitem essa ligação.",
      },
    ],
    questions: [
      {
        question: "Qual é a diferença entre um site e uma aplicação web?",
        answer:
          "O site apresenta informações para quem visita. Na aplicação web, a pessoa faz alguma coisa: cadastra, consulta, aprova ou acompanha um pedido, por exemplo.",
      },
      {
        question: "É preciso instalar alguma coisa?",
        answer:
          "Não. A aplicação web abre no navegador, no computador ou no celular, por um endereço, como um site.",
      },
      {
        question: "Quanto custa uma aplicação web?",
        answer:
          "Depende de quantas telas ela tem, de quem vai usar e dos sistemas com que precisa conversar. O orçamento vem depois de entendermos a tarefa que ela vai resolver.",
      },
    ],
  },
  {
    slug: "sistemas-de-gestao",
    name: "Sistemas de gestão",
    metaTitle: "Sistemas de gestão sob medida: ERP e CRM | Zapt",
    metaDescription:
      "Sistemas de gestão sob medida, como ERP e CRM, que reúnem cadastros, processos e dados da sua empresa em um só lugar. Entenda as diferenças e fale com a Zapt.",
    title: "Sistemas de gestão sob medida: ERP e CRM",
    intro:
      "Cadastros, processos e dados em um só lugar, seguindo a rotina da sua empresa.",
    situations: [
      "Cada setor tem a sua própria planilha, e os números não batem.",
      "O histórico de um cliente está espalhado entre mensagens, e-mails e cadernos.",
      "A empresa paga por um sistema pronto e usa só uma parte pequena dele.",
      "Para saber como o mês está indo, alguém precisa montar um relatório à mão.",
    ],
    detailsTitle: "O que um sistema de gestão pode reunir",
    details: [
      {
        title: "ERP: a operação",
        description:
          "Vendas, compras, estoque e financeiro no mesmo sistema, com cada informação digitada uma vez só.",
      },
      {
        title: "CRM: os clientes",
        description:
          "Contatos, propostas e conversas de cada cliente, com o próximo passo de cada negociação.",
      },
      {
        title: "Acessos por função",
        description:
          "Cada pessoa vê e altera apenas o que faz parte do seu trabalho.",
      },
      {
        title: "Relatórios",
        description:
          "Os dados que a direção acompanha, sem depender de uma planilha montada à mão.",
      },
    ],
    questions: [
      {
        question: "Qual é a diferença entre ERP e CRM?",
        answer:
          "O ERP cuida da operação da empresa, como estoque, compras e financeiro. O CRM cuida do relacionamento com os clientes, da primeira conversa ao pós-venda. Um sistema sob medida pode juntar partes dos dois.",
      },
      {
        question: "Quando vale a pena um sistema sob medida?",
        answer:
          "Quando a rotina da empresa não cabe em um sistema pronto, ou quando ela precisa de vários programas que não conversam entre si. Se um sistema pronto resolve bem, ele costuma ser o caminho mais simples.",
      },
      {
        question: "É preciso trocar tudo de uma vez?",
        answer:
          "Não. Dá para começar pela parte que mais atrapalha o dia a dia e ampliar o sistema a partir dela.",
      },
    ],
  },
  {
    slug: "modernizacao-de-sistemas",
    name: "Modernização de sistemas",
    metaTitle: "Modernização de sistemas e consultoria técnica | Zapt",
    metaDescription:
      "Modernização de sistemas antigos e consultoria técnica: a Zapt corrige lentidão, atualiza a tecnologia e facilita a manutenção. Conte como está o seu sistema.",
    title: "Modernização de sistemas e consultoria técnica",
    intro:
      "Revisamos sistemas antigos para corrigir lentidão, atualizar a tecnologia e facilitar a manutenção.",
    situations: [
      "O sistema ficou lento, e ninguém sabe dizer o motivo.",
      "Qualquer mudança pequena demora ou quebra outra parte.",
      "A tecnologia usada não recebe mais atualizações.",
      "Quem fez o sistema não está mais disponível para cuidar dele.",
    ],
    detailsTitle: "O que fazemos",
    details: [
      {
        title: "Revisão do sistema",
        description:
          "Olhamos o código, os dados e a forma como a equipe usa o sistema para encontrar a origem dos problemas.",
      },
      {
        title: "Correção de lentidão",
        description:
          "Ajustamos as telas e consultas que mais atrasam o trabalho.",
      },
      {
        title: "Atualização da tecnologia",
        description:
          "Trocamos as partes sem suporte por versões atuais, em etapas.",
      },
      {
        title: "Manutenção mais simples",
        description:
          "Organizamos o código para que as próximas mudanças sejam mais fáceis de fazer.",
      },
    ],
    questions: [
      {
        question: "É melhor corrigir o sistema antigo ou fazer outro?",
        answer:
          "Depende do estado dele. Se a base é boa, corrigir por partes costuma dar menos trabalho. Se cada ajuste cria um problema novo, refazer pode compensar. A revisão serve para responder isso.",
      },
      {
        question: "Vocês trabalham em sistemas feitos por outra empresa?",
        answer:
          "Sim. Para avaliar, precisamos de acesso ao código e de alguém que conheça a rotina de quem usa o sistema.",
      },
      {
        question: "Quanto custa modernizar um sistema?",
        answer:
          "Depende do tamanho do sistema e do que a revisão encontrar. Por isso o primeiro passo é uma conversa sobre como ele funciona hoje.",
      },
    ],
  },
];

export function serviceUrl(slug: ServiceSlug) {
  return `/servicos/${slug}`;
}
