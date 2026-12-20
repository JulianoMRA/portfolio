import { findEditorialViolations, validateSpecAgainstVault } from '../../vault/schema.mjs'

const LABELS = {
    pt: {
        summary: 'Resumo Profissional',
        experience: 'Experiência Profissional',
        projectsQa: 'Projetos de Qualidade & Engenharia de Software',
        projectsDev: 'Projetos de Engenharia de Software',
        skills: 'Habilidades Técnicas & Idiomas',
        languagesLabel: 'Idiomas',
        educationCerts: 'Formação & Certificações',
        leadership: 'Liderança & Atividades Acadêmicas',
        portfolioLabel: 'Portfólio',
        linkCode: 'Código / Demo',
    },
    en: {
        summary: 'Professional Summary',
        experience: 'Professional Experience',
        projectsQa: 'Quality & Software Engineering Projects',
        projectsDev: 'Software Engineering Projects',
        skills: 'Technical Skills & Languages',
        languagesLabel: 'Languages',
        educationCerts: 'Education & Certifications',
        leadership: 'Leadership & Academic Activities',
        portfolioLabel: 'Portfolio',
        linkCode: 'Code / Live',
    },
}

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;')
}

function cleanUrlDisplay(url) {
    return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
}

export function resolveResumeModel(rawSpec, vault, options = {}) {
    const spec = validateSpecAgainstVault(rawSpec, vault)
    const { lang, lens } = spec
    const labels = LABELS[lang]
    const matchedTags = new Set()

    const phone = options.phone ? String(options.phone).trim() : ''
    if (phone) {
        const phoneViolations = findEditorialViolations(phone, 'options.phone', true)
        if (phoneViolations.length > 0) {
            throw new Error(phoneViolations.join('\n'))
        }
    }

    const expMap = new Map(vault.experiences.map((e) => [e.id, e]))
    const experiences = spec.experiences.map((item) => {
        const exp = expMap.get(item.id)
        const bulletMap = new Map(exp.bullets.map((b) => [b.id, b]))
        const bullets = item.bulletIds.map((bId) => {
            const b = bulletMap.get(bId)
            b.tags.forEach((tag) => matchedTags.add(tag))
            return b.text[lang]
        })
        const orgText = exp.project
            ? `${exp.organization[lang]} · ${exp.project[lang]}`
            : exp.organization[lang]

        return {
            id: exp.id,
            role: exp.role[lang],
            period: exp.period[lang],
            organization: orgText,
            location: exp.location[lang],
            bullets,
        }
    })

    const leadership = (spec.leadership || []).map((item) => {
        const exp = expMap.get(item.id)
        const bulletMap = new Map(exp.bullets.map((b) => [b.id, b]))
        const bullets = item.bulletIds.map((bId) => {
            const b = bulletMap.get(bId)
            b.tags.forEach((tag) => matchedTags.add(tag))
            return b.text[lang]
        })
        return {
            id: exp.id,
            role: exp.role[lang],
            organization: exp.organization[lang],
            period: exp.period[lang],
            bullets,
        }
    })

    const projMap = new Map(vault.projects.map((p) => [p.slug, p]))
    const projects = spec.projects.map((item) => {
        const proj = projMap.get(item.slug)
        const bulletMap = new Map(proj.cvBullets.map((b) => [b.id, b]))
        const bullets = item.bulletIds.map((bId) => {
            const b = bulletMap.get(bId)
            b.tags.forEach((tag) => matchedTags.add(tag))
            return b.text[lang]
        })
        return {
            slug: proj.slug,
            title: proj.cvTitle[lang],
            stack: proj.cvStack,
            period: proj.cvPeriod[lang],
            link: proj.cvLink,
            linkDisplay: proj.cvLink ? cleanUrlDisplay(proj.cvLink) : null,
            bullets,
        }
    })

    const allSkillRows = vault.skills.cvSkillRows[lens]
    const skillRows = spec.skillRowIds
        ? spec.skillRowIds.map((id) => allSkillRows.find((r) => r.id === id))
        : allSkillRows

    const skillLines = skillRows.map((row) => ({
        label: row.label[lang],
        items: row.items[lang],
    }))

    const languagesText = vault.profile.languages
        .map((l) => `${l.name[lang]} (${l.level[lang]})`)
        .join(' · ')

    const credIds = spec.credentialIds || vault.credentials.map((c) => c.id)
    const credMap = new Map(vault.credentials.map((c) => [c.id, c]))
    const credentials = credIds.map((id) => {
        const c = credMap.get(id)
        return {
            id: c.id,
            title: c.title[lang],
            issuer: c.issuer[lang],
            period: c.period[lang],
            note: c.cvNote[lang],
            link: c.link,
        }
    })

    return {
        specId: spec.id,
        lang,
        lens,
        labels,
        fullName: vault.profile.fullName,
        headline: spec.headline || vault.profile.headlines[lens][lang],
        location: vault.profile.shortLocation[lang],
        phone: phone || null,
        email: vault.profile.email,
        linkedinUrl: vault.profile.linkedin,
        linkedinDisplay: cleanUrlDisplay(vault.profile.linkedin),
        githubUrl: vault.profile.github,
        githubDisplay: cleanUrlDisplay(vault.profile.github),
        portfolioUrl: vault.profile.portfolioUrl,
        summary: spec.summary || vault.profile.summaries[lens][lang],
        experiences,
        projectsTitle: lens === 'qa' ? labels.projectsQa : labels.projectsDev,
        projects,
        skillLines,
        languagesText,
        credentials,
        leadership,
        matchedTags: Array.from(matchedTags).sort(),
    }
}

export function renderResumeHtml(model) {
    const contactItems = [
        `<span>${escapeHtml(model.location)}</span>`,
        model.phone ? `<span>${escapeHtml(model.phone)}</span>` : null,
        `<a href="mailto:${escapeHtml(model.email)}">${escapeHtml(model.email)}</a>`,
        `<a href="${escapeHtml(model.linkedinUrl)}">${escapeHtml(model.linkedinDisplay)}</a>`,
        `<a href="${escapeHtml(model.githubUrl)}">${escapeHtml(model.githubDisplay)}</a>`,
        `<a href="${escapeHtml(model.portfolioUrl)}">${escapeHtml(model.labels.portfolioLabel)}</a>`,
    ]
        .filter(Boolean)
        .join(' <span class="sep">|</span> ')

    const experiencesHtml = model.experiences
        .map(
            (exp) => `
        <div class="entry">
            <div class="entry-row">
                <span class="entry-title">${escapeHtml(exp.role)}</span>
                <span class="entry-date">${escapeHtml(exp.period)}</span>
            </div>
            <div class="entry-subrow">
                <span class="entry-org">${escapeHtml(exp.organization)}</span>
                <span class="entry-loc">${escapeHtml(exp.location)}</span>
            </div>
            <ul class="bullets">
                ${exp.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}
            </ul>
        </div>`
        )
        .join('')

    const projectsHtml = model.projects
        .map(
            (proj) => `
        <div class="entry">
            <div class="entry-row">
                <span class="entry-title">
                    ${escapeHtml(proj.title)}${
                        proj.link
                            ? ` <span class="proj-link">(<a href="${escapeHtml(proj.link)}">${escapeHtml(proj.linkDisplay)}</a>)</span>`
                            : ''
                    }
                </span>
                <span class="entry-date">${escapeHtml(proj.period)}</span>
            </div>
            <div class="entry-stack">${escapeHtml(proj.stack)}</div>
            <ul class="bullets">
                ${proj.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}
            </ul>
        </div>`
        )
        .join('')

    const skillsHtml = model.skillLines
        .map(
            (row) =>
                `<div class="skill-line"><strong>${escapeHtml(row.label)}:</strong> ${escapeHtml(row.items)}</div>`
        )
        .join('')

    const credentialsHtml = model.credentials
        .map(
            (c) => `
        <div class="cred-row">
            <div class="cred-main">
                <strong>${escapeHtml(c.title)}</strong> · ${escapeHtml(c.issuer)}${
                    c.id === 'ufc' ? ` <span class="cred-note">(${escapeHtml(c.note)})</span>` : ''
                }
            </div>
            <span class="entry-date">${escapeHtml(c.period)}</span>
        </div>`
        )
        .join('')

    const leadershipHtml =
        model.leadership.length > 0
            ? `
    <section class="cv-section">
        <h2>${escapeHtml(model.labels.leadership)}</h2>
        ${model.leadership
            .map(
                (item) => `
        <div class="lead-entry">
            <div class="entry-row">
                <span class="entry-title">${escapeHtml(item.organization)} · <span class="lead-role">${escapeHtml(item.role)}</span></span>
                <span class="entry-date">${escapeHtml(item.period)}</span>
            </div>
            <p class="lead-bullet">${escapeHtml(item.bullets.join(' '))}</p>
        </div>`
            )
            .join('')}
    </section>`
            : ''

    return `<!DOCTYPE html>
<html lang="${escapeHtml(model.lang)}">
<head>
    <meta charset="UTF-8" />
    <title>${escapeHtml(model.fullName)} - CV</title>
    <style>
        @page {
            size: A4 portrait;
            margin: 8.5mm 11mm;
        }
        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
        }
        html, body {
            font-family: Calibri, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;
            font-size: 9.2pt;
            line-height: 1.25;
            color: #111111;
            background: #ffffff;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
        }
        a {
            color: #111111;
            text-decoration: underline;
            text-underline-offset: 2px;
        }
        .cv-header {
            text-align: center;
            margin-bottom: 4.5pt;
        }
        .cv-header h1 {
            font-size: 16.5pt;
            font-weight: 700;
            letter-spacing: 0.01em;
            line-height: 1.1;
            color: #000000;
        }
        .cv-headline {
            font-size: 9.3pt;
            font-weight: 600;
            color: #222222;
            margin-top: 1.5pt;
        }
        .cv-contact {
            font-size: 8.6pt;
            color: #222222;
            margin-top: 2pt;
        }
        .cv-contact .sep {
            color: #666666;
            margin: 0 2pt;
        }
        .cv-section {
            margin-top: 5.2pt;
        }
        .cv-section h2 {
            font-size: 9.4pt;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: #000000;
            border-bottom: 0.75pt solid #111111;
            padding-bottom: 1pt;
            margin-bottom: 3pt;
        }
        .cv-summary {
            font-size: 9pt;
            line-height: 1.27;
            color: #181818;
        }
        .entry {
            margin-bottom: 3.8pt;
        }
        .entry:last-child {
            margin-bottom: 0;
        }
        .entry-row {
            display: flex;
            justify-content: space-between;
            align-items: baseline;
            gap: 8pt;
        }
        .entry-title {
            font-weight: 700;
            font-size: 9.3pt;
            color: #000000;
        }
        .proj-link {
            font-weight: 400;
            font-size: 8.5pt;
            color: #222222;
        }
        .entry-date {
            font-size: 8.6pt;
            font-weight: 600;
            color: #222222;
            white-space: nowrap;
        }
        .entry-subrow {
            display: flex;
            justify-content: space-between;
            align-items: baseline;
            gap: 8pt;
            font-style: italic;
            font-size: 8.8pt;
            color: #262626;
            margin-bottom: 1pt;
        }
        .entry-stack {
            font-style: italic;
            font-size: 8.5pt;
            color: #2b2b2b;
            margin-bottom: 1pt;
        }
        .bullets {
            padding-left: 11pt;
            margin-top: 0.8pt;
        }
        .bullets li {
            font-size: 8.95pt;
            line-height: 1.24;
            margin-bottom: 1pt;
        }
        .bullets li:last-child {
            margin-bottom: 0;
        }
        .skill-line {
            font-size: 8.85pt;
            line-height: 1.25;
            margin-bottom: 1.3pt;
        }
        .skill-line:last-child {
            margin-bottom: 0;
        }
        .cred-row {
            display: flex;
            justify-content: space-between;
            align-items: baseline;
            gap: 8pt;
            font-size: 8.95pt;
            margin-bottom: 1.4pt;
        }
        .cred-row:last-child {
            margin-bottom: 0;
        }
        .cred-note {
            font-size: 8.4pt;
            color: #333333;
        }
        .lead-entry {
            margin-bottom: 2.4pt;
        }
        .lead-entry:last-child {
            margin-bottom: 0;
        }
        .lead-role {
            font-weight: 400;
            font-style: italic;
        }
        .lead-bullet {
            font-size: 8.75pt;
            line-height: 1.23;
            color: #1f1f1f;
            margin-top: 0.5pt;
        }
    </style>
</head>
<body>
    <header class="cv-header">
        <h1>${escapeHtml(model.fullName)}</h1>
        <div class="cv-headline">${escapeHtml(model.headline)}</div>
        <div class="cv-contact">${contactItems}</div>
    </header>

    <section class="cv-section">
        <h2>${escapeHtml(model.labels.summary)}</h2>
        <p class="cv-summary">${escapeHtml(model.summary)}</p>
    </section>

    <section class="cv-section">
        <h2>${escapeHtml(model.labels.experience)}</h2>
        ${experiencesHtml}
    </section>

    <section class="cv-section">
        <h2>${escapeHtml(model.projectsTitle)}</h2>
        ${projectsHtml}
    </section>

    <section class="cv-section">
        <h2>${escapeHtml(model.labels.skills)}</h2>
        ${skillsHtml}
        <div class="skill-line"><strong>${escapeHtml(model.labels.languagesLabel)}:</strong> ${escapeHtml(model.languagesText)}</div>
    </section>

    <section class="cv-section">
        <h2>${escapeHtml(model.labels.educationCerts)}</h2>
        ${credentialsHtml}
    </section>
    ${leadershipHtml}
</body>
</html>`
}
