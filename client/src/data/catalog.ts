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
  image?: string;
  heroImage?: string;
  gallery?: string[];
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

const productCatalog: Product[] = [
  {
    id: "ensinando-crianca-orar",
    title: "Ensinando a Criança a Orar",
    eyebrow: "E-book selecionado",
    category: "Família e fé",
    description: "Um guia prático e amoroso para ajudar pais a tornar a oração simples, natural e cheia de significado.",
    promise: "Plante uma semente de fé na infância.",
    price: "R$ 29,90",
    compareAt: "",
    access: "Acesso imediato",
    pages: "Guia completo",
    bonus: "Atividades e orações para o dia a dia",
    audience: "Para pais e responsáveis de crianças de 3 a 10 anos.",
    objections: ["Não sei por onde começar.", "Quero falar sobre Deus sem palavras difíceis.", "Minha rotina é corrida e imprevisível."],
    benefits: ["Passo a passo simples para ensinar a orar", "Atividades que aproximam pais e filhos", "Orações adaptadas para cada fase da infância"],
    featured: true,
    coverTone: "coral",
    image: "/assets/catalog/image-4.webp",
    heroImage: "/assets/catalog/image-1.webp",
    gallery: [
      "/assets/catalog/image-2.webp",
      "/assets/catalog/image-3.webp",
      "/assets/catalog/image-5.webp",
    ],
    checkout: { hotmart: "https://go.hotmart.com/P107153571O", kiwify: "https://pay.kiwify.com.br/SEU-LINK-ENSINANDO-A-ORAR" },
    translations: {
      pt: { title: "Ensinando a Criança a Orar", description: "Um guia prático e amoroso para ensinar seu filho a orar.", category: "Família e fé" },
      en: { title: "Teaching Your Child to Pray", description: "A practical and loving guide to help your child learn to pray.", category: "Family and faith" },
      es: { title: "Enseñando a los Niños a Orar", description: "Una guía práctica y amorosa para enseñar a tu hijo a orar.", category: "Familia y fe" },
    },
  },
  {
    id: "conteudo-que-conecta",
    title: "Conteúdo que Conecta",
    eyebrow: "Guia prático",
    category: "Marketing",
    description: "Um mapa de mensagens para criar conteúdo mais claro, humano e fácil de transformar em oportunidade.",
    promise: "Troque posts aleatórios por uma comunicação que conduz.",
    price: "R$ 29,90",
    compareAt: "",
    access: "Acesso imediato",
    pages: "96 páginas",
    bonus: "Banco de 50 prompts editáveis",
    audience: "Para criadores, autônomos e pequenos negócios.",
    objections: ["Não sou bom em escrever.", "Meu nicho é muito específico.", "Não quero parecer vendedor demais."],
    benefits: ["Encontre um ângulo forte em minutos", "Escreva chamadas sem soar genérico", "Conecte conteúdo, oferta e confiança"],
    coverTone: "lavender",
    image: "/assets/catalog/image-2.webp",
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
    price: "R$ 29,90",
    compareAt: "",
    access: "Acesso imediato",
    pages: "61 páginas",
    bonus: "Áudio-guia de reflexão",
    audience: "Para quem quer consistência sem transformar a vida em planilha.",
    objections: ["Minha rotina é imprevisível.", "Tenho dificuldade em manter hábitos.", "Não quero seguir uma fórmula rígida."],
    benefits: ["Desenhe uma rotina que caiba na vida real", "Reduza decisões repetidas", "Crie lembretes que fazem sentido"],
    coverTone: "lime",
    image: "/assets/catalog/image-3.webp",
    checkout: { hotmart: "https://pay.hotmart.com/SEU-LINK-ROTINA", kiwify: "https://pay.kiwify.com.br/SEU-LINK-ROTINA" },
    translations: {
      pt: { title: "Rotina com Intenção", description: "Pequenos ajustes para construir dias mais possíveis.", category: "Vida prática" },
      en: { title: "Intentional Routine", description: "Small adjustments for more possible, consistent days.", category: "Life design" },
      es: { title: "Rutina con Intención", description: "Pequeños ajustes para construir días más posibles.", category: "Vida práctica" },
    },
  },
  {
    id: "capa-10-sucos", title: "10 Sucos", eyebrow: "Novo no catálogo", category: "Biblioteca digital",
    description: "E-book digital: 10 Sucos. Consulte os detalhes do conteúdo e as informações de compra.", promise: "Uma nova leitura para sua biblioteca.", price: "R$ 29,90", compareAt: "", access: "Compra em breve", pages: "Formato digital", bonus: "A definir", audience: "Consulte a apresentação deste título.", objections: [], benefits: ["Consulte os detalhes do e-book", "Preço e checkout serão informados em breve"], coverTone: "coral", image: "https://raw.githubusercontent.com/KyoQuintino/Capas-de-E-book/main/10%20Sucos.jpg", checkout: { hotmart: "https://go.hotmart.com/F107560667W", kiwify: "" },
    translations: {
      pt: { title: "10 Sucos", description: "E-book digital: 10 Sucos. Consulte os detalhes do conteúdo e as informações de compra.", category: "Biblioteca digital" },
      en: { title: "10 Sucos", description: "Digital e-book: 10 Sucos. See the title details and purchase information.", category: "Digital library" },
      es: { title: "10 Sucos", description: "E-book digital: 10 Sucos. Consulta los detalles del título y la información de compra.", category: "Biblioteca digital" },
    },
  },
  {
    id: "capa-100-sucos-medicinais", title: "100 Sucos", eyebrow: "Novo no catálogo", category: "Biblioteca digital",
    description: "E-book digital: 100 Sucos. Consulte os detalhes do conteúdo e as informações de compra.", promise: "Uma nova leitura para sua biblioteca.", price: "R$ 29,90", compareAt: "", access: "Compra em breve", pages: "Formato digital", bonus: "A definir", audience: "Consulte a apresentação deste título.", objections: [], benefits: ["Consulte os detalhes do e-book", "Preço e checkout serão informados em breve"], coverTone: "lavender", image: "https://raw.githubusercontent.com/KyoQuintino/Capas-de-E-book/main/100-sucos-medicinas.jpg", checkout: { hotmart: "https://go.hotmart.com/F108486675S", kiwify: "" },
    translations: {
      pt: { title: "100 Sucos", description: "E-book digital: 100 Sucos. Consulte os detalhes do conteúdo e as informações de compra.", category: "Biblioteca digital" },
      en: { title: "100 Sucos", description: "Digital e-book: 100 Sucos Medicinais. See the title details and purchase information.", category: "Digital library" },
      es: { title: "100 Sucos", description: "E-book digital: 100 Sucos Medicinais. Consulta los detalles del título y la información de compra.", category: "Biblioteca digital" },
    },
  },
  {
    id: "capa-101-sucos-detox", title: "101 Sucos Detox", eyebrow: "Novo no catálogo", category: "Biblioteca digital",
    description: "E-book digital: 101 Sucos Detox. Consulte os detalhes do conteúdo e as informações de compra.", promise: "Uma nova leitura para sua biblioteca.", price: "R$ 29,90", compareAt: "", access: "Compra em breve", pages: "Formato digital", bonus: "A definir", audience: "Consulte a apresentação deste título.", objections: [], benefits: ["Consulte os detalhes do e-book", "Preço e checkout serão informados em breve"], coverTone: "lime", image: "https://raw.githubusercontent.com/KyoQuintino/Capas-de-E-book/main/101-sucos-detox-cover.jpg", checkout: { hotmart: "", kiwify: "" },
    translations: {
      pt: { title: "101 Sucos Detox", description: "E-book digital: 101 Sucos Detox. Consulte os detalhes do conteúdo e as informações de compra.", category: "Biblioteca digital" },
      en: { title: "101 Sucos Detox", description: "Digital e-book: 101 Sucos Detox. See the title details and purchase information.", category: "Digital library" },
      es: { title: "101 Sucos Detox", description: "E-book digital: 101 Sucos Detox. Consulta los detalles del título y la información de compra.", category: "Biblioteca digital" },
    },
  },
  {
    id: "capa-21-dias", title: "21 Dias", eyebrow: "Novo no catálogo", category: "Biblioteca digital",
    description: "E-book digital: 21 Dias. Consulte os detalhes do conteúdo e as informações de compra.", promise: "Uma nova leitura para sua biblioteca.", price: "R$ 29,90", compareAt: "", access: "Compra em breve", pages: "Formato digital", bonus: "A definir", audience: "Consulte a apresentação deste título.", objections: [], benefits: ["Consulte os detalhes do e-book", "Preço e checkout serão informados em breve"], coverTone: "coral", image: "https://raw.githubusercontent.com/KyoQuintino/Capas-de-E-book/main/21-dias.jpg", checkout: { hotmart: "", kiwify: "" },
    translations: {
      pt: { title: "21 Dias", description: "E-book digital: 21 Dias. Consulte os detalhes do conteúdo e as informações de compra.", category: "Biblioteca digital" },
      en: { title: "21 Dias", description: "Digital e-book: 21 Dias. See the title details and purchase information.", category: "Digital library" },
      es: { title: "21 Dias", description: "E-book digital: 21 Dias. Consulta los detalles del título y la información de compra.", category: "Biblioteca digital" },
    },
  },
  {
    id: "capa-40-dias", title: "40 Dias com Deus", eyebrow: "Novo no catálogo", category: "Biblioteca digital",
    description: "E-book digital: 40 Dias com Deus. Consulte os detalhes do conteúdo e as informações de compra.", promise: "Uma nova leitura para sua biblioteca.", price: "R$ 29,90", compareAt: "", access: "Acesso imediato", pages: "Formato digital", bonus: "A definir", audience: "Consulte a apresentação deste título.", objections: [], benefits: ["Confira a apresentação do e-book", "Acesse o conteúdo pelo checkout Hotmart"], coverTone: "lavender", image: "https://raw.githubusercontent.com/KyoQuintino/Capas-de-E-book/main/40-dias.jpg", checkout: { hotmart: "https://go.hotmart.com/T107963872D", kiwify: "" },
    translations: {
      pt: { title: "40 Dias com Deus", description: "E-book digital: 40 Dias com Deus. Consulte os detalhes do conteúdo e as informações de compra.", category: "Biblioteca digital" },
      en: { title: "40 Dias com Deus", description: "Digital e-book: 40 Dias. See the title details and purchase information.", category: "Digital library" },
      es: { title: "40 Dias com Deus", description: "E-book digital: 40 Dias com Deus. Consulta los detalles del título y la información de compra.", category: "Biblioteca digital" },
    },
  },
  {
    id: "capa-a-biblia-que-voce-nao-leu", title: "A Bíblia que Você Não Leu", eyebrow: "Novo no catálogo", category: "Biblioteca digital",
    description: "E-book digital: A Bíblia que Você Não Leu. Consulte os detalhes do conteúdo e as informações de compra.", promise: "Uma nova leitura para sua biblioteca.", price: "R$ 29,90", compareAt: "", access: "Compra em breve", pages: "Formato digital", bonus: "A definir", audience: "Consulte a apresentação deste título.", objections: [], benefits: ["Consulte os detalhes do e-book", "Preço e checkout serão informados em breve"], coverTone: "lime", image: "https://raw.githubusercontent.com/KyoQuintino/Capas-de-E-book/main/A-Biblia-que-voce-nao-leu.jpg", checkout: { hotmart: "https://go.hotmart.com/U107490929E", kiwify: "" },
    translations: {
      pt: { title: "A Bíblia que Você Não Leu", description: "E-book digital: A Bíblia que Você Não Leu. Consulte os detalhes do conteúdo e as informações de compra.", category: "Biblioteca digital" },
      en: { title: "A Bíblia que Você Não Leu", description: "Digital e-book: A Bíblia que Você Não Leu. See the title details and purchase information.", category: "Digital library" },
      es: { title: "A Bíblia que Você Não Leu", description: "E-book digital: A Bíblia que Você Não Leu. Consulta los detalles del título y la información de compra.", category: "Biblioteca digital" },
    },
  },
  {
    id: "capa-a-sutil-arte-de-ligar", title: "A Sutil Arte de Ligar", eyebrow: "Novo no catálogo", category: "Biblioteca digital",
    description: "E-book digital: A Sutil Arte de Ligar. Consulte os detalhes do conteúdo e as informações de compra.", promise: "Uma nova leitura para sua biblioteca.", price: "R$ 29,90", compareAt: "", access: "Compra em breve", pages: "Formato digital", bonus: "A definir", audience: "Consulte a apresentação deste título.", objections: [], benefits: ["Consulte os detalhes do e-book", "Preço e checkout serão informados em breve"], coverTone: "coral", image: "https://raw.githubusercontent.com/KyoQuintino/Capas-de-E-book/main/A-Sutil-Arte-de-Ligar.jpg", checkout: { hotmart: "", kiwify: "" },
    translations: {
      pt: { title: "A Sutil Arte de Ligar", description: "E-book digital: A Sutil Arte de Ligar. Consulte os detalhes do conteúdo e as informações de compra.", category: "Biblioteca digital" },
      en: { title: "A Sutil Arte de Ligar", description: "Digital e-book: A Sutil Arte de Ligar. See the title details and purchase information.", category: "Digital library" },
      es: { title: "A Sutil Arte de Ligar", description: "E-book digital: A Sutil Arte de Ligar. Consulta los detalles del título y la información de compra.", category: "Biblioteca digital" },
    },
  },
  {
    id: "capa-a-arte-da-guerra-nicolau", title: "A Arte da Guerra - Nicolas", eyebrow: "Novo no catálogo", category: "Biblioteca digital",
    description: "E-book digital: A Arte da Guerra - Nicolas. Consulte os detalhes do conteúdo e as informações de compra.", promise: "Uma nova leitura para sua biblioteca.", price: "R$ 29,90", compareAt: "", access: "Acesso imediato", pages: "Formato digital", bonus: "A definir", audience: "Consulte a apresentação deste título.", objections: [], benefits: ["Confira a apresentação do e-book", "Acesse o conteúdo pelo checkout Hotmart"], coverTone: "lavender", image: "https://raw.githubusercontent.com/KyoQuintino/Capas-de-E-book/main/A-arte-da-guerra-Nicolau.jpg", checkout: { hotmart: "https://go.hotmart.com/L108440812A", kiwify: "" },
    translations: {
      pt: { title: "A Arte da Guerra - Nicolas", description: "E-book digital: A Arte da Guerra - Nicolas. Consulte os detalhes do conteúdo e as informações de compra.", category: "Biblioteca digital" },
      en: { title: "A Arte da Guerra - Nicolas", description: "Digital e-book: A Arte da Guerra - Nicolas. See the title details and purchase information.", category: "Digital library" },
      es: { title: "A Arte da Guerra - Nicolas", description: "E-book digital: A Arte da Guerra - Nicolas. Consulta los detalles del título y la información de compra.", category: "Biblioteca digital" },
    },
  },
  {
    id: "capa-a-arte-da-guerra-sun-tzu", title: "A Arte da Guerra", eyebrow: "Novo no catálogo", category: "Biblioteca digital",
    description: "E-book digital: A Arte da Guerra. Consulte os detalhes do conteúdo e as informações de compra.", promise: "Uma nova leitura para sua biblioteca.", price: "R$ 29,90", compareAt: "", access: "Acesso imediato", pages: "Formato digital", bonus: "A definir", audience: "Consulte a apresentação deste título.", objections: [], benefits: ["Confira a apresentação do e-book", "Acesse o conteúdo pelo checkout Hotmart"], coverTone: "lime", image: "https://raw.githubusercontent.com/KyoQuintino/Capas-de-E-book/main/A-arte-da-guerra-sun-tzu.jpg", checkout: { hotmart: "https://go.hotmart.com/G108487499O", kiwify: "" },
    translations: {
      pt: { title: "A Arte da Guerra", description: "E-book digital: A Arte da Guerra. Consulte os detalhes do conteúdo e as informações de compra.", category: "Biblioteca digital" },
      en: { title: "A Arte da Guerra", description: "Digital e-book: A Arte da Guerra. See the title details and purchase information.", category: "Digital library" },
      es: { title: "A Arte da Guerra", description: "E-book digital: A Arte da Guerra. Consulta los detalles del título y la información de compra.", category: "Biblioteca digital" },
    },
  },
  {
    id: "capa-a-triade-do-tempo", title: "A Tríade do Tempo", eyebrow: "Novo no catálogo", category: "Biblioteca digital",
    description: "E-book digital: A Tríade do Tempo. Consulte os detalhes do conteúdo e as informações de compra.", promise: "Uma nova leitura para sua biblioteca.", price: "R$ 29,90", compareAt: "", access: "Compra em breve", pages: "Formato digital", bonus: "A definir", audience: "Consulte a apresentação deste título.", objections: [], benefits: ["Consulte os detalhes do e-book", "Preço e checkout serão informados em breve"], coverTone: "coral", image: "https://raw.githubusercontent.com/KyoQuintino/Capas-de-E-book/main/A-tr%C3%ADade-do-tempo.jpg", checkout: { hotmart: "", kiwify: "" },
    translations: {
      pt: { title: "A Tríade do Tempo", description: "E-book digital: A Tríade do Tempo. Consulte os detalhes do conteúdo e as informações de compra.", category: "Biblioteca digital" },
      en: { title: "A Tríade do Tempo", description: "Digital e-book: A Tríade do Tempo. See the title details and purchase information.", category: "Digital library" },
      es: { title: "A Tríade do Tempo", description: "E-book digital: A Tríade do Tempo. Consulta los detalles del título y la información de compra.", category: "Biblioteca digital" },
    },
  },
  {
    id: "capa-armadura-de-deus", title: "Armadura de Deus", eyebrow: "Novo no catálogo", category: "Biblioteca digital",
    description: "E-book digital: Armadura de Deus. Consulte os detalhes do conteúdo e as informações de compra.", promise: "Uma nova leitura para sua biblioteca.", price: "R$ 29,90", compareAt: "", access: "Compra em breve", pages: "Formato digital", bonus: "A definir", audience: "Consulte a apresentação deste título.", objections: [], benefits: ["Consulte os detalhes do e-book", "Preço e checkout serão informados em breve"], coverTone: "lavender", image: "https://raw.githubusercontent.com/KyoQuintino/Capas-de-E-book/main/Armadura-de-deus.jpg", checkout: { hotmart: "https://go.hotmart.com/H107959010L", kiwify: "" },
    translations: {
      pt: { title: "Armadura de Deus", description: "E-book digital: Armadura de Deus. Consulte os detalhes do conteúdo e as informações de compra.", category: "Biblioteca digital" },
      en: { title: "Armadura de Deus", description: "Digital e-book: Armadura de Deus. See the title details and purchase information.", category: "Digital library" },
      es: { title: "Armadura de Deus", description: "E-book digital: Armadura de Deus. Consulta los detalles del título y la información de compra.", category: "Biblioteca digital" },
    },
  },
  {
    id: "capa-as-7-leis-espirituais", title: "As 7 Leis Espirituais", eyebrow: "Novo no catálogo", category: "Biblioteca digital",
    description: "E-book digital: As 7 Leis Espirituais. Consulte os detalhes do conteúdo e as informações de compra.", promise: "Uma nova leitura para sua biblioteca.", price: "R$ 29,90", compareAt: "", access: "Compra em breve", pages: "Formato digital", bonus: "A definir", audience: "Consulte a apresentação deste título.", objections: [], benefits: ["Consulte os detalhes do e-book", "Preço e checkout serão informados em breve"], coverTone: "lime", image: "https://raw.githubusercontent.com/KyoQuintino/Capas-de-E-book/main/As-7-Leis-Espirituais.jpg", checkout: { hotmart: "", kiwify: "" },
    translations: {
      pt: { title: "As 7 Leis Espirituais", description: "E-book digital: As 7 Leis Espirituais. Consulte os detalhes do conteúdo e as informações de compra.", category: "Biblioteca digital" },
      en: { title: "As 7 Leis Espirituais", description: "Digital e-book: As 7 Leis Espirituais. See the title details and purchase information.", category: "Digital library" },
      es: { title: "As 7 Leis Espirituais", description: "E-book digital: As 7 Leis Espirituais. Consulta los detalles del título y la información de compra.", category: "Biblioteca digital" },
    },
  },
  {
    id: "capa-foco", title: "Foco", eyebrow: "Novo no catálogo", category: "Biblioteca digital",
    description: "E-book digital: Foco. Consulte os detalhes do conteúdo e as informações de compra.", promise: "Uma nova leitura para sua biblioteca.", price: "R$ 29,90", compareAt: "", access: "Compra em breve", pages: "Formato digital", bonus: "A definir", audience: "Consulte a apresentação deste título.", objections: [], benefits: ["Consulte os detalhes do e-book", "Preço e checkout serão informados em breve"], coverTone: "coral", image: "https://raw.githubusercontent.com/KyoQuintino/Capas-de-E-book/main/Foco.jpg", checkout: { hotmart: "", kiwify: "" },
    translations: {
      pt: { title: "Foco", description: "E-book digital: Foco. Consulte os detalhes do conteúdo e as informações de compra.", category: "Biblioteca digital" },
      en: { title: "Foco", description: "Digital e-book: Foco. See the title details and purchase information.", category: "Digital library" },
      es: { title: "Foco", description: "E-book digital: Foco. Consulta los detalles del título y la información de compra.", category: "Biblioteca digital" },
    },
  },
  {
    id: "capa-lei-da-atracao", title: "Lei da Atração", eyebrow: "Novo no catálogo", category: "Biblioteca digital",
    description: "E-book digital: Lei da Atração. Consulte os detalhes do conteúdo e as informações de compra.", promise: "Uma nova leitura para sua biblioteca.", price: "R$ 29,90", compareAt: "", access: "Compra em breve", pages: "Formato digital", bonus: "A definir", audience: "Consulte a apresentação deste título.", objections: [], benefits: ["Consulte os detalhes do e-book", "Preço e checkout serão informados em breve"], coverTone: "lavender", image: "https://raw.githubusercontent.com/KyoQuintino/Capas-de-E-book/main/Lei-da-atra%C3%A7%C3%A3o.jpg", checkout: { hotmart: "", kiwify: "" },
    translations: {
      pt: { title: "Lei da Atração", description: "E-book digital: Lei da Atração. Consulte os detalhes do conteúdo e as informações de compra.", category: "Biblioteca digital" },
      en: { title: "Lei da Atração", description: "Digital e-book: Lei da Atração. See the title details and purchase information.", category: "Digital library" },
      es: { title: "Lei da Atração", description: "E-book digital: Lei da Atração. Consulta los detalles del título y la información de compra.", category: "Biblioteca digital" },
    },
  },
  {
    id: "capa-mindset", title: "Mindset", eyebrow: "Novo no catálogo", category: "Biblioteca digital",
    description: "E-book digital: Mindset. Consulte os detalhes do conteúdo e as informações de compra.", promise: "Uma nova leitura para sua biblioteca.", price: "R$ 29,90", compareAt: "", access: "Compra em breve", pages: "Formato digital", bonus: "A definir", audience: "Consulte a apresentação deste título.", objections: [], benefits: ["Consulte os detalhes do e-book", "Preço e checkout serão informados em breve"], coverTone: "lime", image: "https://raw.githubusercontent.com/KyoQuintino/Capas-de-E-book/main/Mindset.jpg", checkout: { hotmart: "", kiwify: "" },
    translations: {
      pt: { title: "Mindset", description: "E-book digital: Mindset. Consulte os detalhes do conteúdo e as informações de compra.", category: "Biblioteca digital" },
      en: { title: "Mindset", description: "Digital e-book: Mindset. See the title details and purchase information.", category: "Digital library" },
      es: { title: "Mindset", description: "E-book digital: Mindset. Consulta los detalles del título y la información de compra.", category: "Biblioteca digital" },
    },
  },
  {
    id: "capa-nunca-pare-de-aprender", title: "Nunca Pare de Aprender", eyebrow: "Novo no catálogo", category: "Biblioteca digital",
    description: "E-book digital: Nunca Pare de Aprender. Consulte os detalhes do conteúdo e as informações de compra.", promise: "Uma nova leitura para sua biblioteca.", price: "R$ 29,90", compareAt: "", access: "Compra em breve", pages: "Formato digital", bonus: "A definir", audience: "Consulte a apresentação deste título.", objections: [], benefits: ["Consulte os detalhes do e-book", "Preço e checkout serão informados em breve"], coverTone: "coral", image: "https://raw.githubusercontent.com/KyoQuintino/Capas-de-E-book/main/Nunca-pare-de-aprender.jpg", checkout: { hotmart: "", kiwify: "" },
    translations: {
      pt: { title: "Nunca Pare de Aprender", description: "E-book digital: Nunca Pare de Aprender. Consulte os detalhes do conteúdo e as informações de compra.", category: "Biblioteca digital" },
      en: { title: "Nunca Pare de Aprender", description: "Digital e-book: Nunca Pare de Aprender. See the title details and purchase information.", category: "Digital library" },
      es: { title: "Nunca Pare de Aprender", description: "E-book digital: Nunca Pare de Aprender. Consulta los detalles del título y la información de compra.", category: "Biblioteca digital" },
    },
  },
  {
    id: "capa-o-codigo-secreto", title: "O Código Secreto", eyebrow: "Novo no catálogo", category: "Biblioteca digital",
    description: "E-book digital: O Código Secreto. Consulte os detalhes do conteúdo e as informações de compra.", promise: "Uma nova leitura para sua biblioteca.", price: "R$ 29,90", compareAt: "", access: "Compra em breve", pages: "Formato digital", bonus: "A definir", audience: "Consulte a apresentação deste título.", objections: [], benefits: ["Consulte os detalhes do e-book", "Preço e checkout serão informados em breve"], coverTone: "lavender", image: "https://raw.githubusercontent.com/KyoQuintino/Capas-de-E-book/main/O-c%C3%B3digo-secreto.jpg", checkout: { hotmart: "", kiwify: "" },
    translations: {
      pt: { title: "O Código Secreto", description: "E-book digital: O Código Secreto. Consulte os detalhes do conteúdo e as informações de compra.", category: "Biblioteca digital" },
      en: { title: "O Código Secreto", description: "Digital e-book: O Código Secreto. See the title details and purchase information.", category: "Digital library" },
      es: { title: "O Código Secreto", description: "E-book digital: O Código Secreto. Consulta los detalles del título y la información de compra.", category: "Biblioteca digital" },
    },
  },
  {
    id: "capa-os-pre-socrates", title: "Os Pré-Sócrates", eyebrow: "Novo no catálogo", category: "Biblioteca digital",
    description: "E-book digital: Os Pré-Sócrates. Consulte os detalhes do conteúdo e as informações de compra.", promise: "Uma nova leitura para sua biblioteca.", price: "R$ 29,90", compareAt: "", access: "Compra em breve", pages: "Formato digital", bonus: "A definir", audience: "Consulte a apresentação deste título.", objections: [], benefits: ["Consulte os detalhes do e-book", "Preço e checkout serão informados em breve"], coverTone: "lime", image: "https://raw.githubusercontent.com/KyoQuintino/Capas-de-E-book/main/Os-Pr%C3%A9-S%C3%B3crates.jpg", checkout: { hotmart: "", kiwify: "" },
    translations: {
      pt: { title: "Os Pré-Sócrates", description: "E-book digital: Os Pré-Sócrates. Consulte os detalhes do conteúdo e as informações de compra.", category: "Biblioteca digital" },
      en: { title: "Os Pré-Sócrates", description: "Digital e-book: Os Pré-Sócrates. See the title details and purchase information.", category: "Digital library" },
      es: { title: "Os Pré-Sócrates", description: "E-book digital: Os Pré-Sócrates. Consulta los detalles del título y la información de compra.", category: "Biblioteca digital" },
    },
  },
  {
    id: "capa-voce-pode-curar-sua-vida", title: "Você Pode Curar Sua Vida", eyebrow: "Novo no catálogo", category: "Biblioteca digital",
    description: "E-book digital: Você Pode Curar Sua Vida. Consulte os detalhes do conteúdo e as informações de compra.", promise: "Uma nova leitura para sua biblioteca.", price: "R$ 29,90", compareAt: "", access: "Compra em breve", pages: "Formato digital", bonus: "A definir", audience: "Consulte a apresentação deste título.", objections: [], benefits: ["Consulte os detalhes do e-book", "Preço e checkout serão informados em breve"], coverTone: "coral", image: "https://raw.githubusercontent.com/KyoQuintino/Capas-de-E-book/main/Voc%C3%AA-pode-curar-sua-vida.jpg", checkout: { hotmart: "", kiwify: "" },
    translations: {
      pt: { title: "Você Pode Curar Sua Vida", description: "E-book digital: Você Pode Curar Sua Vida. Consulte os detalhes do conteúdo e as informações de compra.", category: "Biblioteca digital" },
      en: { title: "Você Pode Curar Sua Vida", description: "Digital e-book: Você Pode Curar Sua Vida. See the title details and purchase information.", category: "Digital library" },
      es: { title: "Você Pode Curar Sua Vida", description: "E-book digital: Você Pode Curar Sua Vida. Consulta los detalles del título y la información de compra.", category: "Biblioteca digital" },
    },
  },
  {
    id: "capa-antimedo", title: "Antimedo", eyebrow: "Novo no catálogo", category: "Biblioteca digital",
    description: "E-book digital: Antimedo. Consulte os detalhes do conteúdo e as informações de compra.", promise: "Uma nova leitura para sua biblioteca.", price: "R$ 29,90", compareAt: "", access: "Compra em breve", pages: "Formato digital", bonus: "A definir", audience: "Consulte a apresentação deste título.", objections: [], benefits: ["Consulte os detalhes do e-book", "Preço e checkout serão informados em breve"], coverTone: "lavender", image: "https://raw.githubusercontent.com/KyoQuintino/Capas-de-E-book/main/antimedo.jpg", checkout: { hotmart: "https://go.hotmart.com/B107533955S", kiwify: "" },
    translations: {
      pt: { title: "Antimedo", description: "E-book digital: Antimedo. Consulte os detalhes do conteúdo e as informações de compra.", category: "Biblioteca digital" },
      en: { title: "Antimedo", description: "Digital e-book: Antimedo. See the title details and purchase information.", category: "Digital library" },
      es: { title: "Antimedo", description: "E-book digital: Antimedo. Consulta los detalles del título y la información de compra.", category: "Biblioteca digital" },
    },
  },
  {
    id: "capa-como-fazer-amigos-e-influenciar-pessoas", title: "Como Fazer Amigos e Influenciar Pessoas", eyebrow: "Novo no catálogo", category: "Biblioteca digital",
    description: "E-book digital: Como Fazer Amigos e Influenciar Pessoas. Consulte os detalhes do conteúdo e as informações de compra.", promise: "Uma nova leitura para sua biblioteca.", price: "R$ 29,90", compareAt: "", access: "Compra em breve", pages: "Formato digital", bonus: "A definir", audience: "Consulte a apresentação deste título.", objections: [], benefits: ["Consulte os detalhes do e-book", "Preço e checkout serão informados em breve"], coverTone: "lime", image: "https://raw.githubusercontent.com/KyoQuintino/Capas-de-E-book/main/como-fazer-amigos-e-influenciar.jpg", checkout: { hotmart: "", kiwify: "" },
    translations: {
      pt: { title: "Como Fazer Amigos e Influenciar Pessoas", description: "E-book digital: Como Fazer Amigos e Influenciar Pessoas. Consulte os detalhes do conteúdo e as informações de compra.", category: "Biblioteca digital" },
      en: { title: "Como Fazer Amigos e Influenciar Pessoas", description: "Digital e-book: Como Fazer Amigos e Influenciar Pessoas. See the title details and purchase information.", category: "Digital library" },
      es: { title: "Como Fazer Amigos e Influenciar Pessoas", description: "E-book digital: Como Fazer Amigos e Influenciar Pessoas. Consulta los detalles del título y la información de compra.", category: "Biblioteca digital" },
    },
  },
  {
    id: "capa-forcas-para-recomecar", title: "Força para Recomeçar", eyebrow: "Novo no catálogo", category: "Biblioteca digital",
    description: "E-book digital: Força para Recomeçar. Consulte os detalhes do conteúdo e as informações de compra.", promise: "Uma nova leitura para sua biblioteca.", price: "R$ 29,90", compareAt: "", access: "Compra em breve", pages: "Formato digital", bonus: "A definir", audience: "Consulte a apresentação deste título.", objections: [], benefits: ["Consulte os detalhes do e-book", "Preço e checkout serão informados em breve"], coverTone: "coral", image: "https://raw.githubusercontent.com/KyoQuintino/Capas-de-E-book/main/forcas-para-recomecar.jpg", checkout: { hotmart: "", kiwify: "" },
    translations: {
      pt: { title: "Força para Recomeçar", description: "E-book digital: Força para Recomeçar. Consulte os detalhes do conteúdo e as informações de compra.", category: "Biblioteca digital" },
      en: { title: "Força para Recomeçar", description: "Digital e-book: Força para Recomeçar. See the title details and purchase information.", category: "Digital library" },
      es: { title: "Força para Recomeçar", description: "E-book digital: Força para Recomeçar. Consulta los detalles del título y la información de compra.", category: "Biblioteca digital" },
    },
  },
  {
    id: "capa-lideranca-com-proposito", title: "Liderança com Propósito", eyebrow: "Novo no catálogo", category: "Biblioteca digital",
    description: "E-book digital: Liderança com Propósito. Consulte os detalhes do conteúdo e as informações de compra.", promise: "Uma nova leitura para sua biblioteca.", price: "R$ 29,90", compareAt: "", access: "Compra em breve", pages: "Formato digital", bonus: "A definir", audience: "Consulte a apresentação deste título.", objections: [], benefits: ["Consulte os detalhes do e-book", "Preço e checkout serão informados em breve"], coverTone: "lavender", image: "https://raw.githubusercontent.com/KyoQuintino/Capas-de-E-book/main/lideran%C3%A7a-com-prop%C3%B3sito.jpg", checkout: { hotmart: "", kiwify: "" },
    translations: {
      pt: { title: "Liderança com Propósito", description: "E-book digital: Liderança com Propósito. Consulte os detalhes do conteúdo e as informações de compra.", category: "Biblioteca digital" },
      en: { title: "Liderança com Propósito", description: "Digital e-book: Liderança com Propósito. See the title details and purchase information.", category: "Digital library" },
      es: { title: "Liderança com Propósito", description: "E-book digital: Liderança com Propósito. Consulta los detalles del título y la información de compra.", category: "Biblioteca digital" },
    },
  },
  {
    id: "capa-limite-zero", title: "Limite Zero", eyebrow: "Novo no catálogo", category: "Biblioteca digital",
    description: "E-book digital: Limite Zero. Consulte os detalhes do conteúdo e as informações de compra.", promise: "Uma nova leitura para sua biblioteca.", price: "R$ 29,90", compareAt: "", access: "Compra em breve", pages: "Formato digital", bonus: "A definir", audience: "Consulte a apresentação deste título.", objections: [], benefits: ["Consulte os detalhes do e-book", "Preço e checkout serão informados em breve"], coverTone: "lime", image: "https://raw.githubusercontent.com/KyoQuintino/Capas-de-E-book/main/limite-zero.jpg", checkout: { hotmart: "", kiwify: "" },
    translations: {
      pt: { title: "Limite Zero", description: "E-book digital: Limite Zero. Consulte os detalhes do conteúdo e as informações de compra.", category: "Biblioteca digital" },
      en: { title: "Limite Zero", description: "Digital e-book: Limite Zero. See the title details and purchase information.", category: "Digital library" },
      es: { title: "Limite Zero", description: "E-book digital: Limite Zero. Consulta los detalles del título y la información de compra.", category: "Biblioteca digital" },
    },
  },
  {
    id: "capa-a-paz-do-diabo",
    title: "A Paz do Diabo",
    eyebrow: "Novo no catálogo",
    category: "Biblioteca digital",
    description: "E-book digital: A Paz do Diabo. Consulte a apresentação do título e as informações de compra.",
    promise: "Uma nova leitura para sua biblioteca.",
    price: "R$ 29,90",
    compareAt: "",
    access: "Acesso pelo checkout Hotmart",
    pages: "Formato digital",
    bonus: "A definir",
    audience: "Para leitores interessados no tema apresentado neste e-book.",
    objections: [],
    benefits: ["Conheça a proposta do e-book", "Acesse a compra pela Hotmart"],
    coverTone: "lavender",
    checkout: { hotmart: "https://go.hotmart.com/R106774018S", kiwify: "" },
    translations: {
      pt: { title: "A Paz do Diabo", description: "E-book digital: A Paz do Diabo. Consulte a apresentação do título e as informações de compra.", category: "Biblioteca digital" },
      en: { title: "A Paz do Diabo", description: "Digital e-book: A Paz do Diabo. See the title presentation and purchase information.", category: "Digital library" },
      es: { title: "A Paz do Diabo", description: "E-book digital: A Paz do Diabo. Consulta la presentación del título y la información de compra.", category: "Biblioteca digital" },
    },
  },
  {
    id: "capa-mais-esperto-que-o-diabo", title: "Mais Esperto que o Diabo", eyebrow: "Novo no catálogo", category: "Biblioteca digital",
    description: "E-book digital: Mais Esperto que o Diabo. Consulte os detalhes do conteúdo e as informações de compra.", promise: "Uma nova leitura para sua biblioteca.", price: "R$ 29,90", compareAt: "", access: "Compra em breve", pages: "Formato digital", bonus: "A definir", audience: "Consulte a apresentação deste título.", objections: [], benefits: ["Consulte os detalhes do e-book", "Preço e checkout serão informados em breve"], coverTone: "coral", image: "https://raw.githubusercontent.com/KyoQuintino/Capas-de-E-book/main/mais-esperto-que-o-diabo.jpg", checkout: { hotmart: "", kiwify: "" },
    translations: {
      pt: { title: "Mais Esperto que o Diabo", description: "E-book digital: Mais Esperto que o Diabo. Consulte os detalhes do conteúdo e as informações de compra.", category: "Biblioteca digital" },
      en: { title: "Mais Esperto que o Diabo", description: "Digital e-book: Mais Esperto que o Diabo. See the title details and purchase information.", category: "Digital library" },
      es: { title: "Mais Esperto que o Diabo", description: "E-book digital: Mais Esperto que o Diabo. Consulta los detalles del título y la información de compra.", category: "Biblioteca digital" },
    },
  },
  {
    id: "capa-mentes-brilhantes", title: "Mentes Brilhantes", eyebrow: "Novo no catálogo", category: "Biblioteca digital",
    description: "E-book digital: Mentes Brilhantes. Consulte os detalhes do conteúdo e as informações de compra.", promise: "Uma nova leitura para sua biblioteca.", price: "R$ 29,90", compareAt: "", access: "Compra em breve", pages: "Formato digital", bonus: "A definir", audience: "Consulte a apresentação deste título.", objections: [], benefits: ["Consulte os detalhes do e-book", "Preço e checkout serão informados em breve"], coverTone: "lavender", image: "https://raw.githubusercontent.com/KyoQuintino/Capas-de-E-book/main/mentes-brilhantes.jpg", checkout: { hotmart: "", kiwify: "" },
    translations: {
      pt: { title: "Mentes Brilhantes", description: "E-book digital: Mentes Brilhantes. Consulte os detalhes do conteúdo e as informações de compra.", category: "Biblioteca digital" },
      en: { title: "Mentes Brilhantes", description: "Digital e-book: Mentes Brilhantes. See the title details and purchase information.", category: "Digital library" },
      es: { title: "Mentes Brilhantes", description: "E-book digital: Mentes Brilhantes. Consulta los detalles del título y la información de compra.", category: "Biblioteca digital" },
    },
  },
  {
    id: "capa-o-poder-da-oracao", title: "O Poder da Oração", eyebrow: "Novo no catálogo", category: "Biblioteca digital",
    description: "E-book digital: O Poder da Oração. Consulte os detalhes do conteúdo e as informações de compra.", promise: "Uma nova leitura para sua biblioteca.", price: "R$ 29,90", compareAt: "", access: "Compra em breve", pages: "Formato digital", bonus: "A definir", audience: "Consulte a apresentação deste título.", objections: [], benefits: ["Consulte os detalhes do e-book", "Preço e checkout serão informados em breve"], coverTone: "lime", image: "https://raw.githubusercontent.com/KyoQuintino/Capas-de-E-book/main/o-poder-da-ora%C3%A7%C3%A3o.jpg", checkout: { hotmart: "", kiwify: "" },
    translations: {
      pt: { title: "O Poder da Oração", description: "E-book digital: O Poder da Oração. Consulte os detalhes do conteúdo e as informações de compra.", category: "Biblioteca digital" },
      en: { title: "O Poder da Oração", description: "Digital e-book: O Poder da Oração. See the title details and purchase information.", category: "Digital library" },
      es: { title: "O Poder da Oração", description: "E-book digital: O Poder da Oração. Consulta los detalles del título y la información de compra.", category: "Biblioteca digital" },
    },
  },
  {
    id: "capa-os-5-principios", title: "Os 5 Princípios", eyebrow: "Novo no catálogo", category: "Biblioteca digital",
    description: "E-book digital: Os 5 Princípios. Consulte os detalhes do conteúdo e as informações de compra.", promise: "Uma nova leitura para sua biblioteca.", price: "R$ 29,90", compareAt: "", access: "Compra em breve", pages: "Formato digital", bonus: "A definir", audience: "Consulte a apresentação deste título.", objections: [], benefits: ["Consulte os detalhes do e-book", "Preço e checkout serão informados em breve"], coverTone: "coral", image: "https://raw.githubusercontent.com/KyoQuintino/Capas-de-E-book/main/os%205%20Princ%C3%ADpios.jpg", checkout: { hotmart: "", kiwify: "" },
    translations: {
      pt: { title: "Os 5 Princípios", description: "E-book digital: Os 5 Princípios. Consulte os detalhes do conteúdo e as informações de compra.", category: "Biblioteca digital" },
      en: { title: "Os 5 Princípios", description: "Digital e-book: Os 5 Princípios. See the title details and purchase information.", category: "Digital library" },
      es: { title: "Os 5 Princípios", description: "E-book digital: Os 5 Princípios. Consulta los detalles del título y la información de compra.", category: "Biblioteca digital" },
    },
  },
  {
    id: "capa-parabolas-de-jesus", title: "Parábolas de Jesus", eyebrow: "Novo no catálogo", category: "Biblioteca digital",
    description: "E-book digital: Parábolas de Jesus. Consulte os detalhes do conteúdo e as informações de compra.", promise: "Uma nova leitura para sua biblioteca.", price: "R$ 29,90", compareAt: "", access: "Compra em breve", pages: "Formato digital", bonus: "A definir", audience: "Consulte a apresentação deste título.", objections: [], benefits: ["Consulte os detalhes do e-book", "Preço e checkout serão informados em breve"], coverTone: "lavender", image: "https://raw.githubusercontent.com/KyoQuintino/Capas-de-E-book/main/par%C3%A1bolas-de-Jesus.jpg", checkout: { hotmart: "", kiwify: "" },
    translations: {
      pt: { title: "Parábolas de Jesus", description: "E-book digital: Parábolas de Jesus. Consulte os detalhes do conteúdo e as informações de compra.", category: "Biblioteca digital" },
      en: { title: "Parábolas de Jesus", description: "Digital e-book: Parábolas de Jesus. See the title details and purchase information.", category: "Digital library" },
      es: { title: "Parábolas de Jesus", description: "E-book digital: Parábolas de Jesus. Consulta los detalles del título y la información de compra.", category: "Biblioteca digital" },
    },
  },
  {
    id: "capa-pnl", title: "PNL", eyebrow: "Novo no catálogo", category: "Biblioteca digital",
    description: "E-book digital: PNL. Consulte os detalhes do conteúdo e as informações de compra.", promise: "Uma nova leitura para sua biblioteca.", price: "R$ 29,90", compareAt: "", access: "Compra em breve", pages: "Formato digital", bonus: "A definir", audience: "Consulte a apresentação deste título.", objections: [], benefits: ["Consulte os detalhes do e-book", "Preço e checkout serão informados em breve"], coverTone: "lime", image: "https://raw.githubusercontent.com/KyoQuintino/Capas-de-E-book/main/pnl-cover-q70.jpg", checkout: { hotmart: "", kiwify: "" },
    translations: {
      pt: { title: "PNL", description: "E-book digital: PNL. Consulte os detalhes do conteúdo e as informações de compra.", category: "Biblioteca digital" },
      en: { title: "PNL", description: "Digital e-book: PNL. See the title details and purchase information.", category: "Digital library" },
      es: { title: "PNL", description: "E-book digital: PNL. Consulta los detalles del título y la información de compra.", category: "Biblioteca digital" },
    },
  },
  {
    id: "capa-por-que-fazemos-o-que-fazemos", title: "Por Que Fazemos o Que Fazemos", eyebrow: "Novo no catálogo", category: "Biblioteca digital",
    description: "E-book digital: Por Que Fazemos o Que Fazemos. Consulte os detalhes do conteúdo e as informações de compra.", promise: "Uma nova leitura para sua biblioteca.", price: "R$ 29,90", compareAt: "", access: "Compra em breve", pages: "Formato digital", bonus: "A definir", audience: "Consulte a apresentação deste título.", objections: [], benefits: ["Consulte os detalhes do e-book", "Preço e checkout serão informados em breve"], coverTone: "coral", image: "https://raw.githubusercontent.com/KyoQuintino/Capas-de-E-book/main/porque%20fazemos%20o%20que%20fazemos.jpg", checkout: { hotmart: "", kiwify: "" },
    translations: {
      pt: { title: "Por Que Fazemos o Que Fazemos", description: "E-book digital: Por Que Fazemos o Que Fazemos. Consulte os detalhes do conteúdo e as informações de compra.", category: "Biblioteca digital" },
      en: { title: "Por Que Fazemos o Que Fazemos", description: "Digital e-book: Por Que Fazemos o Que Fazemos. See the title details and purchase information.", category: "Digital library" },
      es: { title: "Por Que Fazemos o Que Fazemos", description: "E-book digital: Por Que Fazemos o Que Fazemos. Consulta los detalles del título y la información de compra.", category: "Biblioteca digital" },
    },
  },
  {
    id: "capa-saia-do-caixao", title: "Saia do Caixão", eyebrow: "Novo no catálogo", category: "Biblioteca digital",
    description: "E-book digital: Saia do Caixão. Consulte os detalhes do conteúdo e as informações de compra.", promise: "Uma nova leitura para sua biblioteca.", price: "R$ 29,90", compareAt: "", access: "Compra em breve", pages: "Formato digital", bonus: "A definir", audience: "Consulte a apresentação deste título.", objections: [], benefits: ["Consulte os detalhes do e-book", "Preço e checkout serão informados em breve"], coverTone: "lavender", image: "https://raw.githubusercontent.com/KyoQuintino/Capas-de-E-book/main/sai-do-caixao.jpg", checkout: { hotmart: "", kiwify: "" },
    translations: {
      pt: { title: "Saia do Caixão", description: "E-book digital: Saia do Caixão. Consulte os detalhes do conteúdo e as informações de compra.", category: "Biblioteca digital" },
      en: { title: "Saia do Caixão", description: "Digital e-book: Saia do Caixão. See the title details and purchase information.", category: "Digital library" },
      es: { title: "Saia do Caixão", description: "E-book digital: Saia do Caixão. Consulta los detalles del título y la información de compra.", category: "Biblioteca digital" },
    },
  },
  {
    id: "capa-salmos", title: "Salmos", eyebrow: "Novo no catálogo", category: "Biblioteca digital",
    description: "E-book digital: Salmos. Consulte os detalhes do conteúdo e as informações de compra.", promise: "Uma nova leitura para sua biblioteca.", price: "R$ 29,90", compareAt: "", access: "Compra em breve", pages: "Formato digital", bonus: "A definir", audience: "Consulte a apresentação deste título.", objections: [], benefits: ["Consulte os detalhes do e-book", "Preço e checkout serão informados em breve"], coverTone: "lime", image: "https://raw.githubusercontent.com/KyoQuintino/Capas-de-E-book/main/salmos-capa.jpg", checkout: { hotmart: "", kiwify: "" },
    translations: {
      pt: { title: "Salmos", description: "E-book digital: Salmos. Consulte os detalhes do conteúdo e as informações de compra.", category: "Biblioteca digital" },
      en: { title: "Salmos", description: "Digital e-book: Salmos. See the title details and purchase information.", category: "Digital library" },
      es: { title: "Salmos", description: "E-book digital: Salmos. Consulta los detalles del título y la información de compra.", category: "Biblioteca digital" },
    },
  },
  {
    id: "capa-viver-em-paz-para-morrer-em-paz", title: "Viver em Paz para Morrer em Paz", eyebrow: "Novo no catálogo", category: "Biblioteca digital",
    description: "E-book digital: Viver em Paz para Morrer em Paz. Consulte os detalhes do conteúdo e as informações de compra.", promise: "Uma nova leitura para sua biblioteca.", price: "R$ 29,90", compareAt: "", access: "Compra em breve", pages: "Formato digital", bonus: "A definir", audience: "Consulte a apresentação deste título.", objections: [], benefits: ["Consulte os detalhes do e-book", "Preço e checkout serão informados em breve"], coverTone: "coral", image: "https://raw.githubusercontent.com/KyoQuintino/Capas-de-E-book/main/viver-em-paz-para-morrer-em-paz.jpg", checkout: { hotmart: "", kiwify: "" },
    translations: {
      pt: { title: "Viver em Paz para Morrer em Paz", description: "E-book digital: Viver em Paz para Morrer em Paz. Consulte os detalhes do conteúdo e as informações de compra.", category: "Biblioteca digital" },
      en: { title: "Viver em Paz para Morrer em Paz", description: "Digital e-book: Viver em Paz para Morrer em Paz. See the title details and purchase information.", category: "Digital library" },
      es: { title: "Viver em Paz para Morrer em Paz", description: "E-book digital: Viver em Paz para Morrer em Paz. Consulta los detalles del título y la información de compra.", category: "Biblioteca digital" },
    },
  },

  {
    id: "capa-devocional", title: "Devocional", eyebrow: "Novo no catálogo", category: "Biblioteca digital",
    description: "E-book digital: Devocional. Consulte os detalhes do conteúdo e as informações de compra.", promise: "Uma nova leitura para sua biblioteca.", price: "R$ 29,90", compareAt: "", access: "Acesso pelo checkout Hotmart", pages: "Formato digital", bonus: "A definir", audience: "Consulte a apresentação deste título.", objections: [], benefits: ["Conheça a proposta do e-book", "Acesse a compra pela Hotmart"], coverTone: "coral", checkout: { hotmart: "https://go.hotmart.com/V107767990Y", kiwify: "" },
    translations: {
      pt: { title: "Devocional", description: "E-book digital: Devocional. Consulte os detalhes do conteúdo e as informações de compra.", category: "Biblioteca digital" },
      en: { title: "Devocional", description: "Digital e-book: Devocional. See the title details and purchase information.", category: "Digital library" },
      es: { title: "Devocional", description: "E-book digital: Devocional. Consulta los detalles del título y la información de compra.", category: "Biblioteca digital" },
    },
  },
  {
    id: "capa-detox-perfeito", title: "Detox Perfeito", eyebrow: "Novo no catálogo", category: "Biblioteca digital",
    description: "E-book digital: Detox Perfeito. Consulte os detalhes do conteúdo e as informações de compra.", promise: "Uma nova leitura para sua biblioteca.", price: "R$ 29,90", compareAt: "", access: "Acesso pelo checkout Hotmart", pages: "Formato digital", bonus: "A definir", audience: "Consulte a apresentação deste título.", objections: [], benefits: ["Conheça a proposta do e-book", "Acesse a compra pela Hotmart"], coverTone: "lime", checkout: { hotmart: "https://go.hotmart.com/K106566519N", kiwify: "" },
    translations: {
      pt: { title: "Detox Perfeito", description: "E-book digital: Detox Perfeito. Consulte os detalhes do conteúdo e as informações de compra.", category: "Biblioteca digital" },
      en: { title: "Detox Perfeito", description: "Digital e-book: Detox Perfeito. See the title details and purchase information.", category: "Digital library" },
      es: { title: "Detox Perfeito", description: "E-book digital: Detox Perfeito. Consulta los detalles del título y la información de compra.", category: "Biblioteca digital" },
    },
  },

  {
    id: "capa-foco", title: "Foco", eyebrow: "Novo no catálogo", category: "Biblioteca digital",
    description: "E-book digital: Foco. Consulte os detalhes do conteúdo e as informações de compra.", promise: "Uma nova leitura para sua biblioteca.", price: "R$ 29,90", compareAt: "", access: "Acesso pelo checkout Hotmart", pages: "Formato digital", bonus: "A definir", audience: "Consulte a apresentação deste título.", objections: [], benefits: ["Conheça a proposta do e-book", "Acesse a compra pela Hotmart"], coverTone: "coral", checkout: { hotmart: "https://go.hotmart.com/I108506225I", kiwify: "" },
    translations: {
      pt: { title: "Foco", description: "E-book digital: Foco. Consulte os detalhes do conteúdo e as informações de compra.", category: "Biblioteca digital" },
      en: { title: "Foco", description: "Digital e-book: Foco. See the title details and purchase information.", category: "Digital library" },
      es: { title: "Foco", description: "E-book digital: Foco. Consulta los detalles del título y la información de compra.", category: "Biblioteca digital" },
    },
  },
  {
    id: "capa-graca-pura", title: "Graça Pura", eyebrow: "Novo no catálogo", category: "Biblioteca digital",
    description: "E-book digital: Graça Pura. Consulte os detalhes do conteúdo e as informações de compra.", promise: "Uma nova leitura para sua biblioteca.", price: "R$ 29,90", compareAt: "", access: "Acesso pelo checkout Hotmart", pages: "Formato digital", bonus: "A definir", audience: "Consulte a apresentação deste título.", objections: [], benefits: ["Conheça a proposta do e-book", "Acesse a compra pela Hotmart"], coverTone: "lavender", checkout: { hotmart: "https://go.hotmart.com/X107766876V", kiwify: "" },
    translations: {
      pt: { title: "Graça Pura", description: "E-book digital: Graça Pura. Consulte os detalhes do conteúdo e as informações de compra.", category: "Biblioteca digital" },
      en: { title: "Pure Grace", description: "Digital e-book: Graça Pura. See the title details and purchase information.", category: "Digital library" },
      es: { title: "Graça Pura", description: "E-book digital: Graça Pura. Consulta los detalles del título y la información de compra.", category: "Biblioteca digital" },
    },
  },

];

// Ordena o catálogo pelo título em português, sem alterar capas, descrições ou checkouts.
export const products: Product[] = productCatalog.filter((product) => product.id !== "conteudo-que-conecta").sort((a, b) =>
  a.title.localeCompare(b.title, "pt-BR", { sensitivity: "base", numeric: true })
);

export const copy: Record<Locale, {
  nav: { home: string; shop: string; about: string; contact: string; vitrine: string; videos: string; testimonials: string; account: string; library: string };
  heroKicker: string; heroTitle: string; heroBody: string; explore: string; howItWorks: string;
  featured: string; viewAll: string; why: string; whyBody: string; benefitOne: string; benefitTwo: string; benefitThree: string;
  offerLabel: string; buyNow: string; details: string; footerLine: string; searchPlaceholder: string;
}> = {
  pt: {
    nav: { home: "Início", shop: "Catálogo", about: "Sobre", contact: "Contato", vitrine: "Vitrine", videos: "Vídeos", testimonials: "Depoimentos", account: "Minha conta", library: "Minha biblioteca" },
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
    nav: { home: "Home", shop: "Catalog", about: "About", contact: "Contact", vitrine: "Showcase", videos: "Videos", testimonials: "Testimonials", account: "My account", library: "My library" },
    heroKicker: "E-books for life in motion", heroTitle: "The right read changes your next move.", heroBody: "Practical ideas, human language and tools that fit your real routine. Pick a title and start today.", explore: "Explore catalog", howItWorks: "How it works", featured: "Featured offer", viewAll: "See all e-books", why: "Learning can feel lighter.", whyBody: "Every title is made to move an idea from intention into one possible next action.", benefitOne: "Straightforward reading", benefitTwo: "Immediate application", benefitThree: "Access with no deadline", offerLabel: "Special offer", buyNow: "Buy now", details: "See details", footerLine: "E-books to think better and make things happen.", searchPlaceholder: "Search by topic, title...",
  },
  es: {
    nav: { home: "Inicio", shop: "Catálogo", about: "Sobre nosotros", contact: "Contacto", vitrine: "Vitrina", videos: "Videos", testimonials: "Testimonios", account: "Mi cuenta", library: "Mi biblioteca" },
    heroKicker: "E-books para una vida en movimiento", heroTitle: "La lectura correcta cambia tu próximo paso.", heroBody: "Ideas prácticas, lenguaje humano y herramientas que caben en tu rutina. Elige un e-book y empieza hoy.", explore: "Explorar catálogo", howItWorks: "Cómo funciona", featured: "Oferta destacada", viewAll: "Ver todos los e-books", why: "Aprender puede ser más ligero.", whyBody: "Cada título lleva una idea desde la intención hacia una próxima acción posible.", benefitOne: "Lectura directa", benefitTwo: "Aplicación inmediata", benefitThree: "Acceso sin plazo", offerLabel: "Oferta especial", buyNow: "Comprar ahora", details: "Ver detalles", footerLine: "E-books para pensar mejor y hacer que suceda.", searchPlaceholder: "Buscar por tema, título...",
  },
};
