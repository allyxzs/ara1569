# ARA 1569 · Planificador de Ética en Investigación

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![ARA 1569 Planificador de Ética en Investigación demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1569 logo" width="96" align="left">

**Planifica la presentación ética antes de que el comité haga las preguntas difíciles.**

Research ethics committee submission planner — tablero del comité de ética · solo local. Todo funciona en tu máquina: solo biblioteca estándar, cero dependencias, sin telemetría, sin red externa, sin CDN. Tus entradas nunca salen de `127.0.0.1`.

<br clear="left">

![La página local](assets/print.png)

## Qué hace

- Heurística de nivel de revisión (mínimo / expedito / comité pleno) por vulnerabilidad, intervención, riesgo y sensibilidad de los datos.
- Nota de preparación por documentos, consentimiento, anonimización y retención: bloqueado cuando los participantes no tienen consentimiento.
- Tablero de planificación de la presentación, con próximos pasos honestos y conversación temprana con el comité.
- **Trilingual interface** — complete EN (default) / PT / ES page with a visible selector and the preference saved in `localStorage`; READMEs in the three languages.

![Puntuaciones de la demo determinista, generadas por el propio agente](assets/grafico.svg)

## Ejemplo real (demo determinista)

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

Input format: `{"protocols":[...]}`: cada uno con `id`, `title`, `participants`, `vulnerable`, `consent` (documented|verbal|waived|none), `dataSensitivity` (low|medium|high), `anonymized`, `intervention` (none|survey|behavioral|clinical), `risk` (minimal|moderate|high), `documentsReady`, `documentsTotal`, `dataRetentionYears`, `sharingExternal`.

```console
./bin/ara1569 assess exemplo/protocols.json
./bin/ara1569 assess exemplo/protocols.json --json
```

## Cómo ejecutar

Requires Node.js 22.18+ (native TypeScript type stripping). Sin instalación, sin dependencias, sin cuenta. El servidor escucha solo en `127.0.0.1:15690`.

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

| Ruta | Descripción |
|---|---|
| `GET /` | Página trilingüe (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1569","porta":15690}` |
| `GET /api/demo` | Deterministic demo analysis |
| `POST /api/assess` | Main analysis (JSON body as above) |

La entrada inválida devuelve HTTP 400 con un mensaje `error` claro.

## Pruebas

```console
make test
```

14 pruebas cubren las reglas del núcleo, la validación, la demo y el gráfico deterministas, el contrato HTTP y la regla trilingüe (diccionarios EN/PT/ES con las mismas claves, selector + preferencia guardada + inglés por defecto en el HTML servido, y los tres README enlazándose).

## Privacidad

Todo funciona en tu máquina: solo biblioteca estándar, cero dependencias, sin telemetría, sin red externa, sin CDN. Tus entradas nunca salen de `127.0.0.1`.

## Límites honestos

Este planificador es un organizador educativo, no es asesoramiento jurídico ni una aprobación ética. Solo el comité de ética de la investigación de tu institución clasifica y aprueba un protocolo; las reglas varían por país, institución y financiador.

## Licencia

MIT: ver [LICENSE](LICENSE). Copyright (c) 2026 allyxzs.
