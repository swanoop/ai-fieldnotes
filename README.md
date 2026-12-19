# AI Fieldnotes

An independent, static AI security and governance assessment tool. Inspired by the MIT AI Risk Repository and risk discovery workflows, not affiliated with MIT or the third-party airiskrepo.com.

## Use

Open `index.html` in a current browser. No server, dependencies, accounts, telemetry or API keys are required.

- Start with the interactive Coverage map: follow 70 editorial associations between 35 risk scenarios, 13 control families and four reference sources. Click any node to isolate connected paths and inspect its underlying scenarios. Switch to intentional threats, LLM or OT/rail, or expand the references into specific source identifiers.
- Explore 35 original starter scenarios, with suggested treatments and evidence prompts. Filter by domain, lifecycle, applicability, entity, intent and source type.
- Add catalogue records or custom scenarios to a local assessment. Set scope, owner, likelihood, impact, treatment, evidence and status.
- View the 5×5 assessed risk matrix and treatment progress.
- Export a filtered catalogue, assessment CSV and JSON backup. Import external CSVs and restore JSON backups.
- For the complete MIT dataset, download the latest spreadsheet from https://airisk.mit.edu/risks and export the risk worksheet as UTF-8 CSV. The full MIT dataset is **not bundled**. The import recognises common headers; use the template to rename columns if necessary. Imported data stays local.

## Deployment

Create a public GitHub repository named `ai-fieldnotes`, add `index.html` and `README.md` in its root, then Settings → Pages → Deploy from a branch → main → /(root). The expected address is `https://swanoop.github.io/ai-fieldnotes/`.

## Scoring and provenance

The starter scenarios are independently authored and relate to publicly accessible guidance from NIST AI 600-1, OWASP Top 10 for LLM Applications 2025, UK NCSC secure AI development guidelines, and MITRE ATLAS. Coverage uses independently curated associations with two suggested control families per original scenario. Ribbon width counts scenario-to-control associations, rather than control effectiveness, risk scores or compliance. Imported records are not included in the graph until mappings are authored. They are suggestions, not verified normative crosswalks, and do not assert regulatory compliance. OT/rail scenarios are illustrative, not safety cases or actual fleet assessments.

The 5×5 score is likelihood × impact: 1–4 low, 5–9 moderate, 10–15 high, 16–25 critical. Use organisational risk criteria and applicable safety processes. No risk is pre-scored.

All assessment data is saved in browser localStorage, not sent to a server. Export backups and avoid confidential information on shared devices. Browser storage can be lost or cleared. Imported source content remains subject to its original rights; retain attribution and source links.

Reference links and method are also provided in the application's Data & sources page.
