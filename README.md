# Portfólio — César Lima

Portfólio pessoal (AI Engineer · AI Fullstack · Liderança Técnica), publicado em
[cesarportfolio.netlify.app](https://cesarportfolio.netlify.app).

## Stack

- **Next.js 16** (App Router, páginas estáticas pré-renderizadas) + **React 19**
- **Tailwind CSS v4** — tokens de cor em OKLCH, configuração direto no CSS (`app/globals.css`)
- **Motion** (antigo Framer Motion) — animações de entrada, timeline e microinterações
- **Lenis** — scroll suave
- **next-themes** + View Transitions API — troca de tema claro/escuro com revelação circular

## Editando o conteúdo

Todo o texto do site fica em **[`lib/content.ts`](lib/content.ts)**: dados de contato,
resumo, experiências, projetos, stack e formação. Não é preciso mexer nos componentes.

## Estrutura

```
app/
  layout.tsx            fontes, metadados, SEO (JSON-LD)
  page.tsx              composição das seções
  globals.css           design system (paleta, tipografia fluida, utilitários)
  opengraph-image.tsx   imagem de prévia para LinkedIn/WhatsApp (gerada no build)
  sitemap.ts, robots.ts
components/
  intro/LoadingScreen   tela de abertura (o conteúdo já está no HTML por baixo)
  layout/               Header, Footer, barra de progresso de leitura
  sections/             Hero, AgentDemo, About, Experience, Projects, Stack, Education, Contact
  ui/                   Reveal, SpotlightCard, SectionHeading, ThemeToggle, ícones de marca
lib/
  content.ts            conteúdo
```

## Rodando

Requer Node.js 20.9+.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build de produção
npm run lint
npm run typecheck
```

## Deploy

O Netlify detecta o Next.js automaticamente; `netlify.toml` fixa a versão do Node.
