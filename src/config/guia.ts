/**
 * Dados administrativos e editáveis do Caderno do Hóspede.
 * Campo vazio ("") = o elemento correspondente NÃO aparece no site.
 * Nunca preencha com dados fictícios.
 */
export interface Depoimento {
  name: string;
  origin: string;
  text: string;
}

export const guia = {
  publicUrl: "https://villa-prompt-pal.lovable.app",

  whatsapp: "5532999364977",
  whatsappDisplay: "+55 (32) 99936-4977",
  email: "villabichinho@gmail.com",

  wifiNetwork: "Villa Bichinho",
  wifiPassword: "villabichinho26",

  /** Cardápios digitais */
  menuUrl: "https://villa-menu-magic.lovable.app",
  menuPiscinaUrl: "https://villa-menu-magic.lovable.app/piscina",
  menuCavernaUrl: "https://villa-menu-magic.lovable.app/caverna",

  /** Avaliações públicas */
  reviewGoogleUrl: "https://www.google.com/travel/search?q=villa%20bichinho&g2lb=4965990%2C72471280%2C72573224%2C72686036%2C72803964%2C72882230%2C73064764%2C121529350%2C121608706%2C121921501%2C121951222%2C122078727%2C122097177%2C122134888%2C122147525%2C122258383&hl=en-BR&gl=br&ssta=1&ts=CAEaRQonEiUyIzB4YTFiZmMxNDQxOGMyNzM6MHg1ZTdhNGY1NTU5MmQyOTBiEhoSFAoHCOoPEAwYAhIHCOoPEAwYAxgBMgIQAA&qs=CAEyE0Nnb0lpOUsweWRYcWs3MWVFQUU4AkIJCQspLVlVT3pe&ap=ugEHcmV2aWV3cw&ictx=111&ved=0CAAQ5JsGahcKEwjA0u27tq2YAxUAAAAAHQAAAAAQAw",
  reviewBookingUrl: "",
  reviewAirbnbUrl: "",

  /** Saúde */
  hospitalName: "",
  hospitalPhone: "",
  hospitalMapsUrl: "",
  pharmacyName: "",
  pharmacyPhone: "",
  pharmacyMapsUrl: "",

  /** Depoimentos (array vazio = seção oculta). Mantidos no idioma original. */
  depoimentos: [
    {
      name: "Mariana & Rafael",
      origin: "São Paulo, SP",
      text: "Lugar mágico. Cada detalhe pensado com carinho — saímos renovados, com vontade de voltar logo.",
    },
    {
      name: "Juliana Costa",
      origin: "Belo Horizonte, MG",
      text: "A hospitalidade da Villa é única. O silêncio, o café, o cuidado da equipe… é o tipo de lugar que cura.",
    },
    {
      name: "Pedro Henrique",
      origin: "Rio de Janeiro, RJ",
      text: "Bichinho já é especial, e a Villa eleva a experiência. Dormimos com o som dos grilos e acordamos com os pássaros.",
    },
  ] as Depoimento[],
};

export const whatsappUrl = (text?: string) =>
  `https://wa.me/${guia.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const telUrl = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;
