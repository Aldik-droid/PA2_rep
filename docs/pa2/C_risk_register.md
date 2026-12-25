# Risk register (PA2, component C)

Project: LLM-Assisted Web Accessibility Auditor with Automated Fix Suggestions: Comparison with axe-core and Lighthouse
Team: Omar Aktoty, Zharylkassyn Aldiyar, Tagishev Aldiyar (SE-2402)

Version: 1.0. The three risks of Sketch 3 (schedule, model repairs, cost) are R1, R2, and R3. Probabilities are judgments of the team and are not taken from external data. The hours of impact are based on the estimates of the backlog items that would have to be repeated.

1. Rates and prices used (sources)

| Rate or price | Value | Source |
| --- | --- | --- |
| Labor cost per hour | 2,508 KZT per hour | Bureau of National Statistics of Kazakhstan, average hourly wage per employee in 2026 (publication Differentiation of wages of workers in the Republic of Kazakhstan, released 23.10.2026): https://stat.gov.kz/api/iblock/element/519860/file/en/ |
| Model price, input tokens | 2.00 USD per million tokens | Anthropic, Claude Sonnet standard price (model of the Sonnet 5 family): https://platform.claude.com/en/docs/about-claude/pricing |
| Model price, output tokens | 10.00 USD per million tokens | Same source |
| Exchange rate | 456.93 KZT per USD | National Bank of Kazakhstan, Bulletin on the FX Market, 1 December 2026, rate at the end of November 2026: https://nationalbank.kz/file/download/140808 |
| Tokens per page-run | 30,000 input and 6,000 output | Team assumption for planning (several model requests with page context and screenshots). It will be replaced by measured values from the first 30 runs. |

The model is not chosen yet, so the Sonnet price is a planning value. A different provider changes only the price lines.

Cost of one page-run = 30,000 / 1,000,000 x 2.00 + 6,000 / 1,000,000 x 10.00 = 0.12 USD = 54.83 KZT.
Planned model cost for 360 page-runs = 360 x 0.12 = 43.20 USD = 19,739 KZT. An overrun to 3 times the plan means 2 extra plans = 39,479 KZT.

2. Register

Scales: probability is the estimated chance that the event happens during the project. Impact is the lost work in hours and its cost. Expected loss = probability x cost impact.

| ID | Risk | Cause | Consequence | Probability | Impact (h) | Cost impact (KZT) | Expected loss (KZT) | Rank | Owner |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | Evaluation plan too large for the schedule (schedule) | 360 page-runs, two expert labelers, and a study with eight outside developers must fit into sprints 4 to 7. | The testing report for PA4 is late or the study is cut, so RQ1 is only partly answered. | 0.40 | 40 | 100,320 | 40,128 | 1 | Tagishev Aldiyar |
| R2 | Model proposes wrong or harmful repairs (hallucination, regression) | The model invents missing context or ignores the effect of CSS and scripts. | Many candidates are rejected, semantic approval stays below the 80% target, and the hybrid pipeline shows no benefit. | 0.50 | 30 | 75,240 | 37,620 | 2 | Tagishev Aldiyar |
| R3 | API costs and rate limits exceed the plan (cost) | Every run sends several model requests, some with screenshots, and repair loops can repeat. | The budget ends early, runs stop, and the benchmark must be made smaller. | 0.30 | 15 | 77,099 | 23,130 | 4 | Omar Aktoty |
| R4 | Unsafe fetching of target pages (server-side request forgery) | The worker opens addresses supplied by users, and redirects or DNS answers can point to internal addresses. | A request reaches a private or cloud address, the test environment is exposed, and the security requirement is not met. | 0.20 | 25 | 62,700 | 12,540 | 6 | Zharylkassyn Aldiyar |
| R5 | Dynamic pages change between the scan and the re-scan | Pages load content late or contain random elements, so findings cannot be matched by rule, target, and state. | The verification gate accepts bad patches or rejects good ones, and results of RQ2 are not reliable. | 0.45 | 20 | 50,160 | 22,572 | 5 | Zharylkassyn Aldiyar |
| R6 | A team member is unavailable for several weeks (illness, exams) | The plan assumes 10 hours per week from each of three members, with no spare person. | About 30 hours of work are delayed and sprint goals are missed. | 0.35 | 30 | 75,240 | 26,334 | 3 | Omar Aktoty |
| R7 | Model provider outage, price change, or model withdrawal | The system depends on one external provider behind the model-adapter. | Runs stop, the frozen evaluation setup cannot be repeated, and results are hard to reproduce. | 0.15 | 12 | 30,096 | 4,514 | 9 | Zharylkassyn Aldiyar |
| R8 | Expert labelers or developer-study participants are unavailable | The study needs two labelers and eight volunteers outside the team during exam and holiday periods. | Ground truth for precision and recall is delayed, or the study has too few participants. | 0.30 | 16 | 40,128 | 12,038 | 7 | Tagishev Aldiyar |
| R9 | Sensitive page content is sent to the model provider | Pages can contain personal data that is not detected by redaction rules. | Privacy breach, repeat of the evaluation with a clean set, and ethical issues for the report. | 0.10 | 20 | 50,160 | 5,016 | 8 | Omar Aktoty |

Rank 1 is the largest expected loss. Total expected loss of all risks: 183,892 KZT.

3. Calculations

R1: 0.40 x (40 h x 2,508 KZT per hour) = 0.40 x 100,320 = 40,128 KZT.
R2: 0.50 x (30 h x 2,508 KZT per hour) = 0.50 x 75,240 = 37,620 KZT.
R3: 0.30 x (15 h x 2,508 KZT per hour + 39,479 KZT extra model cost) = 0.30 x 77,099 = 23,130 KZT.
R4: 0.20 x (25 h x 2,508 KZT per hour) = 0.20 x 62,700 = 12,540 KZT.
R5: 0.45 x (20 h x 2,508 KZT per hour) = 0.45 x 50,160 = 22,572 KZT.
R6: 0.35 x (30 h x 2,508 KZT per hour) = 0.35 x 75,240 = 26,334 KZT.
R7: 0.15 x (12 h x 2,508 KZT per hour) = 0.15 x 30,096 = 4,514 KZT.
R8: 0.30 x (16 h x 2,508 KZT per hour) = 0.30 x 40,128 = 12,038 KZT.
R9: 0.10 x (20 h x 2,508 KZT per hour) = 0.10 x 50,160 = 5,016 KZT.

4. Response plans (trigger and action)

The three most serious risks by expected loss are R1, R2, R6. Their plans are marked with the word priority.

| ID | Priority | Trigger | Action | Owner |
| --- | --- | --- | --- | --- |
| R1 | priority | At the end of Sprint 5, fewer than 15 of the 30 benchmark pages are labelled, or fewer than 4 developers are booked. | Reduce the benchmark to 20 pages and the study to 4 participants, state this as a limitation in the report, and tell the supervisor in the same week. | Tagishev Aldiyar |
| R2 | priority | On the development set, semantic approval is below 60% after two rounds of prompt changes. | Tighten the patch schema and restrict the model to alternative text, link text, and labels only, add human review for all other changes, and report the result honestly. | Tagishev Aldiyar |
| R3 | normal | The measured cost of the first 30 page-runs is above 1.5 times the planned cost per run, or the provider returns rate-limit errors for more than 5% of requests. | Cap the repair attempts per issue group at 2, batch related findings, use cached prompts, and switch to a cheaper model for the development set. | Omar Aktoty |
| R4 | normal | Any negative fixture of FR-3 is not rejected, or a request log shows a connection to a blocked range. | Stop all public use, add blocking at connection time in the worker network policy, and rerun all negative fixtures before the next release. | Zharylkassyn Aldiyar |
| R5 | normal | The proof of concept shows different gate decisions in repeated runs, or more than 10% of benchmark pages give unstable findings. | Freeze page states with saved snapshots, wait for network idle, exclude unstable pages from the benchmark, and report them separately. | Zharylkassyn Aldiyar |
| R6 | priority | A member logs fewer than 5 hours in a sprint, or is absent for more than one week. | Move that member's Should-level and open Must items to the other two members, drop stretch items, and agree the new split at the next sprint planning. | Omar Aktoty |
| R7 | normal | The provider is unavailable for more than 24 hours, or announces the withdrawal of the chosen model. | Keep the model-adapter interface provider-neutral, save all model responses of finished runs, and switch to a second provider using the same prompts. | Zharylkassyn Aldiyar |
| R8 | normal | By the end of Sprint 4, fewer than two labelers or fewer than 6 participants have confirmed. | Recruit from other groups of the course, schedule short sessions of 30 minutes, and use team members only as labelers for a documented fallback set. | Tagishev Aldiyar |
| R9 | normal | The NFR-3 test shows any sensitive string in a recorded model request, or a benchmark page contains personal data. | Remove the page from the benchmark, extend the redaction rules, delete stored requests, and use only permission-cleared pages and local fixtures. | Omar Aktoty |

5. Notes

The owners are different people: Tagishev Aldiyar owns R1, R2, R8, Omar Aktoty owns R3, R6, R9, and Zharylkassyn Aldiyar owns R4, R5, R7. In the design review each member defends one risk (proposal: Tagishev R2, Omar R6, Zharylkassyn R5).

The risk list of the report (hallucinations, overlapping scanner coverage, inaccessible pages, API costs, dynamic pages) is covered by R2, R5, R3, and R9. Overlapping coverage of axe-core and Lighthouse is handled in the evaluation design and is not a cost risk.
