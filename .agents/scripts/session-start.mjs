import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const MAX_HANDOFF_CHARS = 6500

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

function safeGit(cwd, args) {
    try {
        return execFileSync('git', args, {
            cwd,
            encoding: 'utf8',
            stdio: ['ignore', 'pipe', 'ignore'],
            timeout: 3000,
        }).trim()
    } catch {
        return ''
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

    const cwd = payload.cwd || payload.workspacePaths?.[0] || process.cwd()
    const handoffPath = join(cwd, 'HANDOFF.md')

    if (!existsSync(handoffPath)) {
        process.stdout.write('{}')
        return
    }

    let content = readFileSync(handoffPath, 'utf8').trim()
    if (!content) {
        process.stdout.write('{}')
        return
    }

    if (content.length > MAX_HANDOFF_CHARS) {
        content = `${content.slice(0, MAX_HANDOFF_CHARS)}\n\n[... truncado em ${MAX_HANDOFF_CHARS} caracteres; leia HANDOFF.md diretamente se precisar do restante]`
    }

    const branch = safeGit(cwd, ['branch', '--show-current']) || '(desconhecida)'
    const status = safeGit(cwd, ['status', '--short'])
    const statusLines = status ? status.split(/\r?\n/) : []
    const statusPreview =
        statusLines.length === 0
            ? 'working tree limpo'
            : `${statusLines.length} arquivo(s) alterado(s):\n${statusLines.slice(0, 15).join('\n')}${statusLines.length > 15 ? '\n...' : ''}`

    const systemText = [
        'HANDOFF ATIVO DETECTADO EM HANDOFF.md.',
        'Siga a skill "retomar" (.agents/skills/retomar/SKILL.md): confira o estado abaixo com o git, apresente um resumo curto em 3 a 5 pontos e aguarde a confirmacao do usuario antes de arquivar HANDOFF.md em docs/handoffs/ e iniciar o trabalho.',
        '',
        `Branch atual: ${branch}`,
        `Git status: ${statusPreview}`,
        '',
        '--- Conteudo de HANDOFF.md ---',
        content,
    ].join('\n')

    const result = {
        injectSteps: [
            {
                systemMessage: {
                    systemMessage: systemText,
                    metadata: {
                        user_markdown: `> **Handoff ativo detectado** (\`HANDOFF.md\` · branch \`${branch}\`). O agente vai resumir o estado atual e aguardar seu ok para retomar.`,
                    },
                },
            },
        ],
    }

    process.stdout.write(JSON.stringify(result))
}

main().catch(() => {
    process.stdout.write('{}')
})
