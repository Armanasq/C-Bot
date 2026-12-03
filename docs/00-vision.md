# 00 — Vision and product principles

**Status:** proposed product baseline, 2026-12-03.

## Thesis

Connect the business once, maintain governed knowledge once, and serve customers wherever they interact. C-Bot is not another chatbot trained on a PDF. It is the application and infrastructure that allows organizations to connect existing knowledge and operational systems, deploy assistants across web and social channels, act through CRM and approved tools, and measure the resulting customer outcomes.

The central problem is fragmented operations: customer questions arrive across web, email, messaging, comments and human support; information lives in separate CMS, document, catalog, database and CRM systems; answers, permissions and costs become inconsistent as channels multiply. Customer-service AI must support task completion, preserve access to people, and fail gracefully when evidence or permissions are insufficient.

## Positioning

Working brand: C-Bot. Proposed tagline: **One knowledge core. Every customer channel.**

Five integrated pillars (one application, not separate products):

- **Knowledge:** source synchronization, live data, classification, provenance and freshness.
- **Engage:** customer-facing web, portal and social interfaces plus unified inbox.
- **Actions:** typed business operations, CRM, approvals and workflow execution.
- **Control:** identity, data access, release safety, security, cost and usage controls.
- **Insights:** demand, quality, support and commercial outcomes.

Customer-facing simplicity is the product; sophisticated authorization, retrieval, lifecycle and routing belong under the surface. The five pillars do not dictate the sidebar or the backend deployment topology.

## Origin: MVG as a reference implementation

The existing MVG assistant requirements inspired this design: public and private knowledge, FAQ and structured product-price retrieval, automatic content updates, correct source URLs and titles, language handling, human-facing administration, model configuration, usage protection, and automated evaluation. Prior discussions identified incorrect synthesized links, stale or incomplete catalog answers, public/private leakage risks, answer formatting, cost concerns and regression testing needs. These observations are design inputs, not a fresh audit of the production service. This repository must not contain client datasets, confidential messages, credentials, actual customer conversations or proprietary code without authorization.

The platform milestone is a second organization operating from configuration rather than customer-specific modifications to the core. A migration of MVG requires explicit approval, contract/IP review, isolated test fixtures, and separate production validation.

## Product principles

1. **One logical core, not one physical database.** Existing systems remain authoritative for live transactions and sensitive records.
2. **Access is enforced outside the LLM.** Permissions, source scopes and tool grants are verified before retrieval/execution and before disclosure.
3. **Reliability before breadth.** Prove a narrow set of customer journeys, including failure and human transfer, before expanding channels.
4. **Do not invent business facts.** Structured values come from authoritative data; source links are canonical, not translated or generated.
5. **Customer outcome over containment.** Make the best available resolution path, including human support, explicit.
6. **Context is governed.** A verified case may span channels, but identities, permissions and consent do not automatically transfer.
7. **Change is observable and reversible.** Content releases, configuration and evaluations have provenance. Security revocations are never rolled back.
8. **Predictable cost.** Track all attributable costs, reserve execution budgets and enforce conservative hard limits.
9. **Progressive complexity.** A business owner sees goals, knowledge and channels, not embedding internals. Developers can inspect and extend.
10. **Accessibility, localization and privacy are requirements, not post-launch refinements.**

## Scope and anti-goals

C-Bot complements existing CMS, CRM, helpdesk and business systems; it should not rebuild an entire CRM, marketing platform, enterprise search suite or contact center. Do not promise universal social access, unrestricted autonomous agents, zero hallucinations, guaranteed savings or guaranteed legal compliance. A new connector must declare its supported capabilities and restrictions rather than emulate unsupported ones.

Competitive parity means the relevant customer journeys work coherently, not that every feature from large vendors is copied. The defensible bets are data consistency, post-aware social context, verified cross-channel case continuity, evidence-backed answers/actions and operationally useful demand intelligence. All are hypotheses until tested.
