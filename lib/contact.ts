// Dados de contato da Zapt. O que ficar vazio não aparece no site.
export const contact = {
  // Só números, com o código do país na frente e sem o +.
  whatsapp: "351961247312",
  email: "",
  // Só o nome de usuário, sem @.
  instagram: "",
};

const whatsappMessage = encodeURIComponent(
  "Olá! Conheci a Zapt pelo site e quero conversar sobre um projeto.",
);

export const whatsappUrl = `https://wa.me/${contact.whatsapp}?text=${whatsappMessage}`;

/** Props dos botões que abrem a conversa. Todos abrem em uma nova aba. */
export const whatsappLink = {
  href: whatsappUrl,
  target: "_blank",
  rel: "noopener noreferrer",
};
