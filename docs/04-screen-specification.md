# 04 — Screen and journey specification

All screens below are target design, including interactions and empty/error/permission states. The earlier prototypes are illustrative, not evidence of a complete implementation.

## Workspace shell and onboarding

| Screen | Core content and interactions |
|---|---|
| Welcome / organization creation | Name, workspace, locale, region/timezone, use case, trial/plan disclosure; cancel and resume |
| Setup checklist | Connect source → classify → configure assistant → test → deploy; persistent progress, actionable blocker, skip optional step |
| Overview | Open cases, channel health, source freshness, releases, alerts and budget; clickable drill-down with consistent filters; no fake KPIs |
| Workspace switcher | Search organization/workspace; explicit context, access restrictions, unsaved draft warning |
| Notifications | Sync failures, pending approvals, spend, quality regressions; acknowledge, filter, link to affected entity |

## Assistants

| Screen | Core content and interactions |
|---|---|
| List | Search, status, audience, channel, last release, owner; create/duplicate/archive |
| Create | Template or blank; name, goal, data scope, audience, default language, approval/handoff |
| Configuration | General, knowledge, behavior, routes, models, actions, channels, appearance and advanced tabs; save draft and diff |
| Routing/workflows | Typed nodes, conditions, tools, retry/error branch, approval, validation of missing or cyclic dependencies; execution preview |
| Playground | Select role, locale, channel, case/fixture, knowledge version and model; send messages, inspect trace/evidence, compare candidate versions, add test |
| Test suite | Cases and datasets, expected outcome, filters by risk, multi-turn execution, failed evidence, add from incident, repeat |
| Releases | Draft vs active, changes, approval, gate status, deploy/canary/rollback, immutable release history |

## Knowledge

| Screen | Core content and interactions |
|---|---|
| Sources | Connector type, owner, audience, freshness, status, last sync, record counts; add/sync/pause/inspect |
| Connect source | Choose CMS, URL, file, SQL, REST or supported connector; permissions and credential grant, connection test, sample/schema preview, classification |
| Collection browser | Tags, categories, folder/group, search, ACL filters; bulk classification requires review |
| Item detail | Source ID, canonical link, title, version, timestamps, audience, excerpt/record, associated agents, lifecycle |
| Sync jobs | Job timeline, cursor/watermark, added/updated/deleted/rejected counts, errors, safe retry |
| Knowledge releases | Diff, candidate affected responses/agents, tests, approvals, publication; emergency revoke separate from release |
| Data quality | Duplicate/conflict/stale/broken-link signals, assigned owner, resolve or dismiss with reason |

## Connections

| Screen | Core content and interactions |
|---|---|
| Integration catalogue | Categories: data, CRM, social, automation, model providers; search and capability indicators |
| Connection setup | OAuth/API authorization, scopes, account selection, environment, test and revoke; no raw secret display |
| Social account | Account status, supported events, messaging windows/templates, allowed topics, mode, business hours, ownership rules |
| Social context/campaigns | Authorized post/campaign identifiers, product associations, audience, region, effective dates, response policy; unsupported metadata indication |
| CRM mapping | Objects/fields, read/write grants, identity match rules, duplicate policy, sample mapping and test |
| Web deployment | Widget configuration studio, preview, embed snippet, domain allowlist, auth setup, version and test |
| API/developer | Scoped key creation/revoke, webhook configuration, event replay controls, docs and recent errors |

## Inbox and customer operations

| Screen | Core content and interactions |
|---|---|
| Inbox | Multi-channel queues, search, priority, unread, SLA/business hours, ownership and status filters |
| Conversation | Message timeline, channel context, reply composer, approved draft, attachments, evidence, delivery states and retry; internal notes separated |
| Case detail | Goal, linked conversations, verified identity, assigned owner, known facts, open tasks, outcome and escalation history |
| Customer profile | Authorized CRM/contact information, identity verification state, linked channels, consent, timeline; association requires verification |
| Public/social approval | Original post/comment if available, proposed reply, evidence and risk, edit/approve/reject; policy rechecked at send time |
| Handoff | Explicit automation pause, human assignment, context summary, response status, resume decision and audit |
| CRM actions | Preview typed inputs and authorized fields; confirm; pending/verified success/failure; link to external record |

## Insights

Overview with date range, tenant/agent/channel filters, definition tooltips and data freshness. Drill down to customer outcomes, channel performance, factual accuracy, demand clusters, costs, conversion, failed actions and handoffs. Display sample size and missing/unclassified events. Demand detail links to authorized conversations, source ownership, suggested correction and regression creation. Export scoped metrics without exposing personal data unnecessarily.

## Settings / Control

Organization branding and locales; user/team membership; roles and policies with simulator; SSO/OIDC configuration; model providers and approved model policies; budget limits and fallback; retention/export/deletion and consent; billing/entitlements; audit log; environments, service health, webhooks and operational settings. Consequential actions require appropriate authorization and confirmation. Tenant role changes invalidate relevant cached permissions.

## Customer-facing surfaces

| Surface | Required interaction |
|---|---|
| Floating website widget | Launcher, expand/collapse, welcome, suggested questions, chat, source references, feedback, retry/stop, human help |
| Inline assistant | Shared chat in host page; no overlapping page layout; adapt container width and host theme |
| Full-page assistant | Larger conversation workspace, history, source/detail panel, rich components, mobile layout |
| Authenticated portal | Sign-in through trusted host/backend, session expiry/logout, role-specific answers and authorized transactions |
| Mobile | Safe-area composer, touch controls, virtual keyboard, scroll-to-latest, long text and accessible focus |
| Social surfaces | Native supported text, cards/links/templates, public-to-private or secure portal handoff, human transfer |
| Studio preview | Desktop/mobile, public/private persona simulation (not real auth), snippet and deployment status |

### Example journey A: source to deployment

Connect CMS using approved access → preview sample and permissions → classify public/restricted → ingest → configure an assistant → select web and supported social channel → run role-specific evaluations → approve release → publish → verify one public query and one private query → inspect outcome and spend.

### Example journey B: social to CRM

A customer asks about regional availability under a campaign post → normalize event and resolve original post if accessible → retrieve live catalog under public policy → generate a verified answer or clarify → eligible private conversation/secure sign-in for account data → verified case association → qualification and authorized CRM action → confirmed external result → human takeover if requested.

### Example journey C: incident to correction

User flags incorrect answer → open trace and exact source version → classify root cause → owner corrects source or config → create regression test including relevant roles/channels → approve candidate release → validate → monitor affected cases. Never auto-publish unreviewed user corrections.

### Edge-state matrix

| State | UX behavior |
|---|---|
| No source/agent/channel | Clear next action and explanation, not an empty dashboard |
| Connector unauthorized/revoked | Disable affected operation; offer reauthorization if allowed |
| Source stale/unavailable | Show freshness and safe fallback; never fabricate current fact |
| Private request unauthenticated | Secure login/handoff, no confidential hints |
| Social post inaccessible | Explain missing reference and ask clarification |
| Provider failure | Bounded retry, safe fallback and status |
| Budget exhausted | Explicit configured fallback; block paid calls |
| Human ownership | AI paused and visible; no automatic competing reply |
| Draft not tested | Publishing blocked with concrete remediation |
| Action uncertain | Pending/reconciliation state, not success |

## UI interconnection rules

All details must use consistent entity IDs; navigation from case to evidence, source, release, trace, CRM record and channel preserves tenant scope and filters. A release references the precise assistant configuration, knowledge snapshot and policies. A connector health alert links to its sync job; a demand cluster links to evidence and owner; a budget alert links to relevant usage events. No screen should be a dead end or decorative placeholder in a functional prototype.
