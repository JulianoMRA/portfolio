export const PROJECTS = [
    {
        slug: 'tally',
        featured: true,
        year: '2026',
        version: 'v1.22.0',
        category: { pt: 'Desktop · Quality Engineering', en: 'Desktop · Quality Engineering' },
        title: 'Tally',
        tagline: {
            pt: 'Finanças pessoais desktop guiadas por TDD, 182 casos Playwright E2E e 94% de mutation score.',
            en: 'Personal finance desktop app driven by TDD, 182 Playwright E2E cases, and a 94% mutation score.',
        },
        summary: {
            pt: 'Aplicativo Electron em uso diário que substitui planilhas mensais de faturas, parcelamentos e projeções — concebido desde o commit zero como estudo rigoroso de Quality Engineering.',
            en: 'Daily-use Electron app replacing monthly credit-card spreadsheets, installments, and projections — architected from commit zero as a rigorous Quality Engineering showcase.',
        },
        role: { pt: 'Criador, Engenheiro de QA & Desenvolvedor', en: 'Creator, QA Engineer & Developer' },
        period: { pt: '2026 · Em uso diário (v1.22.0)', en: '2026 · Daily use (v1.22.0)' },
        status: { pt: 'Lançado · 840 commits · Open source', en: 'Released · 840 commits · Open source' },
        visibility: 'public',
        github: 'https://github.com/JulianoMRA/tally',
        liveUrl: null,
        accentColor: '#1B5E42',
        frameType: 'desktop',
        coverLight: '/projects/tally-visao-light.png',
        coverDark: '/projects/tally-visao-dark.png',
        coverAlt: {
            pt: 'Tela Visão Mensal do aplicativo desktop Tally mostrando sobra projetada, faturas e orçamento por categoria',
            en: 'Tally desktop app Monthly View screen showing projected balance, credit card statements, and category budgets',
        },
        metrics: [
            { value: '94%', label: { pt: 'mutation score (Stryker)', en: 'mutation score (Stryker)' } },
            { value: '182', label: { pt: 'casos E2E Playwright', en: 'Playwright E2E cases' } },
            { value: '221', label: { pt: 'arquivos de teste', en: 'test files' } },
            { value: 'WCAG', label: { pt: 'varredura axe-core', en: 'axe-core a11y scans' } },
        ],
        tags: ['Electron', 'React', 'TypeScript', 'SQLite', 'Vitest', 'Playwright', 'Stryker', 'axe-core'],
        story: {
            overview: {
                pt: [
                    'O Tally nasceu de uma dor concreta: manter planilhas mensais de cartão de crédito no Brasil exige copiar abas, avançar parcelas manualmente (7/12 → 8/12), separar gastos no Pix/débito das faturas e recalcular projeções do zero.',
                    'Mais do que resolver esse fluxo, usei o projeto para praticar engenharia de qualidade em nível sênior: todas as regras de negócio (RN-01 a RN-10) nasceram sob TDD estrito, e cada release evolui a partir de auditorias reais do aplicativo empacotado.',
                ],
                en: [
                    'Tally started from a real workflow friction: tracking Brazilian personal finances in spreadsheets means duplicating monthly tabs, incrementing installment counters by hand (7/12 → 8/12), reconciling Pix/debit against credit card cycles, and manually projecting upcoming months.',
                    'Beyond solving that problem, I used Tally as a proving ground for senior-grade Quality Engineering: every business rule (RN-01 through RN-10) began with a failing TDD test, and releases evolved through structured audits of the packaged app.',
                ],
            },
            qaHighlights: {
                pt: [
                    {
                        title: 'Cobertura honesta — expondo métricas cosméticas',
                        body: 'Durante uma auditoria de qualidade, descobri que o gate antigo media apenas domínio e persistência (27% das linhas), reportando "99%". Ao medir todas as camadas honestamente, o global era 57,7% — abaixo do piso prometido. Passei a impor pisos explícitos por camada (80% domínio, 90% persistência, 85% shared, 40% renderer e 55% global).',
                    },
                    {
                        title: '94% em Mutation Testing com Stryker',
                        body: 'Sobre a camada de domínio puro: 1.044 mutantes avaliados (962 eliminados, 20 timeout, apenas 59 sobreviventes), com 6 de 18 serviços de domínio em 100% — garantindo que os testes detectam mudanças comportamentais reais, não apenas linhas executadas.',
                    },
                    {
                        title: '129 specs Playwright (182 execuções) no Electron real',
                        body: 'Cada spec roda contra o app Electron compilado em banco temporário isolado, validando fluxos financeiros críticos, ausência de overflow horizontal em 3 larguras, preservação de foco por teclado, contraste e retenção de estado após ações.',
                    },
                    {
                        title: 'Acessibilidade WCAG real com banco populado',
                        body: 'Varreduras axe-core integradas ao Playwright falham a suíte em violações sérias ou críticas. Ao popular o banco de teste com dados reais em vez de telas vazias, a suíte capturou violações WCAG AA invisíveis antes.',
                    },
                ],
                en: [
                    {
                        title: 'Honest coverage — exposing vanity gates',
                        body: 'An open-ended audit revealed the legacy gate measured only domain and persistence (27% of lines), falsely reporting "99%". Measured across every layer, true global coverage was 57.7% — below its own threshold. I rebuilt explicit per-layer floors (80% domain, 90% persistence, 85% shared, 40% renderer, 55% global).',
                    },
                    {
                        title: '94% Mutation Score with Stryker',
                        body: 'Across pure domain rules: 1,044 mutants evaluated (962 killed, 20 timed out, 59 survived), with 6 of 18 domain services at 100% — verifying that tests actually catch behavioral regressions rather than passively executing lines.',
                    },
                    {
                        title: '129 Playwright specs (182 runs) against real Electron',
                        body: 'Each spec launches the compiled Electron app against an isolated temp SQLite database, validating end-to-end financial flows, zero horizontal overflow across 3 viewport widths, keyboard focus integrity, and state preservation.',
                    },
                    {
                        title: 'WCAG accessibility scans on populated screens',
                        body: 'Playwright + axe-core scans fail the build on serious or critical violations. Moving scans from empty states to seeded data immediately uncovered real WCAG AA contrast defects that manual checks had missed.',
                    },
                ],
            },
            architecture: {
                pt: [
                    'Separação limpa em quatro camadas: domínio puro (zero dependências externas), persistência SQLite tipada com migrations, processo principal Electron com validação Zod na fronteira IPC e renderer React + TypeScript strict.',
                    'Pipeline local e hooks Git (Husky, lint-staged, commitlint) exigindo lint, typecheck, cobertura e Conventional Commits, além de smoke:visual automatizado em modo claro e escuro para revisão humana antes de cada release.',
                ],
                en: [
                    'Clean four-layer architecture: pure domain (zero external dependencies), typed SQLite persistence with migrations, Electron main process with Zod-validated IPC boundaries, and strict TypeScript React renderer.',
                    'Local verification pipeline and Git hooks (Husky, lint-staged, commitlint) enforcing lint, typecheck, coverage, and Conventional Commits, paired with automated light & dark visual smoke sheets prior to releases.',
                ],
            },
        },
        gallery: [
            {
                srcLight: '/projects/tally-visao-light.png',
                srcDark: '/projects/tally-visao-dark.png',
                caption: {
                    pt: 'Visão mensal (v1.22.0) nos temas Cream e Forest — sobra projetada, agenda de vencimentos e orçamento por categoria.',
                    en: 'Monthly View (v1.22.0) in Cream and Forest themes — projected balance, upcoming agenda, and per-category budgets.',
                },
            },
            {
                srcLight: '/projects/tally-faturas-light.png',
                srcDark: '/projects/tally-faturas-dark.png',
                caption: {
                    pt: 'Tela de Faturas — ciclo completo (Aberta → Fechada → Paga), pagamentos parciais e histórico por cartão.',
                    en: 'Statements screen — full lifecycle (Open → Closed → Paid), partial payments, and per-card history.',
                },
            },
            {
                srcLight: '/projects/tally-simulacao-light.png',
                srcDark: '/projects/tally-simulacao-light.png',
                caption: {
                    pt: 'Simulação — rascunho isolado para testar hipóteses de compra sem alterar dados reais.',
                    en: 'Simulation — isolated scratchpad to test "what-if" spending scenarios without touching real records.',
                },
            },
        ],
    },
    {
        slug: 'selvagem',
        featured: true,
        year: '2026',
        version: 'Fase 1 · Contrato',
        category: { pt: 'Web PWA · Plataforma sob contrato', en: 'Web PWA · Contracted Platform' },
        title: {
            pt: 'Atlética Selvagem — Plataforma & Intermed',
            en: 'Atlética Selvagem — Platform & Intermed',
        },
        tagline: {
            pt: 'Do web app em produção no X Intermed NE à plataforma PWA completa sob contrato, com 394 arquivos de teste.',
            en: 'From a live tournament web app at X Intermed NE to a contracted year-round PWA platform backed by 394 test files.',
        },
        summary: {
            pt: 'Duas entregas encadeadas para a Atlética Selvagem (Medicina UFC): primeiro a Agenda do X Intermed 2026 em produção com pontuação validada em tempo real; depois o contrato da plataforma anual (svg-sys) com associação, carteirinha digital, Pix e gestão da diretoria.',
            en: 'Two connected deliveries for Atlética Selvagem (UFC Medicine): first the live X Intermed 2026 tournament app validated game-by-game in production, which led to the year-round contracted platform (svg-sys) for memberships, digital IDs, Pix payments, and board management.',
        },
        role: { pt: 'Engenheiro Fullstack & QA (Contrato)', en: 'Fullstack & QA Engineer (Contract)' },
        period: { pt: 'Out 2026 — Atual', en: 'Oct 2026 — Present' },
        status: { pt: 'Agenda publicada · Plataforma em entrega (Fase 1)', en: 'Agenda shipped · Platform delivering (Phase 1)' },
        visibility: 'private',
        github: null,
        liveUrl: 'https://svg-nu-five.vercel.app',
        accentColor: '#9E2A2B',
        frameType: 'hybrid-web',
        coverLight: '/projects/svgsys-home-desktop.png',
        coverDark: '/projects/svgsys-home-desktop.png',
        secondaryCover: '/projects/agenda-svg-mobile.png',
        coverAlt: {
            pt: 'Plataforma web da Atlética Selvagem (svg-sys) ao lado da versão mobile da Agenda do X Intermed 2026',
            en: 'Atlética Selvagem web platform (svg-sys) paired with the mobile X Intermed 2026 schedule app',
        },
        metrics: [
            { value: '394', label: { pt: 'arquivos de teste (svg-sys)', en: 'test files (svg-sys)' } },
            { value: '1.275', label: { pt: 'commits de engenharia', en: 'engineering commits' } },
            { value: '53', label: { pt: 'suítes na Agenda Intermed', en: 'Intermed Agenda suites' } },
            { value: 'PWA', label: { pt: 'mobile-first + PGlite E2E', en: 'mobile-first + PGlite E2E' } },
        ],
        tags: ['Next.js', 'TypeScript', 'PostgreSQL / Neon', 'Drizzle ORM', 'PGlite', 'Vitest', 'Playwright', 'Upstash Redis'],
        story: {
            overview: {
                pt: [
                    'Tudo começou com a Agenda da Selvagem para o X Intermed Nordeste 2026 em Sobral (CE): uma aplicação Next.js 16 + Upstash Redis usada pela delegação para acompanhar 56 jogos possíveis, chaves, locais, avisos e classificação simulada ao vivo.',
                    'A agenda funcionou do primeiro jogo à final com todas as pontuações batendo com a planilha oficial da delegação. Esse resultado gerou a contratação de uma plataforma anual completa (svg-sys) para unificar associação, carteirinha no celular, cobrança por Pix, esportes, loja e gestão entre diretorias.',
                ],
                en: [
                    'It began with Agenda da Selvagem for X Intermed Nordeste 2026 in Sobral: a Next.js 16 + Upstash Redis web app used by the delegation to follow up to 56 matches, brackets, venues, announcements, and live standings simulations.',
                    'The app ran smoothly from opening whistle to finals with every score matching the official delegation sheet. That outcome directly led to a formal contract to build the year-round platform (svg-sys) unifying memberships, mobile ID cards, Pix payments, sports attendance, and board administration.',
                ],
            },
            qaHighlights: {
                pt: [
                    {
                        title: '394 arquivos de teste cobrindo domínio, integração e E2E',
                        body: 'Testes de unidade e integração rodam em Vitest sobre banco PGlite em memória (PostgreSQL real sem mocks frágeis), acompanhados por suítes Playwright em viewport mobile (375px) e desktop (1280px).',
                    },
                    {
                        title: 'Travas de segurança contra dados de produção',
                        body: 'Scripts e testes possuem guarda explícita impedindo execução contra a base Neon de produção: todo E2E nasce com um snapshot PGlite isolado e dados fictícios RFC 2606, além de testes @deploy somente leitura contra preview.',
                    },
                    {
                        title: 'Design System próprio + validação visual sistemática',
                        body: '29 componentes portados com identidade visual da atlética (cantos chanfrados, foco acessível interno ao clip-path, contraste verificado) e revisão visual por tela antes de fechar cada tarefa.',
                    },
                    {
                        title: 'Validação em campo sob uso real (Agenda Intermed)',
                        body: 'Na primeira entrega (Agenda da Selvagem), 53 arquivos de teste Vitest garantiram regras de pontuação, punições, desempates e exportação CSV sob uso real em evento com rede instável.',
                    },
                ],
                en: [
                    {
                        title: '394 test files across domain, integration, and E2E',
                        body: 'Unit and integration suites run in Vitest against real PostgreSQL semantics via in-memory PGlite (no brittle DB mocks), paired with Playwright E2E coverage across both mobile (375px) and desktop (1280px).',
                    },
                    {
                        title: 'Hard safety guards protecting production data',
                        body: 'Test runners enforce explicit guards blocking execution against production Neon databases: every E2E run boots an isolated PGlite snapshot seeded with RFC 2606 synthetic users, plus read-only @deploy smoke checks.',
                    },
                    {
                        title: 'Bespoke Design System + systematic visual review',
                        body: '29 ported UI components tailored to the athletic brand (chamfered corners, inset focus rings visible inside clip-paths, verified contrast) with structured per-screen visual reviews before sign-off.',
                    },
                    {
                        title: 'Field-validated under real tournament traffic',
                        body: 'On the initial delivery (Intermed Agenda), 53 Vitest suites protected scoring rules, penalties, tie-breakers, and CSV exports used live under unreliable venue connectivity.',
                    },
                ],
            },
            architecture: {
                pt: [
                    'Next.js App Router, Drizzle ORM sobre Neon (produção) e PGlite (testes), autenticação Better Auth, fila controlada de e-mails no Resend com cota por ambiente e arquitetura preparada para múltiplas fases contratuais.',
                    'Na Agenda do Intermed: Next.js 16 + Upstash Redis com painel administrativo protegido em /admin, simulador de classificação e deploy contínuo na Vercel.',
                ],
                en: [
                    'Next.js App Router, Drizzle ORM targeting Neon (production) and PGlite (tests), Better Auth, quota-aware Resend email dispatch per environment, and modular architecture supporting multi-phase contract delivery.',
                    'For the Intermed Agenda: Next.js 16 + Upstash Redis with protected /admin management, live standings simulator, and continuous deployment on Vercel.',
                ],
            },
        },
        gallery: [
            {
                srcLight: '/projects/svgsys-home-desktop.png',
                srcDark: '/projects/svgsys-home-desktop.png',
                caption: {
                    pt: 'Plataforma Selvagem (svg-sys) — entrada pública com identidade da atlética e planos dinâmicos por perfil.',
                    en: 'Selvagem Platform (svg-sys) — public landing screen with custom athletic identity and dynamic pricing.',
                },
            },
            {
                srcLight: '/projects/svgsys-associacao-desktop.png',
                srcDark: '/projects/svgsys-associacao-desktop.png',
                caption: {
                    pt: 'Fluxo de Associação — cálculo automático de condição (calouro, efetivo, ex-sócio) e carteirinha digital no celular.',
                    en: 'Membership flow — automated eligibility pricing (freshman, board member, returning) and mobile member card.',
                },
            },
            {
                srcLight: '/projects/agenda-svg-desktop.png',
                srcDark: '/projects/agenda-svg-desktop.png',
                caption: {
                    pt: 'Agenda da Selvagem (X Intermed NE 2026) — o projeto em produção que validou o produto e originou o contrato da plataforma.',
                    en: 'Selvagem Intermed Agenda (2026) — the live tournament release that proved the product and led to the full platform contract.',
                },
            },
        ],
    },
    {
        slug: 'van-bijoux',
        featured: true,
        year: '2026',
        version: 'v1.18.0',
        category: { pt: 'Desktop · ERP em produção', en: 'Desktop · Production ERP' },
        title: 'VanBijouxSys',
        tagline: {
            pt: 'ERP desktop offline em uso diário — evoluído até a v1.18.0 com fronteira IPC Zod, 76 suítes e Playwright no Electron.',
            en: 'Offline-first desktop ERP in daily use — evolved through v1.18.0 with Zod IPC contracts, 76 test files, and Electron Playwright E2E.',
        },
        summary: {
            pt: 'Sistema de gestão completo (produtos, variações, insumos, calculadora de precificação, vendas, feiras e caixa) construído para substituir planilhas dispersas em um negócio real de bijuterias.',
            en: 'Complete desktop management suite (products, variants, raw materials, pricing calculator, sales, craft fairs, and cashflow) built to replace fragmented spreadsheets for a real jewelry business.',
        },
        role: { pt: 'Engenheiro Fullstack & QA', en: 'Fullstack & QA Engineer' },
        period: { pt: '2026 · Em produção diária (v1.18.0)', en: '2026 · Daily production (v1.18.0)' },
        status: { pt: 'Em produção · 325 commits · Open source', en: 'In production · 325 commits · Open source' },
        visibility: 'public',
        github: 'https://github.com/JulianoMRA/VanBijouxSys',
        liveUrl: null,
        accentColor: '#7B3451',
        frameType: 'desktop',
        coverLight: '/projects/vanbijoux-painel.png',
        coverDark: '/projects/vanbijoux-painel.png',
        coverAlt: {
            pt: 'Dashboard Visão do Mês do ERP desktop VanBijouxSys mostrando faturamento, lucro, margem e vendas por canal',
            en: 'VanBijouxSys desktop ERP Monthly Dashboard showing revenue, profit, margin, and sales channels',
        },
        metrics: [
            { value: 'v1.18', label: { pt: 'em uso diário real', en: 'in daily real use' } },
            { value: '76', label: { pt: 'arquivos de teste', en: 'test files' } },
            { value: '8', label: { pt: 'módulos integrados', en: 'integrated modules' } },
            { value: 'Zod', label: { pt: 'validação total de IPC', en: 'full IPC validation' } },
        ],
        tags: ['Electron 44', 'React 18', 'TypeScript', 'SQLite', 'Drizzle ORM', 'Zod', 'Vitest', 'Playwright'],
        story: {
            overview: {
                pt: [
                    'Construído para uma usuária real que administrava estoque de peças e insumos, precificação, vendas em feiras e caixa em planilhas separadas — exigindo funcionamento 100% offline no Windows, instalador simples e atualização automática.',
                    'Ao longo de 18 versões menores e 325 commits, o sistema amadureceu sob feedback contínuo de produção: ganhou refatoração visual editorial, pagamentos parciais (a receber), backup com rotação e validação estrita em todas as fronteiras.',
                ],
                en: [
                    'Built for a real small-business owner managing jewelry inventory, raw materials, pricing formulas, craft fairs, and cashflow across separate spreadsheets — requiring 100% offline Windows execution, clean installation, and auto-updates.',
                    'Across 18 minor releases and 325 commits shaped by daily production feedback, the ERP matured with an editorial visual redesign, partial accounts-receivable tracking, rotating backups, and strict boundary validation.',
                ],
            },
            qaHighlights: {
                pt: [
                    {
                        title: 'Duas frentes no Vitest + E2E no Electron real',
                        body: '76 arquivos de teste divididos entre regras de domínio/repositórios (rodando SQL real sobre sql.js em memória), testes de interface em jsdom com Testing Library e fluxos críticos E2E abrindo o Electron empacotado com Playwright.',
                    },
                    {
                        title: 'Integridade transacional de estoque e precificação',
                        body: 'Cobertura rigorosa da fórmula de precificação, dedução proporcional de insumos por variação, restauração transacional em cancelamentos e consistência entre pagamentos parciais e fluxo de caixa.',
                    },
                    {
                        title: 'Fronteira IPC blindada com Zod e SQL parametrizado',
                        body: 'Todo payload que cruza renderer → main process passa por schemas Zod centralizados, preload sandboxed via contextBridge e tradução padronizada de erros técnicos para mensagens claras à usuária.',
                    },
                    {
                        title: 'Smoke visual automatizado por release',
                        body: 'Script dedicado semeia um cenário representativo pelo próprio IPC em pasta temporária e captura todas as 7 telas do app verificando zero erros de console ou página antes do empacotamento NSIS.',
                    },
                ],
                en: [
                    {
                        title: 'Dual Vitest projects + real Electron E2E',
                        body: '76 test files split across domain/repository logic (real SQL via in-memory sql.js), UI component tests in jsdom with Testing Library, and end-to-end Playwright flows launching the compiled Electron binary.',
                    },
                    {
                        title: 'Transactional inventory and pricing integrity',
                        body: 'Thorough coverage of pricing formulas, proportional raw-material deduction per variant, transactional stock restoration on cancellations, and reconciliation between partial payments and cashflow.',
                    },
                    {
                        title: 'Hardened IPC boundary with Zod & parameterized SQL',
                        body: 'Every payload crossing renderer → main passes through shared Zod schemas, a sandboxed contextBridge preload, and standardized error mapping that translates low-level faults into clear user feedback.',
                    },
                    {
                        title: 'Automated visual smoke suite per release',
                        body: 'A dedicated capture script seeds realistic data through window.api into an isolated temp folder and photographs all 7 screens while asserting zero console or page errors prior to NSIS packaging.',
                    },
                ],
            },
            architecture: {
                pt: [
                    'Electron 44 + electron-vite + React 18 + TypeScript + Tailwind + Recharts; persistência local síncrona com better-sqlite3 e Drizzle ORM com migrations automáticas.',
                    'Distribuição Windows via electron-builder (NSIS) com atualizações automáticas via electron-updater sobre GitHub Releases e auditoria de logs via electron-log.',
                ],
                en: [
                    'Electron 44 + electron-vite + React 18 + TypeScript + Tailwind + Recharts; local synchronous persistence with better-sqlite3 and Drizzle ORM with automated migrations.',
                    'Windows NSIS distribution via electron-builder, automatic updates via electron-updater against GitHub Releases, and structured diagnostics via electron-log.',
                ],
            },
        },
        gallery: [
            {
                srcLight: '/projects/vanbijoux-painel.png',
                srcDark: '/projects/vanbijoux-painel.png',
                caption: {
                    pt: 'Painel analítico (v1.18.0) — faturamento, lucro líquido, margem, alertas de estoque baixo e desempenho por canal.',
                    en: 'Analytics dashboard (v1.18.0) — revenue, net profit, margin, low-stock alerts, and sales channel breakdown.',
                },
            },
            {
                srcLight: '/projects/vanbijoux-vendas.png',
                srcDark: '/projects/vanbijoux-vendas.png',
                caption: {
                    pt: 'Gestão de Vendas — filtros por canal (Feira, WhatsApp, Instagram), taxas e controle de pagamentos parciais.',
                    en: 'Sales management — channel filters (Fair, WhatsApp, Instagram), payment fees, and partial receivables tracking.',
                },
            },
            {
                srcLight: '/projects/vanbijoux-precificacao.png',
                srcDark: '/projects/vanbijoux-precificacao.png',
                caption: {
                    pt: 'Calculadora de Precificação — composição automática por insumo, mão de obra, margem e aplicação direta na variação.',
                    en: 'Pricing calculator — automatic composition from materials, labor, and margin, applied directly to product variants.',
                },
            },
        ],
    },
    {
        slug: 'financas-sync',
        featured: true,
        year: '2026',
        version: 'Python 3.11+',
        category: { pt: 'CLI · Open Finance & Automação', en: 'CLI · Open Finance & Automation' },
        title: 'financas-sync',
        tagline: {
            pt: 'CLI em Python conectada ao Open Finance com reconciliação de faturas, projeções e 25 suítes em pytest.',
            en: 'Python CLI powered by Open Finance with credit-card statement reconciliation, forecasting, and 25 pytest suites.',
        },
        summary: {
            pt: 'Motor financeiro local sem lançamento manual: sincroniza bancos via Meu Pluggy para SQLite, cruza extratos reais com planejamento em TOML, gera saídas em terminal Rich e integra-se por JSON ao Obsidian e Claude Code.',
            en: 'Zero-manual-entry personal finance engine: syncs bank accounts via Open Finance (Meu Pluggy) into local SQLite, reconciles real statements against TOML plans, renders Rich CLI dashboards, and outputs deterministic JSON for Obsidian and Claude Code.',
        },
        role: { pt: 'Criador & Engenheiro Python / QA', en: 'Creator & Python / QA Engineer' },
        period: { pt: 'Nov — Dez 2026', en: 'Nov — Dec 2026' },
        status: { pt: 'Em uso diário · Repositório privado', en: 'Daily use · Private repository' },
        visibility: 'private',
        github: null,
        liveUrl: null,
        accentColor: '#3D7A68',
        frameType: 'terminal',
        coverLight: '/projects/financas-painel.png',
        coverDark: '/projects/financas-painel.png',
        coverAlt: {
            pt: 'Saída de terminal Rich do comando financas painel com dados fictícios de demonstração mostrando saldo livre, agenda e limites por categoria',
            en: 'Rich CLI output of the financas painel command with synthetic demo data showing free cashflow, upcoming agenda, and category limits',
        },
        metrics: [
            { value: '25', label: { pt: 'suítes de teste pytest', en: 'pytest test suites' } },
            { value: '1', label: { pt: 'dependência externa (Rich)', en: 'runtime dependency (Rich)' } },
            { value: 'SQLite', label: { pt: 'fonte única + sync 6h', en: 'local store + 6h sync' } },
            { value: '--json', label: { pt: 'contrato p/ IA sem chute', en: 'deterministic AI contract' } },
        ],
        tags: ['Python 3.11+', 'pytest', 'SQLite', 'Open Finance (Pluggy)', 'Rich', 'TOML', 'CLI'],
        story: {
            overview: {
                pt: [
                    'Nascida dentro do meu sistema pessoal de organização (Obsidian + Claude Code), a ferramenta resolve uma falha clássica de controle financeiro: lançar gastos na mão sempre atrasa ou erra, enquanto o banco já registra cada transação.',
                    'A arquitetura separa estritamente fatos e intenções: o Open Finance traz o que aconteceu; arquivos TOML declaram o plano; e o motor Python cruza os dois de forma determinística para responder quanto ainda dá para gastar no mês, como ficam as faturas e se uma parcela cabe no fluxo.',
                ],
                en: [
                    'Born inside my personal knowledge workflow (Obsidian + Claude Code), this CLI eliminates the root cause of broken personal finance tracking: manual expense entry always drifts, whereas banks already hold the ground truth.',
                    'The design separates facts from plans: Open Finance supplies real bank activity, TOML files hold planned cashflows and budgets, and the Python core deterministically reconciles both to answer how much can still be spent, how card bills close, and whether an installment fits future months.',
                ],
            },
            qaHighlights: {
                pt: [
                    {
                        title: '25 arquivos de teste em pytest cobrindo casos de borda bancários',
                        body: 'Cobertura dedicada a sinais invertidos da API, conversão de compras internacionais, dedução de parcelas futuras não enviadas pelo banco, reconciliação por billId contra o total fechado e virada de mês.',
                    },
                    {
                        title: 'Zero alucinação matemática em assistentes de IA',
                        body: 'Todo comando expõe saída --json estruturada para que o Claude Code responda perguntas financeiras exclusivamente a partir de números calculados e testados no código Python — nunca por conta de cabeça.',
                    },
                    {
                        title: 'Princípio de "nada é pago por suposição"',
                        body: 'Itens planejados só viram realizados quando a transação real correspondente aparece; uma única transação nunca quita dois itens por acidente, evitando falsos positivos silenciosos no saldo.',
                    },
                    {
                        title: 'Resiliência de rede e validação acumulada',
                        body: 'Cliente HTTP próprio sobre urllib com paginação por cursor e retry em 429/5xx, e validador de TOML que reporta todos os erros de configuração de uma só vez indicando arquivo e item.',
                    },
                ],
                en: [
                    {
                        title: '25 pytest suites covering real banking edge cases',
                        body: 'Dedicated tests for inverted API signs, FX conversions on international purchases, inferring future installments omitted by banks, billId statement reconciliation against bank totals, and month-boundary rollovers.',
                    },
                    {
                        title: 'Zero arithmetic hallucination for AI assistants',
                        body: 'Every command supports deterministic --json output so Claude Code answers financial questions strictly from verified Python computations — never mental arithmetic.',
                    },
                    {
                        title: '"Nothing paid by assumption" invariant',
                        body: 'Planned bills only flip to realized when matching bank transactions arrive, and a single payment cannot silently clear two planned obligations.',
                    },
                    {
                        title: 'Network resilience & aggregated config validation',
                        body: 'Standard-library HTTP client with cursor pagination and automatic retry on 429/5xx, plus a TOML validator that surfaces every configuration error in one pass with file and item context.',
                    },
                ],
            },
            architecture: {
                pt: [
                    'Python 3.11+ minimalista: apenas Rich como dependência de execução (cliente HTTP sobre urllib e SQLite nativo com migrações automáticas e coluna raw preservando o JSON bruto de cada transação).',
                    'Sincronização agendada a cada 6h em background; todos os comandos de leitura (painel, faturas, fluxo, projeção, simulação) operam offline instantaneamente contra o SQLite local.',
                ],
                en: [
                    'Minimalist Python 3.11+ design with only Rich as a runtime dependency (standard-library urllib client and native SQLite with automatic schema migrations and raw JSON preservation).',
                    'Background sync scheduled every 6 hours; all read commands (dashboard, bills, cashflow, projection, simulation) execute instantaneously offline against local SQLite.',
                ],
            },
        },
        gallery: [
            {
                srcLight: '/projects/financas-painel.png',
                srcDark: '/projects/financas-painel.png',
                caption: {
                    pt: 'Comando `financas painel` (dados sintéticos de exemplo) — cálculo do livre real, agenda de vencimentos e barras de limite por categoria.',
                    en: '`financas painel` output (synthetic demo dataset) — true spendable margin, upcoming schedule, and category usage bars.',
                },
            },
            {
                srcLight: '/projects/financas-projecao.png',
                srcDark: '/projects/financas-projecao.png',
                caption: {
                    pt: 'Comando `financas projecao --meses 4` (dados de exemplo) — projeção mês a mês destacando o ponto mais apertado de caixa.',
                    en: '`financas projecao --meses 4` (demo data) — month-by-month forecast highlighting the tightest cashflow point.',
                },
            },
        ],
    },
    {
        slug: 'vanessa-izaias',
        featured: false,
        year: '2026',
        version: 'Produção',
        category: { pt: 'Web · Landing Page & Conversão', en: 'Web · Landing Page & Conversion' },
        title: { pt: 'Vanessa Izaias — Psicóloga', en: 'Vanessa Izaias — Psychologist' },
        tagline: {
            pt: 'Site institucional em produção com tipografia acolhedora, SEO estruturado (JSON-LD) e rastreamento de conversão no Google Ads.',
            en: 'Production clinical landing page with calm editorial typography, structured JSON-LD SEO, and Google Ads conversion tracking.',
        },
        summary: {
            pt: 'Landing page estática construída sob medida para atendimento psicológico presencial e online — focada em clareza, acolhimento visual, carregamento instantâneo e mensuração real de contatos via WhatsApp.',
            en: 'Bespoke static landing page for an online and in-person psychology practice — engineered for visual calm, instant load speed, and accurate WhatsApp conversion tracking.',
        },
        role: { pt: 'Design, Desenvolvimento & Analytics', en: 'Design, Development & Analytics' },
        period: { pt: 'Jul 2026', en: 'Jul 2026' },
        status: { pt: 'No ar · Vercel', en: 'Live · Vercel' },
        visibility: 'public',
        github: 'https://github.com/JulianoMRA/vanessa-izaias-site',
        liveUrl: 'https://vanessa-izaias-site.vercel.app/',
        accentColor: '#50644B',
        frameType: 'browser',
        coverLight: '/projects/vanessa-desktop.png',
        coverDark: '/projects/vanessa-desktop.png',
        coverAlt: {
            pt: 'Landing page da psicóloga Vanessa Izaias com retrato editorial, tipografia serifada e botão de contato pelo WhatsApp',
            en: 'Landing page for psychologist Vanessa Izaias featuring an editorial portrait, serif typography, and WhatsApp CTA',
        },
        metrics: [
            { value: '0 KB', label: { pt: 'overhead de framework', en: 'framework overhead' } },
            { value: 'Ads', label: { pt: 'conversão WhatsApp ativa', en: 'WhatsApp conversion tracking' } },
            { value: 'SEO', label: { pt: 'JSON-LD + OpenGraph', en: 'JSON-LD + OpenGraph' } },
        ],
        tags: ['HTML5', 'CSS3', 'JavaScript', 'SEO / JSON-LD', 'Google Ads', 'Vercel'],
        story: {
            overview: {
                pt: [
                    'Projeto real construído para a prática clínica da psicóloga Vanessa Izaias (CRP 11/24300), com foco em receber tráfego qualificado de campanhas do Google Ads e transformar visitas em conversas no WhatsApp sem fricção.',
                    'A escolha por HTML, CSS e JavaScript puros sem framework garantiu carregamento imediato em conexões móveis, leitura confortável e manutenção simples.',
                ],
                en: [
                    'Real production site created for psychologist Vanessa Izaias (CRP 11/24300), built to receive paid Google Ads traffic and convert visitors into frictionless WhatsApp conversations.',
                    'Choosing pure HTML, CSS, and vanilla JavaScript eliminated framework overhead, ensuring instant mobile loads, calm readability, and straightforward maintenance.',
                ],
            },
            qaHighlights: {
                pt: [
                    {
                        title: 'Validação ponta a ponta de conversão Google Ads',
                        body: 'Implementação e verificação dos rótulos exatos de evento de clique no WhatsApp para garantir atribuição confiável das campanhas pagas.',
                    },
                    {
                        title: 'SEO técnico e metadados sociais completos',
                        body: 'Schema.org estruturado (`@type: Psychologist`), OpenGraph, imagens WebP otimizadas e FAQ voltado às dúvidas reais de pacientes.',
                    },
                ],
                en: [
                    {
                        title: 'End-to-end Google Ads conversion verification',
                        body: 'Configured and verified exact WhatsApp click conversion labels so paid acquisition campaigns attribute leads accurately.',
                    },
                    {
                        title: 'Technical SEO & social metadata',
                        body: 'Structured Schema.org (`@type: Psychologist`), OpenGraph metadata, optimized WebP portraits, and an FAQ addressing real patient questions.',
                    },
                ],
            },
            architecture: {
                pt: [
                    'Site estático responsivo com tipografia Lora + Karla, paleta serena de alta legibilidade e deploy contínuo na Vercel.',
                ],
                en: [
                    'Responsive static site pairing Lora + Karla typography, a calm high-legibility palette, and continuous Vercel deployment.',
                ],
            },
        },
        gallery: [
            {
                srcLight: '/projects/vanessa-desktop.png',
                srcDark: '/projects/vanessa-desktop.png',
                caption: {
                    pt: 'Hero e seção introdutória da landing page em produção.',
                    en: 'Hero and introductory section of the live landing page.',
                },
            },
        ],
    },
    {
        slug: 'portfolio',
        featured: false,
        year: '2026',
        version: 'v2.0',
        category: { pt: 'Web · Design & QA Aplicado', en: 'Web · Design & Applied QA' },
        title: { pt: 'Este Portfólio', en: 'This Portfolio' },
        tagline: {
            pt: 'Redesign autoral em "Editorial de Precisão" com Light/Dark cinematográfico, PT/EN e verificação real via Vitest + Playwright + axe-core.',
            en: 'Bespoke "Editorial Precision" redesign with circular Light/Dark transitions, PT/EN i18n, and real Vitest + Playwright + axe-core verification.',
        },
        summary: {
            pt: 'Em vez de exibir badges decorativos de qualidade, este próprio site é verificado por suítes reais: testes de componentes e traduções no Vitest, navegação E2E em desktop e mobile no Playwright e auditoria WCAG automatizada com axe-core.',
            en: 'Instead of decorative test badges, this site is verified by real suites: Vitest component and translation parity tests, desktop & mobile Playwright E2E flows, and automated WCAG audits via axe-core.',
        },
        role: { pt: 'Design, Engenharia & QA', en: 'Design, Engineering & QA' },
        period: { pt: 'Dez 2026', en: 'Dec 2026' },
        status: { pt: 'Em evolução · Open source', en: 'Active · Open source' },
        visibility: 'public',
        github: 'https://github.com/JulianoMRA/portfolio',
        liveUrl: null,
        accentColor: '#1B5E42',
        frameType: 'colophon',
        coverLight: null,
        coverDark: null,
        coverAlt: {
            pt: 'Arquitetura e estratégia de qualidade do próprio portfólio de Juliano Alencar',
            en: 'Architecture and QA verification strategy of Juliano Alencar’s portfolio',
        },
        metrics: [
            { value: 'Vitest', label: { pt: 'paridade PT/EN e UI', en: 'PT/EN parity & UI tests' } },
            { value: 'E2E', label: { pt: 'rotas, tema e idioma', en: 'routes, theme & i18n' } },
            { value: 'axe', label: { pt: 'WCAG AA claro e escuro', en: 'WCAG AA light & dark' } },
        ],
        tags: ['React 19', 'Vite 7', 'Motion', 'React Router', 'Vitest', 'Playwright', 'axe-core'],
        story: {
            overview: {
                pt: [
                    'A versão anterior do portfólio seguia uma estética genérica de terminal que não refletia mais o nível dos projetos nem falava bem com visitantes fora da bolha técnica.',
                    'Este redesign adota uma linguagem editorial madura — papel quente e grafite no modo claro, carvão orgânico no modo escuro, transição circular via View Transitions API, animações coreografadas em Motion e páginas dedicadas para cada estudo de caso.',
                ],
                en: [
                    'The previous portfolio leaned on a generic terminal aesthetic that no longer reflected my engineering depth nor resonated with non-technical visitors.',
                    'This redesign introduces a mature editorial language — warm paper and charcoal in light mode, organic obsidian in dark mode, circular View Transitions theme switching, choreographed Motion animations, and dedicated Case Study routes.',
                ],
            },
            qaHighlights: {
                pt: [
                    {
                        title: 'Teste de paridade de traduções PT ↔ EN',
                        body: 'Testes unitários em Vitest percorrem recursivamente todas as chaves de idioma e objetos de projetos garantindo que nenhuma string fique sem contrapartida em português ou inglês.',
                    },
                    {
                        title: 'E2E de navegação, tema e responsividade',
                        body: 'Playwright verifica alternância Light/Dark com persistência em localStorage, troca de idioma ao vivo, abertura de todos os estudos de caso e ausência de overflow horizontal no desktop e no celular.',
                    },
                    {
                        title: 'Auditoria automatizada de acessibilidade (axe-core)',
                        body: 'Tanto o modo claro quanto o modo escuro passam por varredura axe-core garantindo contraste WCAG AA, landmarks semânticos, skip-link de teclado e respeito a prefers-reduced-motion.',
                    },
                ],
                en: [
                    {
                        title: 'PT ↔ EN translation parity tests',
                        body: 'Vitest unit tests recursively traverse every UI translation tree and project record to ensure zero missing keys across Portuguese and English.',
                    },
                    {
                        title: 'End-to-end routing, theme, and responsive checks',
                        body: 'Playwright validates Light/Dark persistence via localStorage, live language switching, every Case Study route, and zero horizontal overflow on desktop and mobile.',
                    },
                    {
                        title: 'Automated accessibility audit (axe-core)',
                        body: 'Both light and dark themes run through axe-core verifying WCAG AA color contrast, semantic landmarks, keyboard skip-links, and prefers-reduced-motion compliance.',
                    },
                ],
            },
            architecture: {
                pt: [
                    'React 19 + Vite 7 + React Router v7 + Motion, CSS modular com design tokens semânticos e fallback SPA configurado na Vercel para URLs limpas de cada projeto.',
                ],
                en: [
                    'React 19 + Vite 7 + React Router v7 + Motion, modular CSS with semantic design tokens, and Vercel SPA rewrites for clean shareable project URLs.',
                ],
            },
        },
        gallery: [],
    },
]

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured)
export const MORE_PROJECTS = PROJECTS.filter((p) => !p.featured)
export const getProjectBySlug = (slug) => PROJECTS.find((p) => p.slug === slug)
