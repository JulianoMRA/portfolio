import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { loadVault } from '../../vault/index.mjs'
import { findEditorialViolations } from '../../vault/schema.mjs'
import { renderResumeHtml, resolveResumeModel } from '../../scripts/cv/template.mjs'

const vault = loadVault()
const PRESETS = ['qa-pt.json', 'qa-en.json', 'dev-pt.json', 'dev-en.json']

describe('Resume HTML/Model generator', () => {
    it.each(PRESETS)('resolves preset %s cleanly without phone in public mode', (filename) => {
        const rawSpec = JSON.parse(
            readFileSync(join(process.cwd(), 'vault', 'presets', filename), 'utf8')
        )
        const model = resolveResumeModel(rawSpec, vault, { phone: '' })
        expect(model.phone).toBeNull()
        expect(model.projects.length).toBe(3)
        expect(model.matchedTags.length).toBeGreaterThan(5)

        const html = renderResumeHtml(model)
        expect(html).toContain('Juliano Melo Rodrigues Alencar')
        expect(html).toContain('26-CTFL-16566-BR')
        expect(findEditorialViolations(html, filename, true)).toEqual([])
    })

    it('injects phone only when provided in private mode', () => {
        const rawSpec = JSON.parse(
            readFileSync(join(process.cwd(), 'vault', 'presets', 'qa-pt.json'), 'utf8')
        )
        const model = resolveResumeModel(rawSpec, vault, { phone: '+55 (85) 99999-0000' })
        const html = renderResumeHtml(model)
        expect(html).toContain('+55 (85) 99999-0000')
    })
})
