import { UI } from '../data/ui'
import { PROJECTS } from '../data/projects'
import { CREDENTIALS, EXPERIENCES, PILLARS, TOOLBOX } from '../data/profile'
import { findEditorialViolations } from '../../vault/schema.mjs'

function collectKeys(obj, prefix = '') {
    return Object.entries(obj).flatMap(([key, value]) => {
        const path = prefix ? `${prefix}.${key}` : key
        if (value && typeof value === 'object' && !Array.isArray(value)) {
            return collectKeys(value, path)
        }
        return [path]
    })
}

function assertLocalized(node, label) {
    if (node && typeof node === 'object' && !Array.isArray(node)) {
        if ('pt' in node || 'en' in node) {
            expect(node.pt, `${label} missing pt`).toBeTruthy()
            expect(node.en, `${label} missing en`).toBeTruthy()
            return
        }
        Object.entries(node).forEach(([k, v]) => assertLocalized(v, `${label}.${k}`))
    }
}

describe('i18n parity & data integrity', () => {
    it('keeps identical translation keys between PT and EN and zero forbidden dashes/emojis', () => {
        const ptKeys = collectKeys(UI.pt).sort()
        const enKeys = collectKeys(UI.en).sort()
        expect(ptKeys).toEqual(enKeys)
        expect(findEditorialViolations(UI, 'UI', true)).toEqual([])
    })

    it('provides both PT and EN copy across all site-visible projects and unique slugs', () => {
        const slugs = PROJECTS.map((p) => p.slug)
        expect(new Set(slugs).size).toBe(slugs.length)
        expect(slugs).toContain('financas-sync')
        expect(slugs).not.toContain('coup-online')
        expect(slugs).not.toContain('ig-following-cleaner')

        PROJECTS.forEach((project) => {
            assertLocalized(project.category, `${project.slug}.category`)
            assertLocalized(project.tagline, `${project.slug}.tagline`)
            assertLocalized(project.summary, `${project.slug}.summary`)
            assertLocalized(project.story, `${project.slug}.story`)
            expect(project.metrics.length).toBeGreaterThanOrEqual(3)
        })
    })

    it('provides complete PT and EN copy across profile sections', () => {
        EXPERIENCES.forEach((exp) => assertLocalized(exp, `experience.${exp.id}`))
        PILLARS.forEach((p) => assertLocalized(p, `pillar.${p.id}`))
        TOOLBOX.forEach((t, i) => assertLocalized(t.group, `toolbox.${i}`))
        CREDENTIALS.forEach((c) => assertLocalized(c, `credential.${c.id}`))
    })
})
