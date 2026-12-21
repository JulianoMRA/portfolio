import profile from '../../vault/profile.json'
import credentials from '../../vault/credentials.json'
import experiences from '../../vault/experiences.json'
import projects from '../../vault/projects.json'
import skills from '../../vault/skills.json'
import {
    findEditorialViolations,
    VaultSchema,
    validateSpecAgainstVault,
} from '../../vault/schema.mjs'

const vault = { profile, credentials, experiences, projects, skills }

describe('Professional Vault (JSON + Zod invariants)', () => {
    it('validates the entire Vault against Zod schema, editorial rules, and Lenovo confidentiality', () => {
        const parsed = VaultSchema.parse(vault)
        expect(parsed.projects.length).toBe(8)
        expect(parsed.credentials.find((c) => c.id === 'istqb-ctfl')?.certified).toBe(true)
        expect(parsed.credentials.find((c) => c.id === 'istqb-ctfl')?.certificateId).toBe(
            '26-CTFL-16566-BR'
        )
        const financas = parsed.projects.find((p) => p.slug === 'financas-sync')
        expect(financas?.visibility).toBe('public')
        expect(financas?.github).toBe('https://github.com/JulianoMRA/financas-sync')
    })

    it('rejects forbidden Lenovo terms, em-dashes, and emojis in tailoring specs', () => {
        expect(findEditorialViolations('Texto com travessao — longo', 'test')).toHaveLength(1)
        expect(findEditorialViolations('Atuacao no projeto LTAD interno', 'test')).toHaveLength(1)
        expect(findEditorialViolations('Projetos LDAR, LDSC e LDE', 'test')).toHaveLength(0)

        expect(() =>
            validateSpecAgainstVault(
                {
                    id: 'invalid-spec',
                    lens: 'qa',
                    lang: 'pt',
                    summary: 'Experiencia no projeto LTAD com Artifactory.',
                    experiences: [{ id: 'lsbd', bulletIds: ['lsbd-test-cases'] }],
                    projects: [
                        { slug: 'tally', bulletIds: ['tally-qa-tdd-mutation'] },
                        { slug: 'financas-sync', bulletIds: ['financas-qa-pytest'] },
                    ],
                },
                vault
            )
        ).toThrow(/confidential\/blocked term/i)
    })

    it('rejects non-existent bullet IDs so resumes can never hallucinate unverified facts', () => {
        expect(() =>
            validateSpecAgainstVault(
                {
                    id: 'hallucinated-bullet',
                    lens: 'qa',
                    lang: 'pt',
                    experiences: [{ id: 'lsbd', bulletIds: ['lsbd-invented-bullet'] }],
                    projects: [
                        { slug: 'tally', bulletIds: ['tally-qa-tdd-mutation'] },
                        { slug: 'financas-sync', bulletIds: ['financas-qa-pytest'] },
                    ],
                },
                vault
            )
        ).toThrow(/unknown bullet/i)
    })
})
