# 08 — Security, privacy and governance

## Authorization invariants

- Enforce verified tenant, principal, resource and operation at API, retrieval, database, cache, storage and action boundaries. Never trust a client-supplied role, unverified account ID or prompt.
- Public sources require explicit classification and publication. Unknown permissions deny access. Source ACL and local policy combine conservatively.
- Apply document/chunk/row/field filtering before returning content to the model. Revalidate at response, tool use and identity/role changes; propagate revocation without waiting for a content release.
- Scope derived indexes, embeddings, caches, case summaries, trace access, exports and evaluation fixtures. Permission-safe cache key includes tenant, authorized scope, applicable data/policy version and relevant context.
- No cross-tenant association or access, including indirect IDs, attachments, analytics, background jobs, prompts and model fallback.
- Rollback cannot resurrect revoked access, deleted personal content or expired policy.
- Provider/model selection must respect permitted data categories and residency/processing policies.

## Threat and failure model

| Threat / failure | Required mitigation/test |
|---|---|
| Cross-tenant/role leakage | Negative tests at every object boundary, query filter, storage and cache |
| Insecure widget identity | Server-minted short-lived authenticated session; issuer/audience/expiry verification; signed association; strict origins |
| Prompt injection from documents, websites or social posts | Treat content as untrusted evidence, never authority; tool schemas, policy enforcement, least privilege and output validation |
| Malicious connector URL / SSRF | Network egress controls, allowed schemes/hosts, redirect and DNS/IP validation; block metadata/private endpoints unless explicitly approved |
| Secret exposure | Vault/secret references, rotation/revocation, no credentials in frontend, logs or exported traces |
| Webhook forgery/replay | Verify signature, freshness, deduplication and account mapping |
| Duplicate payment/CRM/booking | Idempotent writes and reconciliation; explicit uncertain state |
| Human/AI response race | Atomic ownership transition and send-time check; provider limitations visible |
| Budget race | Atomic conservative reservation, in-flight accounting and reconciliation |
| Malicious links/HTML | Canonical trusted references, schema rendering, URL validation/sanitization, sandboxed widget |
| Account merge error | Verified identity linkage, audit and reversible association where safe |
| Stale content and conflicting policies | Freshness checks, authority precedence and explicit uncertainty |
| Provider outage or abuse | Bounded retry, fallback, circuit breaker, rate limit and monitoring |
| Excessive retention | Purpose-specific retention, deletion propagation and minimized traces |
| Model/tool overreach | Tool-specific policy/approval, no unconstrained credentials or SQL |

## Usage governance

Limit by tenant, workspace, agent, channel, principal, IP/API key and operation as appropriate. Define rate, concurrency, token/context, time, tool-call and monetary limits. Reserve conservative projected costs atomically before paid execution, including retries, tools and in-flight work; reconcile provider charges and expose estimate vs actual. Account for models, embeddings, voice, channel provider fees, infrastructure and storage as applicable. Define exclusions/delayed billing precisely; do not claim perfect hard monetary caps for uncontrolled third-party fees. Degraded mode: stop paid execution, route to available human or approved non-inference fallback. Alerts, reset periods and exceptions are explicit and audited.

## Privacy and compliance

Data minimization, purpose limitation, access/retention policies, consent and opt-out, configurable data regions, encryption in transit/at rest, least-privilege processor access, incident handling, exports and deletion workflows, redaction of traces, data processing agreement and subprocessor review. European deployments require GDPR assessment and applicable AI/transparency/consumer/channel legal review; do not claim compliance from architecture alone. Separate demo/test data from real data. Real customer data and production access require approval.

## Governance UX

Policy simulator evaluates actor, channel, resource and proposed action; show safe explanation and version without exposing restricted content. Role editor has scope preview. Audit filters by time, actor, resource and outcome; exports are authorized and redacted. Model settings show approved categories/provider/location. Budget controls show used/reserved/available and fallback. Release gates cannot be bypassed without documented, scoped emergency process; never permit bypass of hard authorization or safety rules.

## Verification references

Use OWASP LLM/agentic application security guidance, OAuth/OIDC standards, provider policies, WCAG for usable controls, and applicable GDPR text (see research register). Threat model, penetration test, dependency scan, secret scan, data flow review and production incident response remain required before enterprise launch.
