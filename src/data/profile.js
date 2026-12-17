export const CONTACT = {
    name: 'Juliano Alencar',
    fullName: 'Juliano Melo Rodrigues Alencar',
    email: 'julianomelorodriguesalencar@gmail.com',
    linkedin: 'https://www.linkedin.com/in/julianomra',
    github: 'https://github.com/JulianoMRA',
    cvPath: '/curriculo.pdf',
    location: { pt: 'Fortaleza, CE — Brasil', en: 'Fortaleza, Brazil' },
}

export const EXPERIENCES = [
    {
        id: 'lsbd',
        current: true,
        organization: {
            pt: 'LSBD — Laboratório de Sistemas e Bancos de Dados (UFC)',
            en: 'LSBD — Systems and Databases Laboratory (UFC)',
        },
        client: 'Lenovo',
        role: {
            pt: 'Analista de Teste / QA',
            en: 'QA / Test Analyst',
        },
        period: {
            pt: 'Mai 2026 — Atual',
            en: 'May 2026 — Present',
        },
        location: { pt: 'Fortaleza, CE · Presencial', en: 'Fortaleza, Brazil · On-site' },
        summary: {
            pt: 'Atuação em garantia de qualidade em projetos industriais de diagnóstico de hardware desenvolvidos para a Lenovo — após contribuições no LDAR (Lenovo Diagnostics for ARM) e LDSC (Lenovo Diagnostics for Smart Collaborations), hoje dedicado integralmente ao LDE (Lenovo Diagnostics Evolution).',
            en: 'Quality assurance on industrial hardware diagnostic software developed for Lenovo — after contributing to LDAR (Lenovo Diagnostics for ARM) and LDSC (Lenovo Diagnostics for Smart Collaborations), currently focused solely on LDE (Lenovo Diagnostics Evolution).',
        },
        highlights: {
            pt: [
                'Elaboro planos e casos de teste funcionais e de regressão com passos autocontidos e granularidade de um comportamento por caso.',
                'Executo ciclos de regressão e testes exploratórios em hardware real ao longo de múltiplas builds, validando aderência à documentação técnica.',
                'Valido, analiso e reporto defeitos no Jira em colaboração direta com desenvolvedores, mantendo rastreabilidade entre requisitos e testes.',
                'Reviso por pares os casos de teste de um time de 5 pessoas em sprints Scrum/Kanban, com documentação 100% em inglês.',
            ],
            en: [
                'Author modular functional and regression test plans and cases with self-contained steps and single-behavior granularity.',
                'Run regression cycles and exploratory testing on real hardware across multiple builds, verifying alignment against technical specs.',
                'Triage, reproduce, and report defects in Jira alongside developers, preserving end-to-end traceability to requirements.',
                'Peer-review test cases across a 5-person team running Scrum/Kanban sprints with documentation written entirely in English.',
            ],
        },
        tags: ['LDE · LDAR · LDSC', 'Jira', 'Confluence', 'Hardware QA', 'Regression', 'Peer Review', 'English'],
    },
    {
        id: 'pet',
        current: false,
        organization: {
            pt: 'PET Computação — UFC',
            en: 'PET Computing — UFC',
        },
        role: {
            pt: 'Bolsista Remunerado · Coordenação de Processos',
            en: 'Paid Fellow · Process Coordination',
        },
        period: {
            pt: 'Jul 2025 — Mai 2026',
            en: 'Jul 2025 — May 2026',
        },
        location: { pt: 'Fortaleza, CE · Híbrido', en: 'Fortaleza, Brazil · Hybrid' },
        summary: {
            pt: 'Programa de Educação Tutorial em Ciência da Computação, unindo ensino, pesquisa, extensão e liderança na definição de critérios objetivos de avaliação.',
            en: 'Tutorial Education Program in Computer Science combining teaching, outreach, and leadership in defining objective evaluation criteria.',
        },
        highlights: {
            pt: [
                'Coordenei o planejamento estratégico do Processo Seletivo 2026, liderando um comitê de 10 membros na definição de cronograma, edital, rubricas e critérios de aceitação.',
                'Coordenei o INCLUDE 2026, evento de acolhimento para ~60 calouros de Ciência da Computação (programação, divulgação e logística).',
                'Co-organizei a Olimpíada Cearense de Informática (736 participantes, 20 escolas) — incluindo elaboração de problemas — e a Semana Acadêmica da Computação (~200 participantes).',
            ],
            en: [
                'Led strategic planning for the 2026 selection process, coordinating a 10-member committee on schedule, guidelines, and evaluation rubrics.',
                'Coordinated INCLUDE 2026, an onboarding event for ~60 Computer Science freshmen covering schedule, outreach, and logistics.',
                'Co-organized the Ceará Informatics Olympiad (736 participants, 20 schools) — including authoring programming problems — and the Computing Academic Week (~200 participants).',
            ],
        },
        tags: ['Leadership', 'Evaluation Rubrics', 'Process Quality', 'Event Ops'],
    },
    {
        id: 'ceos',
        current: false,
        organization: {
            pt: 'Ceos Jr. — Empresa Júnior da Computação (UFC)',
            en: 'Ceos Jr. — UFC Computing Junior Enterprise',
        },
        role: {
            pt: 'Assessor Comercial & Trainee',
            en: 'Commercial Advisor & Trainee',
        },
        period: {
            pt: 'Mai 2024 — Mai 2025',
            en: 'May 2024 — May 2025',
        },
        location: { pt: 'Fortaleza, CE · Híbrido', en: 'Fortaleza, Brazil · Hybrid' },
        summary: {
            pt: 'Atuação na ponte entre clientes, necessidades de negócio e time técnico — vivência que moldou minha escuta de produto e comunicação com stakeholders.',
            en: 'Worked at the bridge between clients, business goals, and engineering teams — shaping how I communicate risk and product expectations.',
        },
        highlights: {
            pt: [
                'Conduzi o ciclo comercial completo de serviços de software (prospecção, diagnóstico, proposta e fechamento), fechando 2 contratos no período.',
                'Construí dashboards e relatórios mensais de desempenho comercial e gerenciei demandas com Scrum e Kanban junto aos times técnicos.',
            ],
            en: [
                'Led the full sales cycle for software services (prospecting, discovery, proposals, and closing), securing 2 contracts.',
                'Built monthly commercial performance dashboards and managed cross-team workflows with Scrum and Kanban.',
            ],
        },
        tags: ['Scrum / Kanban', 'Stakeholder Alignment', 'Discovery', 'Dashboards'],
    },
]

export const PILLARS = [
    {
        id: 'strategy',
        icon: 'compass',
        title: {
            pt: 'Estratégia & Processo de QA',
            en: 'QA Strategy & Process',
        },
        description: {
            pt: 'Casos de teste modulares, planos orientados a risco, análise de causa-raiz, revisão por pares e documentação viva em inglês (Jira e Confluence).',
            en: 'Modular test cases, risk-based test plans, root-cause bug analysis, peer reviews, and living English documentation in Jira and Confluence.',
        },
        items: {
            pt: ['Planos & Casos de Teste', 'Regressão & Exploratório', 'Testes em Hardware Real', 'Documentação & Peer Review'],
            en: ['Test Plans & Design', 'Regression & Exploratory', 'Real Hardware Validation', 'Documentation & Peer Review'],
        },
    },
    {
        id: 'automation',
        icon: 'shield',
        title: {
            pt: 'Automação & Verificação Profunda',
            en: 'Automation & Deep Verification',
        },
        description: {
            pt: 'Pirâmide de testes completa sem números cosméticos: unidade, integração sobre banco em memória, E2E real no navegador/Electron, acessibilidade WCAG e mutação.',
            en: 'Full testing pyramid without vanity numbers: unit, in-memory DB integration, real browser/Electron E2E, WCAG accessibility, and mutation testing.',
        },
        items: {
            pt: ['Playwright E2E (Web & Electron)', 'Vitest & pytest', 'Stryker Mutation Testing', 'axe-core WCAG & Smoke Visual'],
            en: ['Playwright E2E (Web & Electron)', 'Vitest & pytest', 'Stryker Mutation Testing', 'axe-core WCAG & Visual Smoke'],
        },
    },
    {
        id: 'engineering',
        icon: 'layers',
        title: {
            pt: 'Engenharia de Software & Produto',
            en: 'Software & Product Engineering',
        },
        description: {
            pt: 'Desenvolvimento fullstack e desktop com fronteiras tipadas (TypeScript strict, Zod, Drizzle ORM), CI/CD com gates reais e interfaces pensadas para quem usa.',
            en: 'Fullstack and desktop engineering with strict boundaries (TypeScript strict, Zod, Drizzle ORM), gated CI/CD pipelines, and thoughtful interfaces.',
        },
        items: {
            pt: ['TypeScript · React · Next.js', 'Electron · Node.js · Python', 'SQLite · PostgreSQL · Drizzle', 'GitHub Actions · Husky · CI'],
            en: ['TypeScript · React · Next.js', 'Electron · Node.js · Python', 'SQLite · PostgreSQL · Drizzle', 'GitHub Actions · Husky · CI'],
        },
    },
]

export const TOOLBOX = [
    {
        group: { pt: 'Qualidade & Automação', en: 'Quality & Automation' },
        items: ['Playwright', 'Vitest', 'pytest', 'Stryker', 'axe-core', 'Testing Library', 'Jira', 'Confluence'],
    },
    {
        group: { pt: 'Linguagens & Dados', en: 'Languages & Data' },
        items: ['TypeScript', 'JavaScript', 'Python', 'Java', 'SQL', 'PostgreSQL', 'SQLite', 'Drizzle ORM', 'Zod'],
    },
    {
        group: { pt: 'Plataformas & Entrega', en: 'Platforms & Delivery' },
        items: ['React', 'Next.js', 'Electron', 'Node.js', 'Git & GitHub Actions', 'Artifactory', 'Docker', 'Scrum / Kanban'],
    },
]

export const CREDENTIALS = [
    {
        id: 'ufc',
        kind: { pt: 'Graduação', en: 'Degree' },
        title: {
            pt: 'Bacharelado em Ciência da Computação',
            en: 'B.Sc. in Computer Science',
        },
        issuer: {
            pt: 'Universidade Federal do Ceará (UFC)',
            en: 'Federal University of Ceará (UFC)',
        },
        period: {
            pt: '2024 — 2027 (previsto) · 6º semestre',
            en: '2024 — 2027 (expected) · 6th semester',
        },
        status: 'active',
    },
    {
        id: 'istqb-ctfl',
        kind: { pt: 'Certificação', en: 'Certification' },
        title: {
            pt: 'ISTQB® Certified Tester Foundation Level (CTFL v4.0)',
            en: 'ISTQB® Certified Tester Foundation Level (CTFL v4.0)',
        },
        issuer: {
            pt: 'BSTQB / ISTQB',
            en: 'BSTQB / ISTQB',
        },
        period: {
            pt: 'Dez 2026',
            en: 'Dec 2026',
        },
        // Flip `certified` to `true` after passing Monday's exam!
        certified: false,
        status: 'upcoming',
    },
    {
        id: 'cs50w',
        kind: { pt: 'Curso', en: 'Course' },
        title: {
            pt: 'CS50W — Web Programming with Python and JavaScript',
            en: 'CS50W — Web Programming with Python and JavaScript',
        },
        issuer: {
            pt: 'HarvardX',
            en: 'HarvardX',
        },
        period: { pt: '2025', en: '2025' },
        status: 'completed',
        link: 'https://github.com/JulianoMRA/CS50-s-Web-Programming-with-Python-and-JavaScript',
    },
]
