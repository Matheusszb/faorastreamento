export const company = {
  name: "FAO Rastreamento Veicular",
  shortName: "FAO Rastreamento",
  slogan: "Sua melhor opção de segurança!",
  phone: "(92) 98128-3802",
  whatsapp: "https://wa.me/5592981283802",
  instagram: "https://www.instagram.com/faorastreamento/",
  instagramHandle: "@faorastreamento",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "",
  defaultMessage:
    "Olá! Vim pelo site da FAO Rastreamento e gostaria de saber mais sobre os planos e agendar minha instalação gratuita.",
  fleetMessage:
    "Olá! Vim pelo site da FAO Rastreamento e gostaria de solicitar uma proposta personalizada para minha frota empresarial.",
  appMessage:
    "Olá! Gostaria de saber como acessar o aplicativo da FAO Rastreamento.",
};

export function whatsappUrl(message = company.defaultMessage) {
  return `${company.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const navigation = [
  { label: "Início", href: "#inicio" },
  { label: "Tecnologia", href: "#tecnologia" },
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Planos", href: "#planos" },
  { label: "Aplicativo", href: "#aplicativo" },
  { label: "Perguntas frequentes", href: "#perguntas" },
  { label: "Contato", href: "#contato" },
];

const prices = { moto: "39,90", carro: "49,90", caminhao: "89,90" } as const;

export const plans = [
  {
    id: "moto",
    name: "Plano Moto",
    category: "Para sua liberdade",
    price: prices.moto,
    image: "/images/moto.webp",
    imageAlt: "Motocicleta esportiva preta com iluminação dourada",
    benefits: [
      "Monitoramento 24h via GPS",
      "Bloqueio e desbloqueio remoto",
      "Acompanhamento em tempo real",
      "Acesso pelo aplicativo",
      "Suporte especializado",
    ],
    cta: "Proteger minha moto",
    message: `Olá! Vim pelo site da FAO Rastreamento e tenho interesse no plano para motos de R$ ${prices.moto} mensais. Gostaria de saber como contratar e agendar minha instalação gratuita.`,
  },
  {
    id: "carro",
    name: "Plano Carro",
    category: "Para sua tranquilidade",
    price: prices.carro,
    image: "/images/carro.webp",
    imageAlt: "Automóvel premium grafite com iluminação dourada",
    benefits: [
      "Monitoramento 24h via GPS",
      "Bloqueio e desbloqueio remoto",
      "Rastreamento em tempo real",
      "Acompanhamento pelo celular",
      "Suporte especializado",
    ],
    cta: "Proteger meu carro",
    message: `Olá! Vim pelo site da FAO Rastreamento e tenho interesse no plano para carros de R$ ${prices.carro} mensais. Gostaria de agendar minha instalação gratuita.`,
  },
  {
    id: "caminhao",
    name: "Telemetria avançada",
    category: "Para ir mais longe",
    price: prices.caminhao,
    image: "/images/caminhao.webp",
    imageAlt: "Caminhão moderno azul-marinho com iluminação dourada",
    benefits: [
      "Monitoramento veicular",
      "Telemetria avançada",
      "Consumo de combustível",
      "Monitoramento de velocidade",
      "Identificação de motorista",
      "Aplicativo do motorista",
      "Suporte especializado",
    ],
    cta: "Contratar telemetria",
    message: `Olá! Vim pelo site da FAO Rastreamento e tenho interesse no plano de telemetria avançada de R$ ${prices.caminhao} mensais. Gostaria de receber mais informações.`,
  },
] as const;

export const faqs = [
  {
    question: "Quanto custa o rastreamento veicular?",
    answer: `Os planos começam em R$ ${prices.moto} mensais para motos, R$ ${prices.carro} para carros e R$ ${prices.caminhao} para telemetria avançada.`,
  },
  {
    question: "A instalação é gratuita?",
    answer:
      "Sim. Os planos apresentados possuem instalação grátis. Entre em contato para agendar.",
  },
  {
    question: "Consigo acompanhar meu veículo pelo celular?",
    answer:
      "Sim. A FAO oferece acompanhamento veicular em tempo real pelo aplicativo.",
  },
  {
    question: "É possível bloquear meu veículo remotamente?",
    answer:
      "Os planos para carros e motos oferecem recursos de bloqueio e desbloqueio remoto, que devem ser utilizados conforme as orientações de segurança da empresa.",
  },
  {
    question: "A FAO atende empresas e frotas?",
    answer:
      "Entre em contato com nossa equipe para conhecer as soluções de telemetria e acompanhamento de veículos.",
  },
  {
    question: "Como faço para contratar?",
    answer:
      "Escolha o plano desejado e entre em contato pelo WhatsApp para receber as orientações de contratação e instalação.",
  },
  {
    question: "Quais cidades são atendidas?",
    answer:
      "Consulte nossa equipe pelo WhatsApp para verificar a disponibilidade de instalação na sua região.",
  },
];

export type Testimonial = {
  name: string;
  comment: string;
  stars: 1 | 2 | 3 | 4 | 5;
  photo?: string;
};
// Adicionar somente avaliações reais, com autorização de uso.
export const testimonials: Testimonial[] = [];
