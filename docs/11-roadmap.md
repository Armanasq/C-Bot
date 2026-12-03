# 11 — Delivery roadmap and decisions

No schedule or staffing estimate is established. Priorities are provisional product decisions. Build and verify incrementally; P0 commercial scope includes social connectivity, but each approved channel is a separate capability.

## Milestones

| Stage | Deliverable | Exit gate |
|---|---|---|
| M0 Design and prototype | Connected admin/customer UI, synthetic data and persistent simulated interactions | Major journeys, keyboard/mobile states and explicit simulation boundaries reviewed |
| M1 Core foundation | Tenant, identity, source and knowledge services, public/private access, evidence and limits | Synthetic second tenant without code fork; critical isolation and canonical source tests |
| M2 Initial web product | Widget, inline/full-page/portal, guided onboarding, knowledge sync, read-only live data, human escalation | Independent organization setup; tested authenticated and anonymous journeys |
| M3 Social and inbox | Approved initial Meta messaging integration, channel gateway, cases, owner/handoff, public interactions where allowed | Real approved-account tests for channel policy, dedupe, delivery and handover |
| M4 Actions and CRM | Initial CRM integration, scoped read/write, approvals, booking/ticket/lead | Verified external outcomes and no duplicate/false-success tests |
| M5 Differentiation | Post-aware context, knowledge impact, regression release gates, demand insights, adaptive routing | Comparative benchmark and pilot evidence, documented limits |
| M6 Expansion | Voice, extra channels/connectors, enterprise/private deployment, agency platform | Validated demand, licensing, security and operational readiness |

M1–M3 are initial commercial baseline; M4–M5 build stronger business value. M0 is not a deployed product. Use task IDs from requirements, with owner, dependencies, acceptance tests and status. Define production architecture after validating workload.

## Decisions recorded

| ID | Decision | Rationale / revisit condition |
|---|---|---|
| ADR-01 | One logical knowledge core; live systems remain authoritative | Consistency without forced data migration; revisit specific storage and source authority by use case |
| ADR-02 | Tenant and policy enforcement outside LLM | Security invariant, not optional |
| ADR-03 | Separate case from conversation | Cross-channel continuity and ownership |
| ADR-04 | Social is first-class; capability registry | Provider differences and commercial relevance |
| ADR-05 | Typed actions and verified external results | Avoid hallucinated success and duplicate writes |
| ADR-06 | Canonical evidence resolution and risk-based verification | Fix recurring source/accuracy issues without unnecessary inference |
| ADR-07 | Versioned release + immediate revocation | Safe knowledge change without restoring removed access |
| ADR-08 | Modular backend, durable jobs; avoid premature microservices | Reduce operational overhead; revisit on measured scale |
| ADR-09 | Progressive disclosure and seven primary navigation areas | Simplicity for owners, depth for advanced users |
| ADR-10 | Reuse infrastructure selectively | Focus proprietary engineering on differentiated features; license/security review |
| ADR-11 | No public uniqueness or performance claims without validation | Avoid misleading product marketing |
| ADR-12 | Human escalation and transparent outcome metrics | Customer trust and measurable business value |

These are proposed decisions from design discussions, not formal company approvals. Record changes in ADRs with alternatives, consequences and evidence.

## Open decisions and blockers

- Exact initial buyer segment, customer interviews, willingness to pay, pricing and pilot commitments.
- Ownership/IP and client authorization for any MVG migration or use of existing code/data.
- C-Bot name/domain/trademark clearance.
- Frontend framework, hosting, identity provider, storage/index, authorization and worker technology selection.
- Which initial CMS, SQL, CRM and social providers are approved and commercially viable; channel policy restrictions.
- Production data regions, retention, compliance, SLAs and support model.
- Actual competitor trial accounts and comparable benchmark workloads.
- Engineering capacity and milestones; no delivery estimate assumed.
- Existing prototype files and pitch deck are not yet imported into this repository.
- Independent reviewers were not available in prior sessions; separate UX/security/engineering lenses are proposed, not independent review evidence.

## Release readiness checklist

Product: validated user journey, supported scope, accurate claims. UX: end-to-end interactions, no empty/dead screens, accessibility, localized layouts, mobile, recovery. Engineering: auth, tenant isolation, typed contracts, idempotency, signed events, budgets, tests, observability, backups and recovery. Social: approved accounts, current policies, real provider tests and human handover. Privacy/legal: data flows, DPA/subprocessors, retention, consent, rights handling, required reviews. Commercial: defined outcomes, costs, billing and support. No production release based solely on a polished mockup.
