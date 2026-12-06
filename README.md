# site E-book em construção

Projeto público do DigitalQuintino: uma vitrine editorial multilíngue para e-books, com catálogo, área do cliente, biblioteca e dashboard administrativo.

## Assets visuais

As imagens do catálogo estão disponíveis em [`assets/catalog/`](assets/catalog/). A aplicação publicada mantém as referências do armazenamento gerenciado do Manus para preservar o funcionamento do deploy atual; a cópia local permite consultar e versionar o material visual junto com o código.

## Desenvolvimento

React / Express / tRPC / Drizzle starter, adapted from the Sandbox web-db-user template.

- `pnpm dev`: development server; honors `PORT` (default 3000).
- `pnpm build` / `pnpm start`: build and serve `dist/index.js` and `dist/public/`.
- `pnpm db:migrate`: apply checked-in migrations. `pnpm db:push`: generate and apply new schema changes.
- `pnpm check` / `pnpm test`: types and application tests.

Start with the Webdev skill's default-template guide. Platform login, storage, payments and service contracts live in its shared references; read the relevant capability before extending its helper.

`server/_core/publicConfig.ts` exposes only named public runtime values. Private keys stay server-side. The platform serves managed `/manus-storage/` assets; the application does not register a second proxy.

Platform configuration is readable and editable through `webdev.config`. Default settings are initial values, not enforced constraints. The agent may modify the files, commands and configuration or follow the flexible guide for another stack.
