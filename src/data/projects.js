import projectsData from '../../vault/projects.json'

export const ALL_VAULT_PROJECTS = projectsData

export const PROJECTS = projectsData
    .filter((p) => p.sitePlacement !== 'vault-only')
    .map((p) => ({
        ...p,
        featured: p.sitePlacement === 'featured',
    }))

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured)
export const MORE_PROJECTS = PROJECTS.filter((p) => !p.featured)
export const getProjectBySlug = (slug) => PROJECTS.find((p) => p.slug === slug)
