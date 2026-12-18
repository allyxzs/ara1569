# ARA 1569 · Planejador de Ética em Pesquisa

[English](README.md) · **Português** · [Español](README.es.md)

![ARA 1569 Planejador de Ética em Pesquisa demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1569 logo" width="96" align="left">

**Planeje a submissão ética antes que o comitê faça as perguntas difíceis.**

Research ethics committee submission planner — quadro do comitê de ética · só local. Tudo roda na sua máquina: só biblioteca padrão, zero dependências, sem telemetria, sem rede externa, sem CDN. Suas entradas nunca saem de `127.0.0.1`.

<br clear="left">

![A página local](assets/print.png)

## O que faz

- Heurística de nível de revisão (mínimo / expedito / comitê pleno) por vulnerabilidade, intervenção, risco e sensibilidade dos dados.
- Nota de prontidão por documentos, consentimento, anonimização e retenção — bloqueado quando participantes não têm consentimento.
- Quadro de planejamento da submissão, com próximos passos honestos e conversa cedo com o comitê.
- **Trilingual interface** — complete EN (default) / PT / ES page with a visible selector and the preference saved in `localStorage`; READMEs in the three languages.

![Notas da demo determinística, geradas pelo próprio agente](assets/grafico.svg)

## Exemplo real (demo determinística)

```console
$ ./bin/ara1569 demo
ARA 1569 — Research Ethics Planner (demo, 2026-12-18)
- Classroom observation (fictional)  score 35  blocked  [documents_incomplete, consent_missing, not_anonymized, vulnerable_participants]
- Clinical sleep trial (fictional)  score 55  needs_work  [documents_incomplete, not_anonymized, long_retention, external_sharing, vulnerable_participants, sensitive_data, high_risk]
- Genomic cohort (fictional)  score 61.36  needs_work  [documents_incomplete, not_anonymized, long_retention, external_sharing, vulnerable_participants, sensitive_data]
- Workplace interviews (fictional)  score 71.67  needs_work  [documents_incomplete]
- Anonymous transit poll (fictional)  score 85  ready
- School meals survey (fictional)  score 100  ready  [vulnerable_participants]
6 items · average 68.01 · flagged 4 · top School meals survey (fictional)
next: consult_committee, complete_documents, strengthen_consent, anonymize_data, data_plan, pilot
```

Input format: `{"protocols":[...]}` — cada um com `id`, `title`, `participants`, `vulnerable`, `consent` (documented|verbal|waived|none), `dataSensitivity` (low|medium|high), `anonymized`, `intervention` (none|survey|behavioral|clinical), `risk` (minimal|moderate|high), `documentsReady`, `documentsTotal`, `dataRetentionYears`, `sharingExternal`.

```console
./bin/ara1569 assess exemplo/protocols.json
./bin/ara1569 assess exemplo/protocols.json --json
```

## Como rodar

Requires Node.js 22.18+ (native TypeScript type stripping). Sem instalação, sem dependências, sem conta. O servidor escuta só em `127.0.0.1:15690`.

```console
./bin/ara1569 demo            # offline deterministic demo (fictional data, 2026-12-18)
./bin/ara1569 assess exemplo/protocols.json
./bin/ara1569 grafico         # deterministic SVG chart
./bin/ara1569 serve           # http://127.0.0.1:15690/
./bin/ara1569 --version
make test
make check                   # tests + chart diff + demo + example
```

CLI accepts `--lang en|pt|es` for its title line; the page and READMEs cover the three languages fully.

## API local

| Rota | Descrição |
|---|---|
| `GET /` | Página trilíngue (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1569","porta":15690}` |
| `GET /api/demo` | Deterministic demo analysis |
| `POST /api/assess` | Main analysis (JSON body as above) |

Entrada inválida retorna HTTP 400 com mensagem `error` clara.

## Testes

```console
make test
```

14 testes cobrem as regras do núcleo, validação, demo e gráfico determinísticos, o contrato HTTP e a regra trilíngue (dicionários EN/PT/ES com as mesmas chaves, seletor + preferência salva + inglês padrão no HTML servido, e os três READMEs se linkando).

## Privacidade

Tudo roda na sua máquina: só biblioteca padrão, zero dependências, sem telemetria, sem rede externa, sem CDN. Suas entradas nunca saem de `127.0.0.1`.

## Limites honestos

Este planejador é um organizador educacional, não é aconselhamento jurídico nem aprovação ética. Só o comitê de ética em pesquisa da sua instituição classifica e aprova um protocolo; regras variam por país, instituição e financiador.

## Licença

MIT — veja [LICENSE](LICENSE). Copyright (c) 2026 allyxzs.
