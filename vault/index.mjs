import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { VaultSchema } from './schema.mjs'

const VAULT_DIR = dirname(fileURLToPath(import.meta.url))

function readJson(filename) {
    return JSON.parse(readFileSync(join(VAULT_DIR, filename), 'utf8'))
}

export function loadVault() {
    const raw = {
        profile: readJson('profile.json'),
        credentials: readJson('credentials.json'),
        experiences: readJson('experiences.json'),
        projects: readJson('projects.json'),
        skills: readJson('skills.json'),
    }
    return VaultSchema.parse(raw)
}
