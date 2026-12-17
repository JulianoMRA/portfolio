# Portfólio — Juliano Alencar

Vitrine profissional em desenvolvimento na branch `feat/redesign-v2` — posicionada em **QA & Engenharia de Qualidade** com projetos de engenharia de software e páginas dedicadas de estudo de caso.

Links: [LinkedIn](https://www.linkedin.com/in/julianomra) · [GitHub](https://github.com/JulianoMRA).

## Stack & Arquitetura

- **React 19 + Vite 7 + React Router v7** — Home enxuta + páginas de Case Study em `/projetos/:slug` (com rewrite SPA em `vercel.json`).
- **Motion** — Animações coreografadas com respeito automático a `prefers-reduced-motion` (`MotionConfig reducedMotion="user"`).
- **Editorial de Precisão (CSS puro + Design Tokens)** — Temas **Light (Editorial Paper)** e **Dark (Studio Charcoal)** medidos para contraste WCAG AA/AAA, com transição circular via View Transitions API.
- **i18n PT/EN** — Tradução ao vivo e verificada por testes automatizados de paridade.
- **QA Real no próprio site** — Testes de unidade/componentes com **Vitest + Testing Library** e E2E + auditoria WCAG com **Playwright + axe-core**.

## Scripts

| Comando | O que faz |
|---|---|
| `npm run dev` | Dev server com HMR (`http://localhost:5173`) |
| `npm run build` | Build de produção em `dist/` |
| `npm run preview` | Pré-visualiza o build local |
| `npm run lint` | ESLint sobre `src/` |
| `npm run test:run` | Testes Vitest (paridade i18n, temas e navegação) |
| `npm run test:e2e` | Playwright E2E + varredura WCAG AA (`axe-core`) |
| `npm run verify` | Executa `lint` + `test:run` + `build` |
