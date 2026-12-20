#!/usr/bin/env node
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from '@playwright/test'
import { loadVault } from '../vault/index.mjs'
import { renderResumeHtml, resolveResumeModel } from './cv/template.mjs'

const ROOT_DIR = resolve(dirname(fileURLToPath(import.meta.url)), '..')

function parseArgs(argv) {
    const [command, ...rest] = argv
    const flags = {}
    for (let i = 0; i < rest.length; i += 1) {
        const token = rest[i]
        if (!token.startsWith('--')) continue
        const key = token.slice(2)
        const next = rest[i + 1]
        if (!next || next.startsWith('--')) {
            flags[key] = true
        } else {
            flags[key] = next
            i += 1
        }
    }
    return { command, flags }
}

function readLocalEnvPhone() {
    if (process.env.CV_PHONE && process.env.CV_PHONE.trim()) {
        return process.env.CV_PHONE.trim()
    }
    const envPath = join(ROOT_DIR, '.env.local')
    if (!existsSync(envPath)) return ''
    const raw = readFileSync(envPath, 'utf8')
    for (const line of raw.split(/\r?\n/)) {
        const trimmed = line.trim()
        if (!trimmed || trimmed.startsWith('#')) continue
        const eqIdx = trimmed.indexOf('=')
        if (eqIdx === -1) continue
        const key = trimmed.slice(0, eqIdx).trim()
        if (key !== 'CV_PHONE') continue
        let val = trimmed.slice(eqIdx + 1).trim()
        if (
            (val.startsWith('"') && val.endsWith('"')) ||
            (val.startsWith("'") && val.endsWith("'"))
        ) {
            val = val.slice(1, -1).trim()
        }
        return val
    }
    return ''
}

export async function launchChromium() {
    for (const opts of [{ channel: 'chrome' }, { channel: 'msedge' }, {}]) {
        try {
            return await chromium.launch(opts)
        } catch {
            // try next available Chromium runtime
        }
    }
    throw new Error('Could not launch Chromium (tried chrome, msedge, and bundled playwright chromium).')
}

export function countPdfPages(buffer) {
    const latin = buffer.toString('latin1')
    const pageMatches = latin.match(/\/Type\s*\/Page\b(?!s)/g)
    if (pageMatches && pageMatches.length > 0) {
        return pageMatches.length
    }
    const countMatch = latin.match(/\/Type\s*\/Pages[\s\S]*?\/Count\s+(\d+)/)
    return countMatch ? Number(countMatch[1]) : 0
}

export async function renderSpecToPdf({ browser, spec, vault, outPath, isPrivate = false }) {
    const phone = isPrivate ? readLocalEnvPhone() : ''
    const model = resolveResumeModel(spec, vault, { phone })
    const html = renderResumeHtml(model)

    const page = await browser.newPage()
    try {
        await page.setContent(html, { waitUntil: 'load' })
        await page.emulateMedia({ media: 'print' })

        const pdfBuffer = await page.pdf({
            format: 'A4',
            printBackground: true,
            preferCSSPageSize: true,
        })

        const pages = countPdfPages(pdfBuffer)
        if (pages !== 1) {
            throw new Error(
                `One-page guard failed for spec "${model.specId}": rendered ${pages} pages (must be exactly 1). Shorten summary or reduce selected bullets.`
            )
        }

        const absOut = resolve(outPath)
        mkdirSync(dirname(absOut), { recursive: true })
        writeFileSync(absOut, pdfBuffer)

        return {
            ok: true,
            specId: model.specId,
            lens: model.lens,
            lang: model.lang,
            pages,
            includedPhone: Boolean(model.phone),
            pdfPath: absOut,
            selectedProjects: model.projects.map((p) => p.slug),
            matchedTags: model.matchedTags,
        }
    } finally {
        await page.close()
    }
}

function buildExportContext(vault, lensFilter, langFilter) {
    const langs = langFilter ? [langFilter] : ['pt', 'en']
    const lenses = lensFilter ? [lensFilter] : ['qa', 'dev']

    const pickLang = (obj) => {
        if (!obj || typeof obj !== 'object') return obj
        if (langFilter && langFilter in obj) return obj[langFilter]
        return obj
    }

    return {
        exportedAt: new Date().toISOString().slice(0, 10),
        filters: { lenses, langs },
        profile: {
            fullName: vault.profile.fullName,
            location: pickLang(vault.profile.shortLocation),
            email: vault.profile.email,
            linkedin: vault.profile.linkedin,
            github: vault.profile.github,
            portfolioUrl: vault.profile.portfolioUrl,
            headlines: lensFilter
                ? pickLang(vault.profile.headlines[lensFilter])
                : vault.profile.headlines,
            summaries: lensFilter
                ? pickLang(vault.profile.summaries[lensFilter])
                : vault.profile.summaries,
            languages: vault.profile.languages.map((l) => ({
                id: l.id,
                name: pickLang(l.name),
                level: pickLang(l.level),
            })),
        },
        credentials: vault.credentials.map((c) => ({
            id: c.id,
            title: pickLang(c.title),
            issuer: pickLang(c.issuer),
            period: pickLang(c.period),
            certificateId: c.certificateId || null,
            certified: c.certified,
        })),
        experiences: vault.experiences.map((exp) => ({
            id: exp.id,
            category: exp.category,
            current: exp.current,
            organization: pickLang(exp.organization),
            project: exp.project ? pickLang(exp.project) : null,
            role: pickLang(exp.role),
            period: pickLang(exp.period),
            confidentiality: exp.confidentiality,
            bullets: exp.bullets
                .filter((b) => !lensFilter || b.lenses.includes(lensFilter))
                .map((b) => ({
                    id: b.id,
                    lenses: b.lenses,
                    tags: b.tags,
                    text: pickLang(b.text),
                })),
        })),
        projects: vault.projects.map((p) => ({
            slug: p.slug,
            title: pickLang(p.cvTitle),
            stack: p.cvStack,
            period: pickLang(p.cvPeriod),
            link: p.cvLink,
            bullets: p.cvBullets
                .filter((b) => !lensFilter || b.lenses.includes(lensFilter))
                .map((b) => ({
                    id: b.id,
                    lenses: b.lenses,
                    tags: b.tags,
                    text: pickLang(b.text),
                })),
        })),
        skillRows: lensFilter
            ? vault.skills.cvSkillRows[lensFilter].map((r) => ({
                  id: r.id,
                  label: pickLang(r.label),
                  items: pickLang(r.items),
              }))
            : vault.skills.cvSkillRows,
    }
}

async function main() {
    const { command, flags } = parseArgs(process.argv.slice(2))
    const vault = loadVault()

    if (command === 'export-context') {
        const lens = flags.lens ? String(flags.lens) : null
        const lang = flags.lang ? String(flags.lang) : null
        const payload = buildExportContext(vault, lens, lang)
        process.stdout.write(`${JSON.stringify(payload, null, 2)}\n`)
        return
    }

    if (command === 'render') {
        if (!flags.spec || !flags.out) {
            throw new Error(
                'Usage: node scripts/cv-cli.mjs render --spec <spec.json> --out <output.pdf> [--private] [--json]'
            )
        }
        const rawSpec = JSON.parse(readFileSync(resolve(String(flags.spec)), 'utf8'))
        const browser = await launchChromium()
        try {
            const result = await renderSpecToPdf({
                browser,
                spec: rawSpec,
                vault,
                outPath: String(flags.out),
                isPrivate: Boolean(flags.private),
            })
            if (flags.json) {
                process.stdout.write(`${JSON.stringify(result, null, 2)}\n`)
            } else {
                process.stdout.write(
                    `Generated 1-page PDF [${result.lens}/${result.lang}]: ${result.pdfPath}\n`
                )
            }
        } finally {
            await browser.close()
        }
        return
    }

    if (command === 'build-base') {
        const presets = [
            { preset: 'dev-pt.json', out: join(ROOT_DIR, 'public', 'curriculo-dev-pt.pdf') },
            { preset: 'dev-en.json', out: join(ROOT_DIR, 'public', 'curriculo-dev-en.pdf') },
            { preset: 'qa-pt.json', out: join(ROOT_DIR, 'public', 'curriculo-qa-pt.pdf') },
            { preset: 'qa-en.json', out: join(ROOT_DIR, 'public', 'curriculo-qa-en.pdf') },
        ]

        const browser = await launchChromium()
        const results = []
        try {
            for (const item of presets) {
                const rawSpec = JSON.parse(
                    readFileSync(join(ROOT_DIR, 'vault', 'presets', item.preset), 'utf8')
                )
                const res = await renderSpecToPdf({
                    browser,
                    spec: rawSpec,
                    vault,
                    outPath: item.out,
                    isPrivate: false,
                })
                results.push(res)
            }

            // Legacy alias so any old external link to /curriculo.pdf still serves the fresh Dev PT resume
            copyFileSync(
                join(ROOT_DIR, 'public', 'curriculo-dev-pt.pdf'),
                join(ROOT_DIR, 'public', 'curriculo.pdf')
            )

            if (flags['carreira-dir']) {
                const carreiraDir = resolve(String(flags['carreira-dir']))
                const qaPrivateTargets = [
                    {
                        preset: 'qa-pt.json',
                        out: join(carreiraDir, 'CV_Juliano_Alencar_QA_PT.pdf'),
                    },
                    {
                        preset: 'qa-en.json',
                        out: join(carreiraDir, 'CV_Juliano_Alencar_QA_EN.pdf'),
                    },
                ]
                for (const item of qaPrivateTargets) {
                    const rawSpec = JSON.parse(
                        readFileSync(join(ROOT_DIR, 'vault', 'presets', item.preset), 'utf8')
                    )
                    const res = await renderSpecToPdf({
                        browser,
                        spec: rawSpec,
                        vault,
                        outPath: item.out,
                        isPrivate: true,
                    })
                    results.push(res)
                }
            }
        } finally {
            await browser.close()
        }

        if (flags.json) {
            process.stdout.write(`${JSON.stringify({ ok: true, files: results }, null, 2)}\n`)
        } else {
            for (const r of results) {
                process.stdout.write(
                    `OK [${r.lens}/${r.lang}] (${r.pages}p): ${r.pdfPath}\n`
                )
            }
        }
        return
    }

    throw new Error(
        'Unknown command. Available commands: export-context | render | build-base'
    )
}

const isDirectRun =
    process.argv[1] && resolve(process.argv[1]) === resolve(fileURLToPath(import.meta.url))

if (isDirectRun) {
    main().catch((err) => {
        process.stderr.write(`ERROR: ${err.message}\n`)
        process.exit(1)
    })
}
