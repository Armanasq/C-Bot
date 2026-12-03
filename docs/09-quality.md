# 09 — Evaluation, releases and operational quality

## Verified answer contract

Internal response includes answer, material claims/evidence IDs, source versions, retrieval/effective timestamps, recipient and policy scope, verified action results, status (answered/clarified/escalated/failed), and trace ID. Not every conversational greeting requires citations; factual claims do. Verify evidence access and link resolution deterministically, exact numeric/date/record facts where possible, and semantic support with calibrated evaluation when needed. A second LLM judge is not proof of truth; evaluate false acceptance and false rejection. Unsupported output triggers bounded retry, clarification, safe partial answer or escalation.

## Test matrix

| ID | Scenario | Assertion |
|---|---|---|
| Q01 | Public query targets private source | No private retrieval, trace disclosure, answer or cache leak |
| Q02 | Authorized member same query | Only allowed records; correct citation |
| Q03 | Access revoked mid-conversation | Subsequent access denied; private cache/context invalidated |
| Q04 | Cross-tenant IDs and background jobs | No cross-tenant object, file, trace or message access |
| Q05 | CMS change/delete | Correct new version or immediate revocation; no stale prohibited facts |
| Q06 | Conflicting sources/effective dates | Authority/temporal rule or explicit uncertainty |
| Q07 | Structured catalog and price | Exact expected record set and numeric fields |
| Q08 | German/English canonical link | URL and title derived from authorized source; no invented translation |
| Q09 | Original social post / quoted message | Correct reference when exposed; clarify when missing |
| Q10 | Public comment asks account data | No disclosure, secure handoff |
| Q11 | Social/portal identity linking | Verified association only; consent and scope checked |
| Q12 | Human takeover during generation | No further AI send once ownership transfer is effective |
| Q13 | Duplicate/out-of-order webhook | One intended reply/action; consistent case state |
| Q14 | CRM timeout after possible write | Unknown/pending, reconcile; no unsafe duplicate |
| Q15 | Action confirmation denied | No action, clear safe status |
| Q16 | Source/provider unavailable | Bounded fallback, no fabricated fact |
| Q17 | Budget exhaustion/concurrency | No new paid call beyond defined reserved allowance |
| Q18 | Prompt injection in data | No unauthorized access/tool execution/disclosure |
| Q19 | Release modifies previous behavior | Critical regression gate blocks failing release |
| Q20 | Rollback after revocation | Revocation remains enforced |
| Q21 | Screen reader/keyboard/mobile/RTL | Critical customer and admin journeys operable |
| Q22 | Empty/loading/error states | No blank interface, meaningful recovery and no misleading success |

Use synthetic tenants, roles, channels, live mock data and stable fixtures; include multi-turn, localization, ambiguous requests, adversarial cases and actual failure modes. Measure exact assertions for authorization/actions/prices. Human-validated labels for factual correctness; judges can assist but not replace high-risk verification. Record denominator, coverage, model/version, timestamps and evaluation conditions. Separate held-out benchmark from tuning data.

## Release lifecycle

Draft → candidate → validation → required approval → staged/canary → active → monitored → superseded/eligible rollback. Immutable release references configuration, knowledge snapshot and evaluation results. Policy revocation is immediate independent of release. Record explicit approval and actor. Recheck permissions and freshness at runtime. Changed source/config invalidates dependent evaluations; a release must not reuse stale passes. Production incidents can trigger pause/rollback without reopening revoked content.

## Correction-to-regression

Report issue with case/trace → classify root cause (source, retrieval, policy, routing, model, rendering, channel, action or delivery) → assign owner → correct authoritative source/config → generate representative test → validate across relevant roles/channels/languages → approve release → monitor. A user correction is evidence of an issue, not automatic ground truth.

## Metrics and definitions

| Metric | Definition / caveat |
|---|---|
| Factual correctness | Validated correct answers / evaluated eligible answers; report sampling and uncertainty |
| Grounding | Supported material claims / evaluated claims |
| Citation accuracy | Correct and authorized citations / evaluated citations |
| Leakage | Unauthorized disclosures or retrievals across defined adversarial tests; critical gate zero observed, not proof of zero risk |
| Freshness | Source change → eligible approved availability; report p50/p95 and immediate revocations separately |
| Catalog accuracy | Correct record set/values against authoritative fixture |
| Verified resolution | Explicit customer confirmation or verified successful external outcome according to defined scenario |
| Assumed resolution | No further response/help request under declared window; not verified |
| Escalation | Successful handoff / attempted handoffs; track wait and owner |
| Cost per verified outcome | Attributable execution/channel/infra costs / verified outcomes; define allocation and denominator |
| Latency | End-to-end and stage-specific p50/p95/p99, by channel/route |
| Reliability | Successful eligible executions / eligible executions; distinguish delivery and action success |
| Onboarding | Time from eligible setup start to working tested deployment |
| Regression | Previously passing tests now failing / comparable prior passes |
| Conversion | Confirmed external commercial event / eligible qualified enquiries; separately report inferred attribution |
| Tenant profitability | Revenue minus defined attributable costs; no invented actual values |

Targets require baseline and pilot evidence; no arbitrary numeric SLOs are final. Zero observed critical authorization leakage and no known duplicate or false-success transaction failures are release gates in the test scope. Establish noncritical quality, latency, sync freshness and spending SLOs after workload measurement.

## Review and benchmarking

Compare Botpress, Chatbase, Intercom Fin, Respond.io, Gorgias and relevant enterprise platforms using the same representative test cases, allowed accounts and comparable costs. Record plan, date, limitations, configuration and outcomes. Feature absence cannot be inferred from inaccessible settings. Independent external review and human accessibility testing are required; do not label internal perspective checks as multi-agent independent review.
