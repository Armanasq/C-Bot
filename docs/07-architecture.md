# 07 — Technical architecture and protocols

**Proposed, not implemented.** Prefer modular architecture with durable jobs and clear boundaries over premature microservices. Choose versions and dependencies through a current security/license review.

## System topology

```mermaid
flowchart TD
  A[CMS / documents / SQL / CRM / APIs] --> B[Connector and synchronization layer]
  B --> C[Knowledge and provenance]
  D[Web / portal / social / email / voice] --> E[Channel gateway]
  E --> F[Identity and policy]
  F --> G[Conversation and case state]
  G --> H[Agent runtime and routing]
  C --> H
  H --> I[Model gateway]
  H --> J[Authorized action gateway]
  J --> A
  H --> K[Evidence and output validation]
  K --> E
  E --> L[Inbox and human support]
  M[Control plane: tenant, releases, usage, audit] --> F
  M --> H
  M --> J
  N[Quality and insights] --> M
  G --> N
  K --> N
```

All lines represent conceptual responsibilities; authorization and budget checks must also occur on individual reads, calls and writes. Keep control plane (tenant/configuration/entitlements/release policies) separate from data plane (message execution and ingestion). Use transactional storage for authoritative state and outbox, background jobs for external operations, object storage for permitted artifacts, derived search indexes, cache as non-authoritative. Scale based on measured load.

## Domain model

| Entity | Relationships |
|---|---|
| Tenant / workspace | Owns principals, agents, connectors, policies and usage; isolation boundary |
| Principal / membership | Verified subject, role and attributes within tenant |
| Contact / verified identity link | Customer record with consent and linked channel identities |
| ChannelAccount / ChannelBinding | Provider account, capabilities, assistant config and audience |
| Conversation / Message | Provider thread and normalized event, belongs to case where associated |
| Case | Customer objective, status, owner, verified facts, associated conversations/actions |
| Connector / Source / SyncJob | Auth reference, external system, capabilities, cursor and ingest state |
| KnowledgeItem / Version / Chunk | Source metadata, ACL, effective time, content and derived retrieval |
| Policy / PolicyVersion | Data, action, model, channel, disclosure and budget rules |
| Agent / AgentVersion | Goals, sources, routes, tools, model policy, channels |
| Action / Execution | Typed operation, validation, approval, idempotency, result |
| Evidence / Trace | Claim and source/version references, execution details, privacy-filtered observability |
| Release / Evaluation | Immutable candidate config, knowledge snapshot, checks, approvals |
| UsageEvent / BudgetReservation | Attributable cost, scope and reserved/actual amounts |
| AuditEvent | Actor, purpose, resource, action, outcome and timestamp |

Tenant ID and authorized actor scope are required at every data boundary. Relationship links cannot bypass tenant or data authorization. Store immutable IDs and optimistic concurrency versions; use stable external ID mappings. Separate system-of-record data from caches and derived summaries.

## Interfaces and protocols

| Interface | Recommendation |
|---|---|
| Web/API | Versioned REST + OpenAPI; generated types; explicit errors and request IDs |
| Streaming | SSE for text/status events with abort/reconnect and replay semantics where supported; WebSocket only when bidirectional use requires it |
| Identity | OAuth 2.0/OIDC, PKCE for applicable flows, server-validated token issuer/audience/expiry, short-lived session and revocation |
| Connectors | OAuth/scoped tokens; typed tool input/output; signed webhooks; capability discovery |
| MCP | Optional standardized model-tool/resource integration; pin supported specification version and validate auth/scopes |
| A2A | Optional interoperability with external agents after need and security review; not a mandatory internal protocol |
| Events | Durable outbox, unique event IDs, idempotency, retry, backoff, dead-letter and replay control |
| Observability | OpenTelemetry traces/metrics/logs; correlate ingestion, retrieval, models, tools, channels and cases |
| Authorization | OpenFGA/ReBAC, OPA/ABAC or equivalent; policy decisions enforced by app, SQL and index filters |
| Evaluation | Deterministic assertions + human/LLM judges where appropriate; versioned evidence, model identity and fixtures |

MCP/A2A are not security boundaries. Tool outputs are untrusted; enforce auth and policy regardless of protocol. Prior pitch considered recent versions and agentic advances, but do not hardcode a spec release date or claim compatibility until exact versions are validated.

## Candidate implementation stack

| Layer | Candidate / decision |
|---|---|
| Admin frontend | TypeScript + React/Next.js or Vue; decide based on team and integration needs |
| UI kit | Accessible headless primitives + design tokens; tested custom components |
| Web chat | Shared typed component library and iframe-isolated widget loader; strict origin messaging |
| Backend | FastAPI, Pydantic, SQLAlchemy; typed modular domain/services |
| Primary storage | PostgreSQL, row-level security or equivalent enforcement; tenant keys and transactions |
| Object storage | S3-compatible encrypted object store |
| Retrieval | PostgreSQL full-text + pgvector or Qdrant, hybrid RRF and optional reranker; benchmark before adding OpenSearch |
| Cache / quotas | Redis where needed; atomic reservations/limits with authoritative reconciliation |
| Durable execution | Job queue + transactional outbox; Temporal only if complexity/reliability justifies it |
| Identity | OIDC-compatible IdP such as Keycloak or existing customer provider |
| Policy | OpenFGA / OPA or simpler policy layer meeting requirements; evaluate complexity |
| Model gateway | LiteLLM or typed provider adapters; additional C-Bot policy/budget layer |
| Orchestration | Explicit typed execution graph; optional LangGraph when required; no arbitrary multi-agent complexity |
| Communication | Evaluate Chatwoot integration vs own adapters; preserve ownership and metadata |
| Workflow | Evaluate n8n/custom connectors, verify commercial license |
| Observability | OpenTelemetry, Langfuse, Prometheus/Grafana or equivalents |
| Deployment | Containers; private network and secrets; Kubernetes only when scaling/operational requirements justify |
| Billing | Metering first; payment provider such as Stripe after commercial validation |

No tool/library is selected solely because it is fashionable. Assess licensing, maintenance, security, operational cost, data residency and portability. Avoid vendor lock-in where contracts permit.

## Runtime algorithm

Normalize inbound event → verify identity, channel policy and ownership → construct authorized case context → classify intent/risk → choose live query, direct fact, RAG, tool, clarification or human escalation → reserve resources → execute bounded plan → validate evidence/actions and disclosure → adapt channel response → reconcile delivery/usage → record outcome/trace.

RouteLLM-style learned routing and more recent adaptive router research are candidates, not a production decision. Start with interpretable route policies and evaluate learned routing on a held-out workload. Optimize cost at a fixed quality/security floor; do not choose cheaper models that fail authorization or accuracy tests.

## Contract examples (logical, not finalized API)

| Endpoint or event | Purpose |
|---|---|
| POST /v1/conversations | Start or resume authorized conversation |
| POST /v1/conversations/{id}/messages | Submit message with idempotency key; stream status/result |
| POST /v1/cases/{id}/handoff | Request authorized human ownership |
| POST /v1/sources/{id}/sync | Request scoped sync job |
| POST /v1/releases/{id}/validate | Run required evaluation set |
| POST /v1/releases/{id}/publish | Publish if gates and approval pass |
| POST /v1/actions/{id}/confirm | Confirm typed action; revalidate before execution |
| source.version.staged | New candidate knowledge version |
| policy.revoked | Immediate access revocation/invalidation |
| message.received / message.delivered | Channel event state |
| action.completed / action.failed | Verified external execution |
| usage.reconciled | Actual resource usage recorded |

Error contract includes safe machine code, user-readable message, retryability and trace ID; never leak credentials, private records or internal prompt text. Formal OpenAPI/JSON schemas and version migration policy remain implementation tasks.
