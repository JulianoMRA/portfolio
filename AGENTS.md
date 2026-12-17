# Regras do Workspace — Portfolio

## Continuidade entre sessoes (Handoff)

- Este repositorio usa um protocolo simples de handoff via `HANDOFF.md` (fora do git) e arquivamento em `docs/handoffs/` (fora do git).
- **Inicio de sessao:** se `HANDOFF.md` existir na raiz ou for injetado pelo hook `SessionStart`, siga a skill `retomar` (`.agents/skills/retomar/SKILL.md`): confira com `git status`/`git branch`, resuma em 3 a 5 pontos e aguarde a confirmacao do usuario antes de arquivar o arquivo e agir.
- **Troca de sessao:** quando o hook de contexto sinalizar que a sessao passou de 200k ou 350k tokens — ou ao concluir uma entrega grande antes de mudar de assunto — sugira brevemente ao usuario rodar o `handoff` (`.agents/skills/handoff/SKILL.md`) e abrir uma nova sessao limpa.
- Nunca grave segredos, tokens ou senhas em `HANDOFF.md`. Use sempre datas absolutas (`AAAA-MM-DD`).
