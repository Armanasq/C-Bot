# C-Bot

**One governed knowledge core. Every customer channel.**

C-Bot is a proposed multi-tenant customer intelligence and engagement platform connecting organizational knowledge, live business data, customer-facing assistants, social media, CRM and business actions.

Public product design repository containing design decisions, research, requirements, verification plans and static interactive prototypes. It is not a production service or live integration.

## Core product workflow

C-Bot is a platform for organizations to build, configure, test and publish their own AI assistants and agents. It is not a single chatbot or primarily an engineering operations dashboard.

1. Connect organizational knowledge and live data (websites, CMS, documents, databases and APIs).
2. Create and configure an assistant: purpose, behavior, knowledge, access and allowed actions.
3. Test the customer experience and verify permissions.
4. Publish to the appropriate web, portal, messaging or social channels.
5. Manage conversations, quality, usage and operational incidents.

The primary interface should prioritize assistant creation and deployment. Knowledge governance, release verification, auditing and incident review are supporting capabilities, progressively disclosed according to role and task.

## Interactive prototypes

- [v0.3 — Control Desk](https://armanasq.github.io/C-Bot/)
- [v0.4 — Review workspace](https://armanasq.github.io/C-Bot/v4/)

Both are simulated prototypes, not production services. v0.4 explores an engineering and operator review workflow; it does not yet implement the revised assistant-first product experience. The next design iteration should address this gap.

## Product handbook

| Document | Scope |
|---|---|
| [00 — Vision and product principles](docs/00-vision.md) | Mission, value proposition, MVG origin, product boundaries |
| [01 — Market and competitive research](docs/01-market-research.md) | Competitors, documented gaps, market signals and evidence |
| [02 — Product requirements and feature catalogue](docs/02-product-requirements.md) | Product capabilities, priorities and acceptance requirements |
| [03 — UX, UI and design system](docs/03-design-system.md) | Navigation, accessibility, interaction and visual principles |
| [04 — Screen and journey specification](docs/04-screen-specification.md) | Admin workspace, customer frontend, social and CRM journeys |
| [05 — Knowledge and data architecture](docs/05-knowledge-and-data.md) | Connectors, synchronization, provenance, ACLs and retrieval |
| [06 — Social, CRM and action architecture](docs/06-channels-and-actions.md) | Messaging, channel constraints, case continuity and execution |
| [07 — Technical architecture and protocols](docs/07-architecture.md) | Runtime, domain model, stack and API/event contracts |
| [08 — Security, privacy and governance](docs/08-governance.md) | Tenant isolation, access, usage, failure modes and threat model |
| [09 — Evaluation, releases and operational quality](docs/09-quality.md) | Verified answers, regression, incident handling, SLO definitions |
| [10 — Commercial strategy](docs/10-commercial-strategy.md) | Segments, packaging, marketing, metrics and pilot hypotheses |
| [11 — Delivery roadmap and decisions](docs/11-roadmap.md) | Staged implementation, gates, unresolved decisions and risks |
| [12 — Research register](docs/12-research-register.md) | External references, limitations and verification rules |
| [13 — Design artifacts and prototype history](docs/13-prototype-history.md) | Previously created mockups, design lessons and missing deliverables |

## Status

Documentation baseline: 3 December 2026. All C-Bot functionality described as a target unless specifically marked as a prototype capability. No live integrations, certified security, benchmark wins, revenue or product-market fit are claimed. The working name requires brand and trademark review.

Start with the vision, then the requirements, UX specification, architecture and roadmap. Changes to requirements should carry a rationale and acceptance criteria; changes to factual market claims should retain dated supporting sources.
