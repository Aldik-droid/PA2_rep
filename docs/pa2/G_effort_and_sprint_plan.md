# Effort estimate and sprint plan (PA2, component G)

Project: LLM-Assisted Web Accessibility Auditor with Automated Fix Suggestions: Comparison with axe-core and Lighthouse
Team: Omar Aktoty, Zharylkassyn Aldiyar, Tagishev Aldiyar (SE-2402)

Version: 1.0.

1. Available hours by name

Source: the Project Sketch (Sketch 6). The value of 10 hours per week for each member is an assumption of the team and must be confirmed.

| Team member | Hours per week | Sprints 1 to 7 |
| --- | --- | --- |
| Omar Aktoty | 10 | 70 |
| Zharylkassyn Aldiyar | 10 | 70 |
| Tagishev Aldiyar | 10 | 70 |
| Team total | 30 | 210 |

The plan covers the weeks 4 to 10 of the course (7 sprints of one week, from 28 December 2026 to 14 February 2027). Week 3 is used for PA2.

2. Comparison of the Must estimate with the available hours

Total capacity: 3 members x 10 h x 7 weeks = 210 h.
Work outside the backlog: documentation and demonstration 24 h (reports for PA3, PA4, ETR and the defense) and evaluation work without code 33 h (labelling, study sessions, analysis). The code for the evaluation is in the backlog (BI-19, BI-20, BI-24).
Hours available for backlog items: 210 - 24 - 33 = 153 h.
Estimate of all Must items: 149 h. Reserve: 153 - 149 = 4 h (2.6 percent).
The Must estimate is smaller than the capacity, but the reserve is small. This is the reason for risk R1 and R6.

3. Reduction of scope

The full backlog needs 185 h, which is more than the 153 h available. Therefore the Should items BI-15, BI-16, BI-14, BI-08, BI-21, BI-25 and the Could item BI-18 (36 h) are outside the plan and are done only if hours remain. The MVP scope in the report is updated as follows: the review queue (FR-12), the comparison view (FR-13), the repair attempt limit (FR-11), screenshots (part of FR-5), the performance tuning (NFR-1), keyboard checks (NFR-5), and the re-run function (FR-15) are stretch goals. Reviewer decisions for the evaluation are recorded by the benchmark-runner and by the labelling files.

4. Milestones

| Milestone | Week | Date | Sprint |
| --- | --- | --- | --- |
| PA2 and design review | 3 | 25 December 2026 (report), 28 December 2026 (slides) | before Sprint 1 |
| MTR, prototype demonstration | 5 | 4 to 10 January 2027 | Sprint 2 |
| PA3, integrated implementation | 6 | 11 to 17 January 2027 | Sprint 3 |
| PA4, testing and evaluation report | 8 | 25 to 31 January 2027 | Sprint 5 |
| ETR, complete project package | 10 | 8 to 14 February 2027 | Sprint 7 |
| Final defense | after week 10 | date to be announced by the department | after Sprint 7 |

The weeks follow the course plan (week 1 started on 7 December 2026). The date of the final defense is not known yet.

5. Sprint plan

Each sprint has a capacity of 30 hours (3 members x 10 hours). Hours are listed as item (hours in this sprint). Documentation and evaluation hours are the fixed non-backlog work.

| Sprint | Dates | Course week | Goal | Backlog items and hours | Backlog estimate (h) | Documentation and evaluation (h) | Capacity (h) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Sprint 1 | 28 Dec 2026 to 3 Jan 2027 | 4 | Repository, CI and fixtures; scan of a fixture page | Omar: BI-03 (3), BI-09 (4), BI-27 (3); Zharylkassyn: BI-05 (10); Tagishev: BI-01 (8), BI-11 (2) | 30 | 0 | 30 of 30 |
| Sprint 2 | 4 Jan to 10 Jan 2027 | 5 | MTR prototype; redaction before any real model request | Omar: BI-23 (6), BI-27 (4); Zharylkassyn: BI-02 (4), BI-04 (6); Tagishev: BI-11 (6), BI-07 (4) | 30 | 0 | 30 of 30 |
| Sprint 3 | 11 Jan to 17 Jan 2027 | 6 | Integrated scan, review, patch and diff (PA3) | Omar: BI-27 (5), BI-12 (4); Zharylkassyn: BI-04 (4), BI-26 (4), BI-24 (2); Tagishev: BI-07 (8), BI-13 (2) | 29 | 1 | 30 of 30 |
| Sprint 4 | 18 Jan to 24 Jan 2027 | 7 | Verification gate on real pages; benchmark-runner | Omar: BI-27 (2), BI-10 (8); Zharylkassyn: BI-20 (9), BI-24 (1); Tagishev: BI-13 (10) | 30 | 0 | 30 of 30 |
| Sprint 5 | 25 Jan to 31 Jan 2027 | 8 | All data recording ready; protocol frozen; PA4 test report | Omar: BI-17 (6), BI-31 (3); Zharylkassyn: BI-20 (3), BI-06 (6); Tagishev: BI-13 (2), BI-19 (8) | 28 | 2 | 30 of 30 |
| Sprint 6 | 1 Feb to 7 Feb 2027 | 9 | Benchmark runs and developer study | Omar: BI-22 (2); Zharylkassyn: -; Tagishev: - | 2 | 27 | 29 of 30 |
| Sprint 7 | 8 Feb to 14 Feb 2027 | 10 | Analysis, final package, demonstration | Omar: -; Zharylkassyn: -; Tagishev: - | 0 | 27 | 27 of 30 |

The sum of the backlog estimates is 149 h, equal to the Must total. BI-06, BI-19, BI-20 and BI-24 are finished before the benchmark runs of Sprint 6. Documentation for PA3 and PA4 has little slack (1 to 2 h per sprint); labelling and recruiting before Sprint 6 are not covered by the 10 h per week, which increases risk R1.

6. Load by member

| Member | Must hours | Documentation (h) | Evaluation work (h) | Total | Capacity |
| --- | --- | --- | --- | --- | --- |
| Omar Aktoty | 50 | 8 | 11 | 69 | 70 |
| Zharylkassyn Aldiyar | 49 | 8 | 11 | 68 | 70 |
| Tagishev Aldiyar | 50 | 8 | 11 | 69 | 70 |

7. Assumptions

The estimates in hours are the estimates of B_product_backlog.md. The hours per week are an assumption. The effect of risk R6 (a member is away) is not included in the plan and is handled by its response plan.
