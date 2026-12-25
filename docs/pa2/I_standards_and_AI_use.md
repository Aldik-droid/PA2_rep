# Standards mapping and AI Use Statement (component I)

## ISO/IEC/IEEE 29148 (requirements), based on the public overview
| Guidance | Where applied |
|---|---|
| Unambiguous, identifiable requirements | A_SRS: FR-1 to FR-17, NFR-1 to NFR-6 |
| Verifiable requirements | Acceptance criterion and test identifier for each row |
| Traceability | Source column in A_SRS; H_traceability |
| Prioritisation | MoSCoW in A_SRS and B_product_backlog |

## ISO/IEC/IEEE 42010 (architecture description), based on the public overview
| View or element | Stakeholder concern |
|---|---|
| D1 context | Users and external systems |
| D2 container | Separation of browser work, model calls and storage (NFR-2, NFR-6) |
| D3 component | Safe patching (FR-8, FR-10) |
| D4 sequence | Behaviour of the core scenario |
| D5 data model | Traceability and retention (NFR-3, NFR-4) |
| E decision records | Architecture rationale |

This is a mapping, not a claim of conformity.

## Check of national requirements (team review)
The team identified the Law of the Republic of Kazakhstan No. 94-V of 21 May 2013 "On personal data and their protection" as applicable, because audited pages may contain personal data. The design responds with redaction before model requests and 24-hour retention (NFR-3). This is the team's own review; it was not checked with the supervisor, and compliance has not been verified.

## AI Use Statement
Anthropic Claude was used on 24 December 2026 to review the PA2 files, correct the backlog and sprint plan. OpenAI Codex was used earlier to draft and organise the PA1 report. The team must review, run and be able to explain every part.