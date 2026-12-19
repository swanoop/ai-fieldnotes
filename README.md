# AI Fieldnotes

I started AI Fieldnotes as a small experiment to understand how risks associated with AI systems are described, how they relate to one another, and how they might be addressed through security and governance controls.

There is already a considerable amount of guidance on AI security. The difficulty, at least in practice, is often working out how the different pieces of guidance relate to a particular system. I wanted to explore whether a visual representation of those relationships, together with a small risk catalogue, could make that process a little easier.

My particular interest is in applying this thinking to engineering and operational environments, including rail and industrial systems, where AI-related risks may interact with existing cybersecurity, reliability and safety concerns.

**[Open AI Fieldnotes](https://swanoop.github.io/ai-fieldnotes/)**

## What the experiment does

The current version contains 35 example risk scenarios, organised into eight domains, with 70 suggested associations to 13 control families. The coverage map connects those scenarios to related security guidance. Each association can be inspected individually or exported as a table.

The catalogue is searchable and can be filtered by applicability, lifecycle, entity and intent. Scenarios can be added to a system-specific risk register, where likelihood, impact, ownership, treatment and supporting evidence can be recorded. The register and its assessment matrix are stored locally in the browser and can be exported for further work.

## A note on the data

The scenarios and control families are independently drafted working examples. References point to relevant guidance from NIST, OWASP, MITRE and the UK NCSC. They do not constitute an authoritative or exhaustive mapping of requirements. A connection in the map indicates a suggested relationship, not evidence that the control prevents the risk or that a requirement has been met.

The initial catalogue is deliberately small. The next stage is to review the existing associations, add more source-specific evidence and investigate where current guidance may leave gaps. The rail and operational technology examples are illustrative; they are not assessments of any actual system or substitutes for its safety or assurance processes.

## Using it locally

Open `index.html` in a modern browser. It does not need an account, server, external API or installation.

- **Coverage:** select a node to trace risks, controls and references. Switch to the table view for exact associations and export the current selection as CSV.
- **Risk catalogue:** inspect existing scenarios or import a UTF-8 CSV using the template under About & data.
- **Risk register:** shortlist scenarios, add custom risks, define system scope, score exposure, record evidence and export a CSV or JSON backup.

The illustrative assessment score is likelihood × impact (1–5 for each). Scores of 1–4, 5–9, 10–15 and 16–25 correspond to low, moderate, high and critical exposure respectively. This is a discussion aid, not an approved risk methodology.

Assessment data is kept in browser storage. Export backups; do not use shared devices for confidential work.

## Sources and design

- [NIST AI 600-1](https://doi.org/10.6028/NIST.AI.600-1)
- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/)
- [MITRE ATLAS](https://atlas.mitre.org/)
- [UK NCSC guidelines for secure AI system development](https://www.ncsc.gov.uk/collection/guidelines-secure-ai-system-development)

The interface is informed by research on information visualisation, visual hierarchy and user-centred design. The reasoning behind its layout and interactions is recorded in [DESIGN.md](DESIGN.md).

Feedback, corrections and ideas for further scenarios are welcome through the repository's issues. This remains a personal learning project and a work in progress.

## Development

The application is a self-contained HTML, CSS and JavaScript file. Run `node test.cjs` to check the data model, graph associations, filtering, scoring, persistence and CSV handling. GitHub Pages serves the source from the root of the main branch.
