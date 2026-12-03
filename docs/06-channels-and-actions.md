# 06 — Channels, social, CRM and actions

## Channel integration is core

A single agent configuration may be bound to multiple channels, with explicit differences in audience, capability, allowed tools, tone, business hours and handoff. A channel is an adapter around the same runtime, not a copy of the knowledge base.

| Channel | Initial target | Conditional/later |
|---|---|---|
| Website | Widget, inline, full-page | Rich interactive components |
| Portal | Authenticated embedded chat | Personalized authorized transactions |
| Instagram | DMs, approved public comment replies, available post context | Supported media and campaign details |
| Messenger / Facebook | DMs and supported page comment events | Campaign workflows |
| WhatsApp Business | Inbound service, approved templates and escalation | Permitted commerce/notification |
| Email | Draft/reply, case association | Attachment extraction |
| LinkedIn | Approved organization-page interactions | Additional approved permissions |
| Telegram | Bot-based messaging | Custom workflows |
| SMS, Teams, Slack | Approved messaging integration | Internal/customer-specific actions |
| TikTok | Approved messaging integration where available | Campaign context |
| Voice | Handoff target initially | Voice agent, transcription/synthesis and telephony |

Every social integration depends on current provider policy, app review, scopes, business account eligibility, geographic constraints, rate limits and data retention restrictions. Do not advertise capabilities until the relevant account and API path are approved and tested.

## Event normalization

Preserve tenant/channel-account/provider IDs, event ID, event type, actor, thread and message references, reply-to, post/media/campaign references, payload classification, occurred/received time, signature verification, supported attachment metadata and trace ID. Retain only required metadata and content under retention rules. Verify webhook signatures, reject replays, deduplicate provider events, serialize or version concurrent case updates, and handle out-of-order delivery.

Channel capability registry records supported inputs/outputs, public/private audience, messaging windows, approved template rules, attachment limits, consent/opt-out, rate limits, handover/ownership and delivery receipt semantics. Evaluate at execution time, not just during setup.

WhatsApp policy (Sept 23 2026) requires approved templates outside the 24-hour service window and prompt direct escalation when using automation; regulated-product rules apply. See [official policy](https://whatsappbusiness.com/policy/). MVG-related tobacco use cases must undergo separate policy/legal assessment before any social activation; do not assume eligibility. LinkedIn and Meta access require applicable approval/scopes.

## Social interaction decision

| Event | Policy-controlled behavior |
|---|---|
| Product/campaign question | Resolve post/campaign context, verify regional catalog, respond in permitted mode |
| Ambiguous quote/reply/story | Fetch original if authorized and available; otherwise ask for clarification |
| Public account-specific request | No disclosure; redirect to secure verified channel |
| Complaint | Acknowledge, create/associate support case, escalate by risk |
| Sensitive public incident | Draft for human review |
| Spam/moderation | Apply configured platform-permitted rules, audit |
| Partnership/purchase enquiry | Qualify appropriately and route to team/CRM |
| Unsupported media | Explain limitation and request supported alternative |
| Human request | Initiate available escalation without forced AI steps |

Automation modes: monitor (classify only), draft (approval), assist (selected low-risk topics), automate (approved scope). Mode is evaluated alongside authorization, policy and current conversation owner. A draft can become stale; recheck source facts and channel rules at send time.

## Case and identity continuity

Conversation = provider thread; case = persistent business objective. A case may span conversations after verified association. Maintain structured state independent of model context length: known facts with source, unresolved requirements, prior attempts, commitments, status, selected channel, owner and outcome. Never merge accounts solely on a name, photo or unverified contact detail. Secure expiring handoff token plus authentication can associate an anonymous/social case with a portal subject after verification. Re-evaluate permissions and purpose before transferring history. Human notes are not necessarily customer-visible.

Conversation ownership states: AI eligible, AI executing, review pending, human requested, human owned, resolved, closed. Use atomic transitions and cancel/ignore stale AI output when ownership changes. Provider-supported handover events may stop external automation; if native human activity cannot be observed, expose limitation and require explicit ownership controls. Separate queued, submitted, delivered, failed and unknown message statuses.

## CRM connector

Connect existing Salesforce/HubSpot or selected CRM rather than building a CRM replacement. Configure objects and fields, mapping, direction, scoped read/write grants, record owner, verified identity match rules, duplicate detection, consent, external record links, error/reconciliation and audit. Use explicit data source authority on conflicts. Create/update lead, contact, opportunity, ticket or activity only under an approved typed operation. Do not infer identity or purchase intent as a fact; qualification follows configurable criteria and observed evidence.

## Business action execution

Action has typed schema, allowed principal/role, required data, validation, risk level, confirmation/approval policy, idempotency key, timeout/retry and external result contract.

1. Propose typed action; check authorization, input and scope.
2. Show confirmation or route to approver where required.
3. Reserve budget; create durable action record and idempotency key.
4. Execute through scoped connector; store external operation/result identifier.
5. Reconcile ambiguous timeouts; do not retry an uncertain non-idempotent write blindly.
6. Verify success or failure; report accurate status; audit, release reservation.

Examples: catalog read, order status, create support ticket, book appointment, update approved CRM field, create opportunity, generate quote, cancel subscription, refund (requires explicit limits/approval). Higher-risk operations need explicit consent/confirmation and business-specific policy. No real actions in mockups.

## Marketing workflows

Campaign mapping, product knowledge, regional availability, allowed claims, lead capture, consent-aware follow-up, customer objection clustering, product feedback and attributable conversions. No indiscriminate spam, autonomous public promises or speculative attribution. A conversation may influence conversion but only a verified external event establishes a directly observed outcome.
