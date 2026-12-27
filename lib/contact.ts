// Dados de contato da Zapt. O que ficar vazio não aparece no site.
export const contact = {
  // Só números, com país e DDD. Formato: 55 + DDD + número.
  whatsapp: "",
  email: "",
  // Só o nome de usuário, sem @.
  instagram: "",
};

const whatsappMessage = encodeURIComponent(
  "Olá! Conheci a Zapt pelo site e quero conversar sobre um projeto.",
);

// Sem número, o WhatsApp abre com a mensagem pronta e pede para escolher um contato.
export const whatsappUrl = `https://wa.me/${contact.whatsapp}?text=${whatsappMessage}`;
