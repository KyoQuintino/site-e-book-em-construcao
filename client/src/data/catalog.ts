export type Locale = "pt" | "en" | "es";

export type Product = {
  id: string;
  title: string;
  eyebrow: string;
  category: string;
  description: string;
  promise: string;
  price: string;
  compareAt: string;
  access: string;
  pages: string;
  bonus: string;
  audience: string;
  objections: string[];
  benefits: string[];
  featured?: boolean;
  coverTone: "coral" | "lavender" | "lime";
  checkout: { hotmart: string; kiwify: string };
  translations: Record<Locale, { title: string; description: string; category: string }>;
};

export const business = {
  name: "DigitalQuintino",
  supportEmail: "[seu-email@dominio.com]",
  instagram: "@[seu-instagram]",
  city: "[sua cidade, país]",
  promise: "Leituras práticas para transformar intenção em próximo passo.",
};

export const products: Product[] = [
  {
    id: "metodo-foco",
    title: "Método Foco Leve",
    eyebrow: "E-book em destaque",
    category: "Produtividade",
    description: "Um sistema enxuto para organizar prioridades, proteger sua energia e terminar a semana com avanço real.",
    promise: "Pare de colecionar listas. Comece a concluir o que importa.",
    price: "R$ 29,90",
    compareAt: "R$ 59,90",
    access: "Acesso imediato",
    pages: "74 páginas",
    bonus: "Planner semanal + mapa de prioridades",
    audience: "Para quem sente que trabalha muito, mas termina pouco.",
    objections: ["Não tenho tempo para mais um método.", "Já tentei vários planners.", "Minha rotina muda o tempo todo."],
    benefits: ["Escolha 3 prioridades sem culpa", "Crie uma semana visual em 15 minutos", "Use rituais simples para manter ritmo"],
    featured: true,
    coverTone: "coral",
    checkout: { hotmart: "https://pay.hotmart.com/SEU-LINK-FOCO", kiwify: "https://pay.kiwify.com.br/SEU-LINK-FOCO" },
    translations: {
      pt: { title: "Método Foco Leve", description: "Um sistema enxuto para terminar a semana com avanço real.", category: "Produtividade" },
      en: { title: "The Light Focus Method", description: "A simple system to finish the week with meaningful progress.", category: "Productivity" },
      es: { title: "Método Enfoque Ligero", description: "Un sistema sencillo para terminar la semana con progreso real.", category: "Productividad" },
    },
  },
  {
    id: "conteudo-que-conecta",
    title: "Conteúdo que Conecta",
    eyebrow: "Guia prático",
    category: "Marketing",
    description: "Um mapa de mensagens para criar conteúdo mais claro, humano e fácil de transformar em oportunidade.",
    promise: "Troque posts aleatórios por uma comunicação que conduz.",
    price: "R$ 39,90",
    compareAt: "R$ 79,90",
    access: "Acesso imediato",
    pages: "96 páginas",
    bonus: "Banco de 50 prompts editáveis",
    audience: "Para criadores, autônomos e pequenos negócios.",
    objections: ["Não sou bom em escrever.", "Meu nicho é muito específico.", "Não quero parecer vendedor demais."],
    benefits: ["Encontre um ângulo forte em minutos", "Escreva chamadas sem soar genérico", "Conecte conteúdo, oferta e confiança"],
    coverTone: "lavender",
    checkout: { hotmart: "https://pay.hotmart.com/SEU-LINK-CONTEUDO", kiwify: "https://pay.kiwify.com.br/SEU-LINK-CONTEUDO" },
    translations: {
      pt: { title: "Conteúdo que Conecta", description: "Um mapa de mensagens para criar conteúdo mais claro e humano.", category: "Marketing" },
      en: { title: "Content That Connects", description: "A messaging map for clearer, more human content.", category: "Marketing" },
      es: { title: "Contenido que Conecta", description: "Un mapa de mensajes para crear contenido más claro y humano.", category: "Marketing" },
    },
  },
  {
    id: "rotina-com-intencao",
    title: "Rotina com Intenção",
    eyebrow: "Leitura essencial",
    category: "Vida prática",
    description: "Pequenos ajustes para construir dias mais possíveis, consistentes e alinhados ao que você valoriza.",
    promise: "Menos cobrança. Mais presença no que já é importante.",
    price: "R$ 24,90",
    compareAt: "R$ 49,90",
    access: "Acesso imediato",
    pages: "61 páginas",
    bonus: "Áudio-guia de reflexão",
    audience: "Para quem quer consistência sem transformar a vida em planilha.",
    objections: ["Minha rotina é imprevisível.", "Tenho dificuldade em manter hábitos.", "Não quero seguir uma fórmula rígida."],
    benefits: ["Desenhe uma rotina que caiba na vida real", "Reduza decisões repetidas", "Crie lembretes que fazem sentido"],
    coverTone: "lime",
    checkout: { hotmart: "https://pay.hotmart.com/SEU-LINK-ROTINA", kiwify: "https://pay.kiwify.com.br/SEU-LINK-ROTINA" },
    translations: {
      pt: { title: "Rotina com Intenção", description: "Pequenos ajustes para construir dias mais possíveis.", category: "Vida prática" },
      en: { title: "Intentional Routine", description: "Small adjustments for more possible, consistent days.", category: "Life design" },
      es: { title: "Rutina con Intención", description: "Pequeños ajustes para construir días más posibles.", category: "Vida práctica" },
    },
  },
];

export const copy: Record<Locale, {
  nav: { home: string; shop: string; about: string; contact: string; account: string; library: string };
  heroKicker: string; heroTitle: string; heroBody: string; explore: string; howItWorks: string;
  featured: string; viewAll: string; why: string; whyBody: string; benefitOne: string; benefitTwo: string; benefitThree: string;
  offerLabel: string; buyNow: string; details: string; footerLine: string; searchPlaceholder: string;
}> = {
  pt: {
    nav: { home: "Início", shop: "Catálogo", about: "Sobre", contact: "Contato", account: "Minha conta", library: "Minha biblioteca" },
    heroKicker: "E-books para uma vida em movimento",
    heroTitle: "A leitura certa muda o próximo passo.",
    heroBody: "Ideias práticas, linguagem humana e ferramentas que cabem na sua rotina. Escolha um e-book e comece hoje.",
    explore: "Explorar catálogo", howItWorks: "Como funciona",
    featured: "Oferta em destaque", viewAll: "Ver todos os e-books",
    why: "Aprender pode ser mais leve.", whyBody: "Cada título nasce para tirar uma ideia do campo da intenção e levar você para uma próxima ação possível.",
    benefitOne: "Leitura direta", benefitTwo: "Aplicação imediata", benefitThree: "Acesso sem prazo",
    offerLabel: "Oferta especial", buyNow: "Comprar agora", details: "Ver detalhes", footerLine: "E-books para pensar melhor e fazer acontecer.", searchPlaceholder: "Buscar por tema, título...",
  },
  en: {
    nav: { home: "Home", shop: "Catalog", about: "About", contact: "Contact", account: "My account", library: "My library" },
    heroKicker: "E-books for life in motion", heroTitle: "The right read changes your next move.", heroBody: "Practical ideas, human language and tools that fit your real routine. Pick a title and start today.", explore: "Explore catalog", howItWorks: "How it works", featured: "Featured offer", viewAll: "See all e-books", why: "Learning can feel lighter.", whyBody: "Every title is made to move an idea from intention into one possible next action.", benefitOne: "Straightforward reading", benefitTwo: "Immediate application", benefitThree: "Access with no deadline", offerLabel: "Special offer", buyNow: "Buy now", details: "See details", footerLine: "E-books to think better and make things happen.", searchPlaceholder: "Search by topic, title...",
  },
  es: {
    nav: { home: "Inicio", shop: "Catálogo", about: "Sobre nosotros", contact: "Contacto", account: "Mi cuenta", library: "Mi biblioteca" },
    heroKicker: "E-books para una vida en movimiento", heroTitle: "La lectura correcta cambia tu próximo paso.", heroBody: "Ideas prácticas, lenguaje humano y herramientas que caben en tu rutina. Elige un e-book y empieza hoy.", explore: "Explorar catálogo", howItWorks: "Cómo funciona", featured: "Oferta destacada", viewAll: "Ver todos los e-books", why: "Aprender puede ser más ligero.", whyBody: "Cada título lleva una idea desde la intención hacia una próxima acción posible.", benefitOne: "Lectura directa", benefitTwo: "Aplicación inmediata", benefitThree: "Acceso sin plazo", offerLabel: "Oferta especial", buyNow: "Comprar ahora", details: "Ver detalles", footerLine: "E-books para pensar mejor y hacer que suceda.", searchPlaceholder: "Buscar por tema, título...",
  },
};
