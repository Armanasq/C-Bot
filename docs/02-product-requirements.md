# 02 — Product requirements and feature catalogue

**Status:** target requirements, not shipped features. P0 = initial commercial baseline after internal milestones; P1 = differentiation/expansion; P2 = enterprise/ecosystem. Social is an initial product requirement, not a late add-on. Exact supported providers depend on approval.

## Personas and jobs

| Persona | Job | Success criterion |
|---|---|---|
| Organization owner | Deploy and operate an assistant across channels | Configure without core-code modifications; understand costs and health |
| Knowledge manager | Maintain accurate and scoped information | See sync/version/permission state; test and approve changes |
| Customer support employee | Resolve issues with context | Take over reliably, see evidence and case history; no forced repetition |
| Social/marketing manager | Engage safely and capture demand | Review contextual replies, approve high-risk posts, track outcomes |
| Sales team | Convert enquiries into qualified opportunities | Verified CRM write, duplicate detection, attribution and follow-up consent |
| Developer | Connect custom systems and inspect execution | Typed contracts, trace IDs, test environment, scoped keys |
| Security/IT administrator | Govern identities, sources and actions | Policy tests, audit history, revocation and budgets |
| Customer | Receive relevant answers or complete tasks | Useful answer/action, clear limitations, accessibility, direct human access |
| Agency/reseller | Deploy multiple customer workspaces | Template reuse and tenant-specific identity, brand, data and billing |

## Complete capability map

| ID | Priority | Capability | Requirements |
|---|---|---|---|
| TEN | P0 | Tenancy | Organizations, workspaces, departments, members, invites, tenant isolation, quotas, branding; P2 reseller hierarchy |
| CON | P0 | Data connectors | Web/CMS, files, read-only SQL, REST/webhooks; authenticated connectors; later CRM/ERP, GraphQL, SFTP, MCP, cloud and custom SDK |
| KNOW | P0 | Knowledge | Collections, categories, tags, ownership, metadata, chunk/record views, hybrid search, canonical source references, duplicate/exclusion rules |
| SYNC | P0 | Synchronization | Scheduled/manual/webhook updates, progress, failure/retry, deltas, deletion/revocation, freshness, history |
| AUTH | P0 | Identity/access | Public/authenticated/private audiences, tenant and document scopes, RBAC/ABAC, source ACLs; row/field controls for structured data |
| AGT | P0 | Assistants | Name, purpose, prompt/guidance, audience, collections, tool grants, locale, model, memory, escalation, channel bindings, draft/version |
| ROUTE | P0 | Routing | Clarify ambiguous intent; direct verified facts, live SQL/API, hybrid RAG, business action, escalation; configurable routes |
| MOD | P0 | Model gateway | Provider abstraction, credentials, model policies, routing, fallback, token/request limits, traceable identity |
| WEB | P0 | Web frontend | Floating widget, inline embed, standalone page, authenticated portal, SDK/integration snippets, rich responses, accessibility |
| SOCIAL | P0 | Social messaging | Approved Instagram/Messenger/WhatsApp account integration, DMs and supported public interactions, capability flags, ownership |
| INBOX | P0 | Unified inbox | Queue/filters, cases, assignments, human takeover/resume, notes, summaries, business hours, escalation status |
| LIVE | P0 | Live data | Typed read-only business queries, freshness, authorization, authoritative numeric values |
| COST | P0 | Usage | Tenant/agent/user/channel/IP/key limits, token and concurrency caps, reservations, spending alert, kill switch, metered usage |
| QA | P0 | Quality | Evidence checks, test datasets, role/channel previews, failed-case analysis, release gates for initial safety controls |
| OPS | P0 | Operations | Health, retries, audit, logs/trace IDs, development/staging/production configuration, status and recovery |
| PRIV | P0 | Privacy | Retention, consent, redaction, deletion/export, scoped logs, regional configurations |
| ACT | P1 | Business actions | Typed writes, lead/ticket/booking, confirmations/approvals, idempotency, external outcome validation |
| CRM | P1 | CRM | Verified contact association, mapping, read/write access, deduplication, opportunity and case timeline, conflict handling |
| FLOW | P1 | Workflow builder | Triggers, conditions, reusable steps, schedules, API calls, human approvals, retry and compensation |
| CONTEXT | P1 | Social intelligence | Post/campaign and reply references, supported media, comment moderation and public/private routing |
| RELEASE | P1 | Knowledge lifecycle | Versioned knowledge, effective dates, impact analysis, staged approval, targeted regression and rollback |
| INS | P1 | Analytics | Quality, cost, conversion, resolution, customer demand, content gaps, campaign and team views, exports |
| CORR | P1 | Continuous improvement | Correction-to-regression, source owner assignments, approved changes, follow-up monitoring |
| VOICE | P2 | Voice | Transcription, synthesis, telephony/voice handoff, consent and usage; provider limitations |
| DEV | P2 | Developer ecosystem | SDKs, CLI, webhooks, API keys, custom integrations, connector/plugin ecosystem |
| DEP | P2 | Infrastructure choices | Managed SaaS, private cloud and self-hosted options, BYO providers/data, residency, deployment automation |
| BILL | P0/P2 | Commercial | Initial subscription/usage accounting; later automated billing, invoices, white-label, reseller entitlement/marketplace |

## Assistant templates

Knowledge FAQ; database/catalog; price/availability; customer support; sales/qualification; form/booking; social/campaign; internal HR/IT; document; analytics; workflow; voice. A template sets defaults for tools, sources, goals, channels and evaluation scenarios; it does not create independent data stores.

## Flagship behaviors

### Knowledge publishing
A source owner makes a change. The connector identifies changed records and relationships, validates schema/ACLs, calculates affected known dependencies and candidate historical cases, tests impacted behavior, and publishes approved knowledge versions. Live transactional facts still use freshness contracts. Revocations/deletions can block immediately and cannot be undone by ordinary rollback.

### Verified answers
Every material factual claim has an internal evidence reference where appropriate. Canonical titles/URLs are resolved from source metadata. Numeric/transaction facts are checked deterministically when possible. Unsupported claims cause bounded retry, clarification or human escalation. Citation existence alone is not entailment. Verification is risk-aware, not an unconditional extra model call.

### Social context
Preserve source platform, account, original post/comment/message relationship, campaign identifier and available attachment metadata. Resolve references only through authorized APIs. Handle unsupported media and missing context honestly. Public reply policies differ from private messaging. Account modes monitor, draft, assist and automate are independent of agent permissions.

### Case continuity
A case contains purpose, verified identity association, authorized structured facts, history references, commitments and outcome. Multiple channel conversations may link to one case only with a verified relationship and purpose limitation. Access is recalculated when channel or actor changes.

### Demand Radar
Cluster recurring unresolved questions, objections and complaints. Provide source conversations subject to access, possible content/data/action gap, impact counts and responsible owner. Deduplicate and avoid exposing sensitive text unnecessarily. Approved correction produces a regression test and release proposal. Trend or causal claims require valid denominators and evidence.

### Financial control
Track costs per tenant, assistant, channel, case and operation. Reserve maximum authorized estimated costs before paid calls; reconcile actuals. On exhaustion use only configured non-paid fallback, safe human route or clear refusal. No hidden paid retries after limit.

## Cross-cutting acceptance requirements

- Every editable screen has meaningful loading, empty, error, permission-denied and success states.
- Every destructive or sensitive action has appropriate confirmation, scope and audit record.
- Navigation, labels, keyboard, touch and screen-reader semantics are consistent; use real controls rather than clickable decoration.
- All channel/data integration claims describe supported and unsupported capabilities.
- Synthetic data is clearly marked in demos; prototype interactions are not real authentication, live data or deployed integrations.
- Tests verify end-to-end outcomes rather than relying on prompt instructions or Jira-style completion states.
