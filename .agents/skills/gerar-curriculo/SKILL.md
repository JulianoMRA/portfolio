---
name: gerar-curriculo
description: >-
  Gera um curriculo em PDF de 1 pagina ATS-safe sob medida para uma vaga a partir do Vault Profissional (vault/),
  salvando descricao da vaga, spec auditavel e PDF em C:/Users/julia/Documents/Carreira/Candidaturas/.
  Use quando o usuario enviar uma vaga, link ou descricao de oportunidade e pedir um curriculo adaptado.
---

# Skill: Gerar Curriculo Sob Medida

Compila um curriculo em PDF de **1 pagina A4** (1 coluna linear ATS-safe) calibrado para uma vaga especifica, usando **exclusivamente** fatos e bullets verificados no `vault/`.

## Regras inegociaveis

1. **Zero invencao de fatos:** todo bullet de experiencia e de projeto deve ser referenciado pelo seu `id` existente em `vault/experiences.json` e `vault/projects.json`. Nunca invente ferramentas, numeros ou atribuicoes fora do Vault.
2. **Confidencialidade estrita do LSBD (Lenovo):** nunca inclua codigo, dados internos, bugs especificos, ferramentas proprietarias internas nem termos bloqueados (`LDAR`, `LDSC`, `LTAD`, `Artifactory`, `FileZilla`, `playbook`).
3. **Estilo editorial:** frases diretas, zero travessao longo, zero en-dash e zero emojis no `headline` e no `summary` customizados.
4. **Privacidade:** salve candidaturas sempre fora do repositorio publico, em `C:/Users/julia/Documents/Carreira/Candidaturas/AAAA-MM-DD-empresa-cargo/`.

## Passo a passo

1. **Ler contexto do Vault:**
   Rode `node scripts/cv-cli.mjs export-context --lens qa --lang pt` (troque `--lang en` para vagas em ingles ou `--lens dev` para vagas de desenvolvimento).
2. **Analisar a vaga:**
   - Identifique idioma da vaga (`pt` ou `en`), lente (`qa` por padrao para QA/Testes/SDET, ou `dev` para Engenharia de Software), stack pedida e palavras-chave ATS.
   - Escolha os **3 projetos** do Vault mais aderentes aos requisitos (ex.: incluir `financas-sync` quando pedir Python/pytest/API; `van-bijoux` quando pedir ERP/Desktop/Zod; `coup-online` quando enfatizar GitHub Actions CI/WebSockets; mantendo `tally` e `selvagem` como pilares fortes).
   - Redija um `headline` e um `summary` curto (2 a 3 linhas, ate 420 caracteres) alinhando o vocabulario real do Juliano (ex.: `ISTQB CTFL`, `LSBD / Projeto LDE`, `Playwright`, `Vitest`, `pytest`) aos termos da vaga.
3. **Gravar arquivos da candidatura:**
   Crie a pasta `C:/Users/julia/Documents/Carreira/Candidaturas/AAAA-MM-DD-<empresa>-<cargo>/` contendo:
   - `vaga.md`: texto original e metadados da vaga;
   - `spec.json`: especificacao compativel com `TailoringSpecSchema` (`vault/schema.mjs`).
4. **Compilar e validar 1 pagina:**
   Execute:
   ```powershell
   node scripts/cv-cli.mjs render --spec "C:/Users/julia/Documents/Carreira/Candidaturas/AAAA-MM-DD-<empresa>-<cargo>/spec.json" --out "C:/Users/julia/Documents/Carreira/Candidaturas/AAAA-MM-DD-<empresa>-<cargo>/Juliano_Alencar_CV.pdf" --private --json
   ```
   *(Se o sandbox bloquear a escrita em `Documents/Carreira`, rode apenas o comando de gravacao externa fora do sandbox ou renderize em pasta temporaria e mova com aprovacao).*
5. **Relatar aderencia ao usuario:**
   Informe o caminho clicavel do PDF gerado (`pages: 1`), quais projetos/bullets foram selecionados, quais requisitos da vaga estao cobertos e quais requisitos da vaga nao constam no Vault (sem jamais mascara-los).
