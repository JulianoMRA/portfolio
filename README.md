# Portfolio & Vault Profissional: Juliano Alencar

Repositorio fonte unica das minhas informacoes profissionais (`vault/`), combinando:

1. **Portfolio de Engenharia de Software** em React 19, Vite 7, React Router v7 e Motion (bilingue PT/EN, temas Light e Dark via View Transitions API e rotas dedicadas `/projetos/:slug`).
2. **Vault Profissional (`vault/`)** em JSON validado por Zod (`vault/schema.mjs`), armazenando fatos verificados, metricas, certificacoes (`ISTQB CTFL ID 26-CTFL-16566-BR`), restricoes de confidencialidade e bullets atomicos etiquetados por lente (`dev` e `qa`) e idioma (`pt` e `en`).
3. **Motor CLI de Curriculos ATS em PDF (`scripts/cv-cli.mjs`)** via HTML/CSS de impressao + Playwright Chromium, com guarda automatica de **1 pagina A4 exata** e interface JSON pronta para integracao externa (ex.: `buscador-de-vagas`).

## Comandos principais

```bash
npm run dev          # Servidor local Vite
npm run lint         # ESLint
npm run test:run     # Vitest (Vault Zod, gerador de CV, paridade PT/EN e UI)
npm run build        # Build de producao
npm run test:e2e     # Playwright E2E + auditoria WCAG AA (axe-core)
npm run verify       # lint + test:run + build
```

## Gerador de Curriculos (`scripts/cv-cli.mjs`)

```bash
# Compilar os 4 PDFs publicos em public/ (dev-pt, dev-en, qa-pt, qa-en)
npm run cv:base

# Exportar contexto estruturado do Vault (para skills ou buscador-de-vagas)
node scripts/cv-cli.mjs export-context --lens qa --lang pt

# Renderizar um curriculo sob medida a partir de um spec JSON validado
node scripts/cv-cli.mjs render --spec caminho/spec.json --out caminho/CV.pdf --private --json
```

Para injetar telefone apenas em curriculos privados (`--private`), copie `.env.example` para `.env.local` e preencha `CV_PHONE`.
