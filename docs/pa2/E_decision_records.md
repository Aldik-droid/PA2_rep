# Architecture decision records (PA2, component E)

Project: LLM-Assisted Web Accessibility Auditor with Automated Fix Suggestions: Comparison with axe-core and Lighthouse
Team: Omar Aktoty, Zharylkassyn Aldiyar, Tagishev Aldiyar (SE-2402)
Version: 1.0. Status of all records: accepted. Requirement identifiers refer to A_SRS.md, risks to C_risk_register.md, and the numbers in square brackets to the reference list of the report.

ADR-1. Audit the rendered page in a browser instead of analysing source code only

Context. FR-1 and FR-2 let the user submit a public URL or one HTML file, so the source code of the site is often not available. FR-4 requires a scan of the rendered page with axe-core, and NFR-6 requires that a slow page does not block other jobs. The tools axe-core and Lighthouse need a rendered document to check names, roles, and states.

Options.
Option A. Render the page with Playwright and Chromium in an audit-worker and scan the rendered DOM. Advantages: works for any public URL, sees the page as a user sees it, and the same DOM is used for the contextual review. Disadvantages: needs more memory and time, and dynamic pages can change between two scans.
Option B. Analyse the HTML or component source with static rules only (similar to a linter such as the editor plug-in in [10]). Advantages: fast, cheap, no browser, stable results. Disadvantages: cannot handle a URL without source, cannot see content created by scripts or styles, and does not give the data that axe-core needs.

Decision. Option A. Justification: FR-1 requires URL input, and FR-4 requires a scan of the rendered page, which option B cannot provide. The framework-independent audit is also the reason given in the report.

Consequences. Cost: the worker needs a browser image, a timeout, and resource limits (backlog items BI-05, 10 h, and BI-26, 4 h). Limitations: dynamic content and the original source structure cannot always be reconstructed, so fixes are made on the exported HTML and not on the source of a framework. The instability of dynamic pages is risk R5 and is reduced by saved snapshots and waiting for network idle. Defender in the design review: Zharylkassyn Aldiyar.

ADR-2. Accept model repairs only as selector-scoped structured patches

Context. FR-8 requires that a repair is rejected when it breaks a schema or contains script content. FR-9 requires a readable diff for every change. FR-10 requires that each candidate is applied to an isolated copy and checked by a second scan. Risk R2 says that the model can invent context or break the page.

Options.
Option A. The model returns a JSON patch with a target selector, an operation, a new value, an explanation, and a confidence value. A PatchValidator checks it before it is applied. Advantages: small and reviewable change, easy diff, easy automatic checks, and a failed patch can be rejected alone. Disadvantages: cannot express large structural changes, and some correct repairs are rejected.
Option B. The model returns the complete corrected HTML page. Advantages: simple prompt, can change anything, no selector problems. Disadvantages: the diff is large and noisy, silent changes of content are possible, and it is hard to find which change caused a new violation.

Decision. Option A as the default. Whole-page replacement is outside the MVP and would need explicit reviewer approval. Justification: FR-9 and FR-10 need a small unit of change that can be shown and verified, and FR-8 needs a schema that can reject scripts and event handlers, which cannot be done reliably on a whole page.

Consequences. Cost: schema and validator work of 8 h (BI-11) and 4 h for the diff (BI-12). Limitations: the fix rate may be lower, as the related work reports about 50 percent of fixed issues for a similar framework [5], and structural problems (for example reading order) stay for human work. Defender in the design review: Tagishev Aldiyar.

ADR-3. Use a hosted language model behind a provider-neutral model-adapter

Context. FR-5 needs a contextual review with page context and, when needed, screenshots. FR-8 needs structured output. NFR-1 asks for a median audit time of at most 120 seconds. NFR-3 requires that sensitive content is removed before a model request. FR-16 and risk R3 require that cost is measured.

Options.
Option A. Call a hosted model through an API, with all provider code inside the model-adapter, redaction before every request, and a retention limit of 24 hours for stored content. Advantages: strong language and image understanding without own hardware, fast responses, and a price that is known per token. Disadvantages: page excerpts leave the system, there is a recurring cost, and the team depends on a provider.
Option B. Run a small open-weight model on a local machine of the team. Advantages: no data leaves the system and there is no usage fee. Disadvantages: the team has no planned GPU server, speed on student hardware may break NFR-1, and the related work shows that small open-weight models under a 6 GB memory limit fix only about 50 to 54 percent of issues [5].

Decision. Option A, with an adapter interface that allows a switch to option B or to another provider. Justification: NFR-1 and FR-5 need speed and contextual quality, and NFR-3 can be met by redaction and retention rules.

Consequences. Cost: about 0.12 USD per page-run at planning prices (see C_risk_register.md), 19,739 KZT for 360 runs, and 6 h of work for redaction and retention (BI-23). Limitations: privacy risk R9, provider risk R7, and cost risk R3. The model is chosen after a small comparison on a development set and fixed before the benchmark. Defender in the design review: Omar Aktoty.
