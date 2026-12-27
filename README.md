# lb.dev

Portfólio de Lucas Barboza, no ar em https://www.lucasbarboza.dev.br

<img src="docs/site.webp" alt="Página inicial do portfólio" width="100%">

## Tecnologias

React, TypeScript e Vite, com CSS puro. O HTML de cada página é gerado no build.

## Como rodar

```bash
npm install
npm run dev
```

| Comando | O que faz |
| --- | --- |
| `npm run build` | Confere os tipos e gera o site em `dist` |
| `npm run lint` | Confere o padrão do código |
| `npm run preview` | Abre o site gerado |

## Estrutura

```
src/
  components/  peças usadas nas páginas
  sections/    seções da página inicial
  pages/       página inicial e página de serviços
  data/        textos, projetos, preços e links
  styles/      estilo base
scripts/       gera o HTML das páginas no build
```

A Vercel publica a cada mudança na branch `main`.
