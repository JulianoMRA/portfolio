import profileData from '../../vault/profile.json'
import experiencesData from '../../vault/experiences.json'
import skillsData from '../../vault/skills.json'
import credentialsData from '../../vault/credentials.json'

export const CONTACT = {
    name: profileData.name,
    fullName: profileData.fullName,
    email: profileData.email,
    linkedin: profileData.linkedin,
    github: profileData.github,
    portfolioUrl: profileData.portfolioUrl,
    cvPath: profileData.cvFiles.dev.pt,
    cvFiles: profileData.cvFiles,
    location: profileData.location,
}

export const EXPERIENCES = experiencesData.map((exp) => {
    const siteBullets = exp.bullets.filter((b) => b.siteDefault !== false)
    return {
        id: exp.id,
        current: exp.current,
        organization: exp.organization,
        client: exp.client,
        project: exp.project,
        role: exp.role,
        period: exp.period,
        location: exp.location,
        summary: exp.summary.dev,
        highlights: {
            pt: siteBullets.map((b) => b.text.pt),
            en: siteBullets.map((b) => b.text.en),
        },
        tags: exp.tags,
    }
})

export const PILLARS = skillsData.pillars.dev

export const TOOLBOX = skillsData.toolbox.dev

export const CREDENTIALS = credentialsData
