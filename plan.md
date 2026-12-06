# DigitalQuintino — plano de implementação

## Direção de produto
A DigitalQuintino será uma loja editorial digital de alta conversão para e-books, com linguagem visual vibrante, hierarquia comercial clara e navegação com sensação de aplicativo. O foco é reduzir fricção entre descoberta, entendimento da oferta e compra via Hotmart/Kiwify, mantendo área privada para conta e biblioteca.

## Design
- **Design movement:** editorial commerce contemporâneo, inspirado em capas de livros independentes, vitrines de produtos digitais e interfaces mobile-first.
- **Core principles:** promessa em poucos segundos; contraste alto entre conteúdo e CTA; ritmo editorial com recortes diagonais e marcadores de oferta; estados claros para público, autenticado e administração.
- **Color philosophy:** marfim quente cria proximidade e leitura; azul-marinho comunica confiança; coral é o código de ação/urgência; amarelo-limão sinaliza descoberta e destaque. Sem gradiente genérico.
- **Layout paradigm:** hero assimétrico com painel de oferta sobreposto, faixas horizontais de prova/benefícios e catálogo em trilho horizontal no mobile; rotas privadas usam shell lateral compacto.
- **Signature elements:** monograma DQ em selo, etiquetas inclinadas para "em destaque" e capas com lombadas/numeração editorial.
- **Interaction philosophy:** toda ação importante tem feedback de estado; hover eleva capas e revela detalhes; linguagem de botão é direta e orientada a resultado.
- **Animation:** entrada por fade + translate curto, hover com elevação de 4px, transições de 180–240ms; respeitar `prefers-reduced-motion`.
- **Typography system:** `Space Grotesk` para títulos e números; `DM Sans` para leitura, labels e UI. H1 fluido de 48–82px; corpo mínimo 16px; labels em caixa alta com tracking.
- **Brand essence:** "E-books que transformam intenção em próximo passo — para pessoas que querem aprender sem complicar." Personalidade: direto, generoso, elétrico.
- **Brand voice:** CTAs e headlines claros, sem promessas absolutas. Exemplos: "Escolha seu próximo avanço" e "Comece pela leitura que destrava sua semana".
- **Wordmark & logo:** wordmark DigitalQuintino com monograma DQ em selo circular irregular, tratado como marca provisória editável até receber o logotipo oficial.
- **Signature brand color:** coral `#F45B4C`.

## Implementação
- React + Wouter com rotas públicas `/`, `/shop`, `/about`, `/contact`, `/privacy`, `/terms` e rotas privadas `/account`, `/library`, `/admin`.
- Conteúdo de produtos centralizado em `client/src/data/catalog.ts`, com placeholders editáveis para capas, textos, preço, bônus e links Hotmart/Kiwify.
- Shell global com header, seletor PT/EN/ES, banner promocional, footer, CTA de compra e navegação mobile.
- Autenticação baseada no OAuth seguro já presente no starter (`useAuth`, `startLogin`); rotas privadas solicitam login e o admin respeita `user.role`.
- SEO inicial em `client/index.html`, manifesto PWA próprio e `public/manus-routes.json` com rotas indexáveis.
- Backend starter e banco permanecem prontos para persistir produtos, pedidos, acessos e configurações em uma próxima etapa, sem inventar links ou dados reais.

## Estrutura principal
- `client/src/App.tsx`: roteamento e shell.
- `client/src/components/site/`: header, footer, shell privado e componentes de produto.
- `client/src/data/catalog.ts`: catálogo e conteúdo editável.
- `client/src/pages/`: páginas públicas, conta, biblioteca e admin.
- `client/src/index.css`: tokens, layout, responsividade e motion.
- `server/`: autenticação e base tRPC/Drizzle do starter, preservadas para integrações futuras.
