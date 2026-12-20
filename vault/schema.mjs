import { z } from 'zod'

export const FORBIDDEN_LENOVO_TERMS = [
    'LDAR',
    'LDSC',
    'LTAD',
    'Artifactory',
    'FileZilla',
    'playbook',
]

const EM_OR_EN_DASH_RE = /[\u2013\u2014]/
const EMOJI_RE = /\p{Extended_Pictographic}/u

export function findEditorialViolations(value, path = 'root', checkConfidentiality = true) {
    const violations = []

    if (typeof value === 'string') {
        if (value !== value.trim()) {
            violations.push(`${path}: contains leading or trailing whitespace`)
        }
        if (EM_OR_EN_DASH_RE.test(value)) {
            violations.push(`${path}: contains forbidden em-dash or en-dash`)
        }
        if (EMOJI_RE.test(value)) {
            violations.push(`${path}: contains forbidden emoji character`)
        }
        if (checkConfidentiality) {
            for (const term of FORBIDDEN_LENOVO_TERMS) {
                const re = new RegExp(`\\b${term}\\b`, 'i')
                if (re.test(value)) {
                    violations.push(`${path}: contains confidential/blocked term "${term}"`)
                }
            }
        }
        return violations
    }

    if (Array.isArray(value)) {
        value.forEach((item, index) => {
            if (path.endsWith('forbiddenTerms')) return
            violations.push(
                ...findEditorialViolations(item, `${path}[${index}]`, checkConfidentiality)
            )
        })
        return violations
    }

    if (value && typeof value === 'object') {
        for (const [k, v] of Object.entries(value)) {
            if (k === 'forbiddenTerms') continue
            violations.push(...findEditorialViolations(v, `${path}.${k}`, checkConfidentiality))
        }
    }

    return violations
}

const CleanString = z
    .string()
    .min(1)
    .refine((s) => s === s.trim(), 'String cannot have leading or trailing spaces')
    .refine((s) => !EM_OR_EN_DASH_RE.test(s), 'Em-dash and en-dash are forbidden')
    .refine((s) => !EMOJI_RE.test(s), 'Emojis are forbidden')

export const LocalizedStringSchema = z.object({
    pt: CleanString,
    en: CleanString,
})

const LocalizedStringArraySchema = z.object({
    pt: z.array(CleanString).min(1),
    en: z.array(CleanString).min(1),
})

export const LensSchema = z.enum(['dev', 'qa'])
export const LangSchema = z.enum(['pt', 'en'])

export const ProfileSchema = z.object({
    name: CleanString,
    fullName: CleanString,
    email: z.string().email(),
    linkedin: z.string().url(),
    github: z.string().url(),
    portfolioUrl: z.string().url(),
    location: LocalizedStringSchema,
    shortLocation: LocalizedStringSchema,
    cvFiles: z.object({
        dev: LocalizedStringSchema,
        qa: LocalizedStringSchema,
    }),
    headlines: z.object({
        dev: LocalizedStringSchema,
        qa: LocalizedStringSchema,
    }),
    summaries: z.object({
        dev: LocalizedStringSchema,
        qa: LocalizedStringSchema,
    }),
    languages: z
        .array(
            z.object({
                id: CleanString,
                name: LocalizedStringSchema,
                level: LocalizedStringSchema,
            })
        )
        .min(2),
})

export const CredentialSchema = z.object({
    id: CleanString,
    kind: LocalizedStringSchema,
    title: LocalizedStringSchema,
    issuer: LocalizedStringSchema,
    period: LocalizedStringSchema,
    cvNote: LocalizedStringSchema,
    certificateId: CleanString.optional(),
    approvedDate: CleanString.optional(),
    certified: z.boolean(),
    status: z.enum(['active', 'completed', 'upcoming']),
    link: z.string().url().nullable(),
})

export const CredentialsSchema = z.array(CredentialSchema).min(2)

export const BulletSchema = z.object({
    id: CleanString,
    lenses: z.array(LensSchema).min(1),
    siteDefault: z.boolean().optional(),
    tags: z.array(CleanString).min(1),
    text: LocalizedStringSchema,
})

export const ExperienceSchema = z.object({
    id: CleanString,
    category: z.enum(['professional', 'leadership']),
    current: z.boolean(),
    organization: LocalizedStringSchema,
    client: CleanString.nullable(),
    project: LocalizedStringSchema.nullable(),
    role: LocalizedStringSchema,
    startDate: CleanString,
    endDate: CleanString.nullable(),
    period: LocalizedStringSchema,
    location: LocalizedStringSchema,
    confidentiality: z.object({
        strict: z.boolean(),
        note: CleanString.nullable(),
        forbiddenTerms: z.array(z.string()),
    }),
    summary: z.object({
        dev: LocalizedStringSchema,
        qa: LocalizedStringSchema,
    }),
    bullets: z.array(BulletSchema).min(2),
    tags: z.array(CleanString).min(1),
})

export const ExperiencesSchema = z.array(ExperienceSchema).min(1)

const HighlightPairSchema = z.object({
    title: CleanString,
    body: CleanString,
})

export const ProjectSchema = z.object({
    slug: CleanString,
    sitePlacement: z.enum(['featured', 'secondary', 'vault-only']),
    year: CleanString,
    version: CleanString,
    category: LocalizedStringSchema,
    title: z.union([CleanString, LocalizedStringSchema]),
    tagline: LocalizedStringSchema,
    summary: LocalizedStringSchema,
    role: LocalizedStringSchema,
    period: LocalizedStringSchema,
    status: LocalizedStringSchema,
    visibility: z.enum(['public', 'private']),
    github: z.string().url().nullable(),
    liveUrl: z.string().url().nullable(),
    secondaryLiveUrl: z.string().url().nullable(),
    accentColor: CleanString,
    frameType: z.enum(['desktop', 'hybrid-web', 'terminal', 'browser', 'colophon', 'realtime']),
    coverLight: CleanString.nullable(),
    coverDark: CleanString.nullable(),
    secondaryCover: CleanString.nullable(),
    coverAlt: LocalizedStringSchema,
    metrics: z
        .array(
            z.object({
                value: CleanString,
                label: LocalizedStringSchema,
            })
        )
        .min(3),
    tags: z.array(CleanString).min(3),
    story: z.object({
        overview: LocalizedStringArraySchema,
        architecture: LocalizedStringArraySchema,
        qaHighlights: z.object({
            pt: z.array(HighlightPairSchema).min(1),
            en: z.array(HighlightPairSchema).min(1),
        }),
    }),
    gallery: z.array(
        z.object({
            srcLight: CleanString,
            srcDark: CleanString,
            caption: LocalizedStringSchema,
        })
    ),
    cvTitle: LocalizedStringSchema,
    cvStack: CleanString,
    cvPeriod: LocalizedStringSchema,
    cvLink: z.string().url().nullable(),
    cvBullets: z.array(BulletSchema).min(1),
})

export const ProjectsSchema = z.array(ProjectSchema).min(4)

export const SkillsSchema = z.object({
    pillars: z.object({
        dev: z
            .array(
                z.object({
                    id: CleanString,
                    icon: z.enum(['compass', 'shield', 'layers']),
                    title: LocalizedStringSchema,
                    description: LocalizedStringSchema,
                    items: LocalizedStringArraySchema,
                })
            )
            .length(3),
    }),
    toolbox: z.object({
        dev: z
            .array(
                z.object({
                    id: CleanString,
                    group: LocalizedStringSchema,
                    items: z.array(CleanString).min(3),
                })
            )
            .min(3),
        qa: z
            .array(
                z.object({
                    id: CleanString,
                    group: LocalizedStringSchema,
                    items: z.array(CleanString).min(3),
                })
            )
            .min(3),
    }),
    cvSkillRows: z.object({
        qa: z
            .array(
                z.object({
                    id: CleanString,
                    label: LocalizedStringSchema,
                    items: LocalizedStringSchema,
                })
            )
            .min(2),
        dev: z
            .array(
                z.object({
                    id: CleanString,
                    label: LocalizedStringSchema,
                    items: LocalizedStringSchema,
                })
            )
            .min(2),
    }),
})

export const VaultSchema = z
    .object({
        profile: ProfileSchema,
        credentials: CredentialsSchema,
        experiences: ExperiencesSchema,
        projects: ProjectsSchema,
        skills: SkillsSchema,
    })
    .superRefine((vault, ctx) => {
        const violations = findEditorialViolations(vault, 'vault', true)
        for (const msg of violations) {
            ctx.addIssue({ code: 'custom', message: msg })
        }

        const slugs = new Set()
        for (const proj of vault.projects) {
            if (slugs.has(proj.slug)) {
                ctx.addIssue({
                    code: 'custom',
                    message: `Duplicate project slug "${proj.slug}"`,
                })
            }
            slugs.add(proj.slug)
        }

        const bulletIds = new Set()
        for (const exp of vault.experiences) {
            for (const b of exp.bullets) {
                if (bulletIds.has(b.id)) {
                    ctx.addIssue({
                        code: 'custom',
                        message: `Duplicate bullet id "${b.id}"`,
                    })
                }
                bulletIds.add(b.id)
            }
        }
        for (const proj of vault.projects) {
            for (const b of proj.cvBullets) {
                if (bulletIds.has(b.id)) {
                    ctx.addIssue({
                        code: 'custom',
                        message: `Duplicate bullet id "${b.id}"`,
                    })
                }
                bulletIds.add(b.id)
            }
        }
    })

export const TailoringSpecSchema = z.object({
    id: CleanString,
    lens: LensSchema,
    lang: LangSchema,
    targetRole: CleanString.optional(),
    targetCompany: CleanString.optional(),
    headline: CleanString.optional(),
    summary: CleanString.max(460).optional(),
    experiences: z
        .array(
            z.object({
                id: CleanString,
                bulletIds: z.array(CleanString).min(1).max(5),
            })
        )
        .min(1),
    leadership: z
        .array(
            z.object({
                id: CleanString,
                bulletIds: z.array(CleanString).min(1).max(2),
            })
        )
        .optional()
        .default([]),
    projects: z
        .array(
            z.object({
                slug: CleanString,
                bulletIds: z.array(CleanString).min(1).max(3),
            })
        )
        .min(2)
        .max(4),
    skillRowIds: z.array(CleanString).min(2).optional(),
    credentialIds: z.array(CleanString).min(2).optional(),
})

export function validateSpecAgainstVault(rawSpec, vault) {
    const spec = TailoringSpecSchema.parse(rawSpec)
    const violations = findEditorialViolations(spec, 'spec', true)
    if (violations.length > 0) {
        throw new Error(`Spec violated editorial/confidentiality rules:\n${violations.join('\n')}`)
    }

    const expMap = new Map(vault.experiences.map((e) => [e.id, e]))
    for (const item of [...spec.experiences, ...spec.leadership]) {
        const exp = expMap.get(item.id)
        if (!exp) {
            throw new Error(`Spec references unknown experience id "${item.id}"`)
        }
        const validBullets = new Set(exp.bullets.map((b) => b.id))
        for (const bId of item.bulletIds) {
            if (!validBullets.has(bId)) {
                throw new Error(
                    `Spec references unknown bullet "${bId}" on experience "${item.id}"`
                )
            }
        }
    }

    const projMap = new Map(vault.projects.map((p) => [p.slug, p]))
    for (const item of spec.projects) {
        const proj = projMap.get(item.slug)
        if (!proj) {
            throw new Error(`Spec references unknown project slug "${item.slug}"`)
        }
        const validBullets = new Set(proj.cvBullets.map((b) => b.id))
        for (const bId of item.bulletIds) {
            if (!validBullets.has(bId)) {
                throw new Error(`Spec references unknown bullet "${bId}" on project "${item.slug}"`)
            }
        }
    }

    if (spec.skillRowIds) {
        const validRows = new Set(vault.skills.cvSkillRows[spec.lens].map((r) => r.id))
        for (const rId of spec.skillRowIds) {
            if (!validRows.has(rId)) {
                throw new Error(
                    `Spec references unknown skillRowId "${rId}" for lens "${spec.lens}"`
                )
            }
        }
    }

    if (spec.credentialIds) {
        const validCreds = new Set(vault.credentials.map((c) => c.id))
        for (const cId of spec.credentialIds) {
            if (!validCreds.has(cId)) {
                throw new Error(`Spec references unknown credentialId "${cId}"`)
            }
        }
    }

    return spec
}
