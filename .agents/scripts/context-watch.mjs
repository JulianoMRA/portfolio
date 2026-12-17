import { closeSync, existsSync, mkdirSync, openSync, readFileSync, readSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

// Thresholds calibrated against real Antigravity transcript token usage
const WARN_SOFT_TOKENS = 200_000
const WARN_STRONG_TOKENS = 350_000
const FALLBACK_SOFT_STEPS = 200
const FALLBACK_STRONG_STEPS = 350
const TAIL_BYTES = 131_072

function readStdin() {
    return new Promise((resolve) => {
        let raw = ''
        process.stdin.setEncoding('utf8')
        process.stdin.on('data', (chunk) => {
            raw += chunk
        })
        process.stdin.on('end', () => resolve(raw))
        process.stdin.on('error', () => resolve(''))
    })
}

function readLatestContextTokens(transcriptPath) {
    if (!transcriptPath || !existsSync(transcriptPath)) return null
    try {
        const size = statSync(transcriptPath).size
        if (size === 0) return null
        const start = Math.max(0, size - TAIL_BYTES)
        const length = size - start
        const buf = Buffer.alloc(length)
        const fd = openSync(transcriptPath, 'r')
        try {
            readSync(fd, buf, 0, length, start)
        } finally {
            closeSync(fd)
        }
        const lines = buf.toString('utf8').split(/\r?\n/)
        for (let i = lines.length - 1; i >= 0; i -= 1) {
            const line = lines[i].trim()
            if (!line || !line.includes('"PLANNER_RESPONSE"')) continue
            try {
                const parsed = JSON.parse(line)
                if (parsed.type === 'PLANNER_RESPONSE') {
                    const total = (Number(parsed.input_tokens) || 0) + (Number(parsed.cache_read_tokens) || 0)
                    if (total > 0) return total
                }
            } catch {
                // ignore partial first line
            }
        }
    } catch {
        return null
    }
    return null
}

function formatK(tokens) {
    return `${Math.round(tokens / 1000)}k`
}

function loadState(stateFile) {
    try {
        if (existsSync(stateFile)) return JSON.parse(readFileSync(stateFile, 'utf8'))
    } catch {
        // ignore corrupt state
    }
    return {}
}

function saveState(stateFile, state) {
    try {
        mkdirSync(join(stateFile, '..'), { recursive: true })
        writeFileSync(stateFile, JSON.stringify(state, null, 2), 'utf8')
    } catch {
        // ignore write errors
    }
}

async function main() {
    const raw = await readStdin()
    let payload = {}
    try {
        payload = raw ? JSON.parse(raw) : {}
    } catch {
        process.stdout.write('{}')
        return
    }

    // Only run once per user turn (invocationNum === 0) to stay fast and avoid spam
    if (Number(payload.invocationNum) !== 0) {
        process.stdout.write('{}')
        return
    }

    const conversationId = payload.conversationId || 'default'
    const steps = Number(payload.initialNumSteps) || 0
    const tokens = readLatestContextTokens(payload.transcriptPath)

    let bucket = null
    if (tokens !== null) {
        if (tokens >= WARN_STRONG_TOKENS) bucket = 'strong'
        else if (tokens >= WARN_SOFT_TOKENS) bucket = 'soft'
    } else {
        if (steps >= FALLBACK_STRONG_STEPS) bucket = 'strong'
        else if (steps >= FALLBACK_SOFT_STEPS) bucket = 'soft'
    }

    const stateFile = payload.artifactDirectoryPath
        ? join(payload.artifactDirectoryPath, 'scratch', '.handoff_watch.json')
        : null

    const state = stateFile ? loadState(stateFile) : {}
    const entry = state[conversationId] || { warned: [] }

    // If context dropped below soft threshold (e.g. after /compact), reset buckets
    if (!bucket) {
        if (stateFile && entry.warned.length > 0) {
            state[conversationId] = { warned: [] }
            saveState(stateFile, state)
        }
        process.stdout.write('{}')
        return
    }

    if (entry.warned.includes(bucket)) {
        process.stdout.write('{}')
        return
    }

    const nextWarned = bucket === 'strong' ? ['soft', 'strong'] : ['soft']
    if (stateFile) {
        state[conversationId] = {
            warned: nextWarned,
            lastTokens: tokens,
            lastSteps: steps,
            updatedAt: new Date().toISOString(),
        }
        saveState(stateFile, state)
    }

    const metricLabel = tokens !== null ? `~${formatK(tokens)} tokens no contexto` : `${steps} etapas na sessao`
    const isStrong = bucket === 'strong'

    const userMarkdown = isStrong
        ? `> **Sugestao de troca de sessao (${metricLabel}):** o contexto desta conversa ja esta bem cheio. Ao concluir este passo, peca **"faz o handoff"** para salvar o \`HANDOFF.md\` e continuar numa nova sessao limpa (ou use \`/compact\`).`
        : `> **Aviso de contexto (${metricLabel}):** bom ponto para planejar a troca de sessao ao fechar a entrega atual. Quando quiser virar a pagina, peca **"faz o handoff"** (ou use \`/compact\`).`

    const systemText = isStrong
        ? `ALERTA DE CONTEXTO (${metricLabel}): a sessao passou do limite forte (${formatK(WARN_STRONG_TOKENS)} tokens). Ao final da resposta atual, lembre brevemente o usuario que vale executar a skill "handoff" e abrir uma nova sessao limpa.`
        : `AVISO DE CONTEXTO (${metricLabel}): a sessao passou de ${formatK(WARN_SOFT_TOKENS)} tokens. Quando encerrar o bloco de trabalho atual, sugira brevemente fazer o handoff para trocar de sessao.`

    const result = {
        injectSteps: [
            {
                systemMessage: {
                    systemMessage: systemText,
                    metadata: {
                        user_markdown: userMarkdown,
                    },
                },
            },
        ],
        terminationBehavior: '',
    }

    process.stdout.write(JSON.stringify(result))
}

main().catch(() => {
    process.stdout.write('{}')
})
