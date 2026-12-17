---
name: retomar
description: >-
  Use at the start of a session when HANDOFF.md is present or injected by SessionStart,
  or when the user asks to "retomar", "continuar da ultima sessao", or "ler o handoff".
  Verifies HANDOFF.md against git state, summarizes in 3-5 bullets, and archives it after confirmation.
---

# Skill: Retomar Sessao

Restaura o contexto da sessao anterior a partir de `HANDOFF.md`, validando contra o estado atual do repositorio.

## Passo a passo

1. Leia `HANDOFF.md` na raiz (caso ainda nao tenha sido injetado pelo hook `SessionStart`).
2. Rode `git branch --show-current` e `git status --short` e compare com o que o handoff descreve. Se houver divergencia (ex.: arquivos modificados fora da sessao ou mudanca de branch), destaque isso claramente.
3. Apresente ao usuario um resumo curto em **3 a 5 topicos**:
   - Onde paramos (branch + estado do repositorio);
   - O que ja esta pronto;
   - Qual e a proxima acao concreta (ou decisoes pendentes).
4. Pergunte se ele confirma seguir por esse caminho.
5. Somente **apos a confirmacao do usuario**, arquive `HANDOFF.md` movendo-o para `docs/handoffs/HANDOFF-AAAAMMDD-HHMMSS.md` (criando a pasta se nao existir) e comece o trabalho.
