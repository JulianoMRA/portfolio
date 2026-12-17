---
name: handoff
description: >-
  Use when ending a session, switching to a fresh conversation, finishing a milestone,
  or when the user asks to "fazer o handoff", "salvar contexto", or "trocar de sessao".
  Generates a concise, actionable HANDOFF.md at the repository root.
---

# Skill: Handoff de Sessao

Gera o arquivo `HANDOFF.md` na raiz do repositorio (fora do git) para que a proxima sessao retome o trabalho sem perder contexto nem reler a conversa inteira.

## Quando executar

- Quando o usuario pedir ("faz o handoff", "salva o handoff", "vamos trocar de sessao").
- Ao concluir uma entrega importante antes de iniciar outra frente.
- Quando o hook de monitoramento de contexto avisar que a sessao passou de 200k ou 350k tokens.

## Passo a passo

1. Rode `git branch --show-current` e `git status --short` para registrar o estado real do repositorio (nunca escreva de memoria).
2. Se houver um `HANDOFF.md` anterior ainda nao arquivado, mova-o primeiro para `docs/handoffs/HANDOFF-AAAAMMDD-HHMMSS.md`.
3. Escreva `HANDOFF.md` na raiz usando exatamente a estrutura abaixo.
4. Regras de qualidade do arquivo:
   - Maximo aproximado de **4.500 caracteres** (conciso e escaneavel).
   - **Datas sempre absolutas** (`AAAA-MM-DD`); nunca escreva "hoje", "ontem" ou "semana que vem".
   - **Sem segredos**: nunca inclua tokens, senhas ou conteudo de `.env`.
   - **Sem emojis**.
   - A **Proxima acao concreta** deve permitir que a proxima sessao avance imediatamente sem precisar vasculhar a conversa anterior.
   - Cite caminhos exatos de arquivos ou artifacts relevantes.
5. Ao finalizar, informe ao usuario que `HANDOFF.md` foi salvo e que ele ja pode abrir uma nova conversa neste workspace.

## Modelo de `HANDOFF.md`

```markdown
# Handoff — <AAAA-MM-DD HH:MM>

- **Branch:** `<branch>`
- **Ultimo commit:** `<hash> <mensagem>`
- **Working tree:** `<limpo | resumo dos arquivos modificados/nao commitados>`

## O que foi concluido
- ...

## Proxima acao concreta
1. ...

## Decisoes pendentes do usuario
- ...

## Referencias importantes
- `caminho/do/arquivo`: motivo

## Armadilhas e notas tecnicas
- ...
```
