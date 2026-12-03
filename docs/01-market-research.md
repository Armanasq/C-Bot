# 01 — Market and competitive research

**Snapshot:** 2026-12-03. Vendor public documentation, market research and prior product discussions. No paid product trials or independent performance tests were conducted. Links are consolidated in [research register](12-research-register.md).

## Market signals and implications

| Finding | Evidence | Product implication |
|---|---|---|
| 87% of customers using GenAI customer service consider access to a human essential | Gartner, Aug 4 2026, 3,566 B2B/B2C customers surveyed Feb–Mar 2026 | Visible human transfer, retained context, no containment trap |
| 58% of GenAI users in the survey have used it to complete a task; 74% in B2B | Same Gartner survey | Typed business actions with verified outcomes |
| 27% would try a chatbot again after a negative experience | Gartner, Sep 2 2026, same survey | Narrow, thoroughly tested automation and clear recovery |
| Customers were approximately 3x more likely to use third-party GenAI than company chatbots in recent service interactions | Gartner, July 8 2026 | Differentiate on authenticated transactions, live data and resolution |
| 24% of service/support leaders reported positive returns across AI use cases | Gartner July 2026; separate survey of 1,303 senior leaders, Jan–Apr 2026 | Cost per verified outcome and measured pilot ROI |
| 23% of organizations have a unified cross-channel strategy; 28% ensure seamless context transfer | Capgemini, 2026 CX research | Governed cases across channels rather than separate chat histories |

These are study-specific estimates, not C-Bot performance or market size. No causal claims or financial projections follow directly from them.

## Competitor landscape

Grouping reflects product relevance, not company rank or market share. Descriptions summarize public materials reviewed in earlier research; confirm current availability, plans and contractual terms before making external claims.

| Group | Platform | Relevant capabilities / benchmark |
|---|---|---|
| Enterprise | [Kore.ai](https://www.kore.ai/ai-agent-platform) | Permission-aware knowledge, orchestration, evaluation, monitoring, enterprise governance |
| Enterprise | [NiCE Cognigy](https://www.cognigy.com/product/cognigy-ai) | Agent studio, voice, workflows, multi-channel deployment |
| Enterprise | [Copilot Studio](https://www.microsoft.com/en-us/microsoft-copilot/microsoft-copilot-studio) | Enterprise connectors, identity-aware retrieval, policies, automation |
| Enterprise | [Salesforce Agentforce](https://www.salesforce.com/agentforce/agent-builder/) | CRM-native actions, agent builder, tracing and testing |
| Service | [Intercom Fin](https://www.intercom.com/help/en/articles/7120684-fin-ai-agent-explained) | Audience-specific content, procedures, escalation, widget, evaluation, content recommendations |
| Service | [Zendesk AI](https://support.zendesk.com/hc/en-us/articles/6970583409690-About-AI-agents) | Ticketing, messaging, voice, service analytics |
| Service | [Sierra](https://sierra.ai/) | Customer-facing agents, procedures, guardrails, optimization |
| Service | [Decagon](https://decagon.ai/product/overview) | Agent operating procedures, integrations, knowledge and handoff |
| Service | [Ada](https://www.ada.cx/) | Multilingual support, knowledge synchronization, business actions |
| Service | [Gorgias](https://helpcenter.gorgias.com/en-US/enable-ai-agent-on-instagram-and-facebook-messenger-7355524) | Commerce, order assistance, shared knowledge and social DMs |
| Development | [Botpress](https://botpress.com/docs/webchat/) | Agent builder, frontend SDK/webchat, knowledge, tables and actions |
| Development | [Voiceflow](https://www.voiceflow.com/) | Visual workflows, voice, agent testing and deployment UX |
| Development | [Dify](https://github.com/langgenius/dify) | Open-source/available AI workflow and RAG foundations; check license |
| Development | [Flowise](https://docs.flowiseai.com/) | Configurable agent workflows, integrations, self-hosting |
| Development | [Rasa](https://rasa.com/) | Controlled conversation flows, state and reusable skills |
| Development | [Stack AI](https://www.stack-ai.com/) | Enterprise connectors, workflow interfaces and permissions |
| Knowledge | [Glean](https://www.glean.com/) | Enterprise search, connector permissions, knowledge graph |
| Knowledge | [Onyx](https://onyx.app/) | Access-aware search, private deployment |
| Knowledge | [Dust](https://dust.tt/) | Enterprise knowledge-connected agents and actions |
| Knowledge | [CustomGPT.ai](https://docs.customgpt.ai/) | Knowledge ingestion, citations and web assistant |
| Knowledge | [DocsBot](https://docsbot.ai/) | Knowledge-grounded customer-facing assistants |
| SMB/SaaS | [Chatbase](https://www.chatbase.co/) | Self-service onboarding, widgets, social channels, integrations |
| Communication | [Chatwoot](https://www.chatwoot.com/) | Shared inbox, identity verification, channel adapters, AI and handoff |
| Communication | [Respond.io](https://respond.io/ai-agents) | Social messaging, CRM, workflows and human takeover |
| Social | [Manychat](https://manychat.com/) | Comments, comment-to-DM, triggers and lead capture |
| Social | [Sprinklr](https://www.sprinklr.com/) | Social listening, classification, enterprise engagement |
| Commerce | [Tidio Lyro](https://help.tidio.com/articles/lyro-explained/) | Catalog, audiences, multilingual service |
| Agency | [Stammer.ai](https://stammer.ai/) | White-label client management, reseller operations |
| Infrastructure | [n8n](https://n8n.io/) | Workflow integration; licensing review required |
| Infrastructure | [LiteLLM](https://docs.litellm.ai/) | Model gateway, budgets, virtual keys and rate limits |

Closest direct commercial competitors: Chatbase and Botpress. UX benchmark: Intercom. Enterprise architecture benchmarks: Kore.ai, Glean, Copilot Studio. Social and CRM benchmarks: Respond.io, Gorgias, Sprinklr. Infrastructure and implementation references: Dify, Flowise, Chatwoot, LiteLLM and n8n. These rankings are qualitative, not measured.

## Documented product gaps and precedents

| Evidence as of snapshot | Opportunity to validate | Constraint |
|---|---|---|
| Respond.io AI agents see recent 30 messages, not earlier quoted content; their documented story/post limitations prevent some reference resolution | Persist structured case state and use approved channel metadata for quoted/post-aware context | Provider APIs may not expose original content; clarify instead of inventing |
| Respond.io already provides ad attribution metadata and structured fields/workarounds | Persist campaign context independent of a fixed recent-message window | Actual creative content may be unavailable |
| Fin website sync normally weekly; large sites may be fortnightly, unused sources may pause; native integrations can update in minutes or immediately | Event-driven CMS sync plus per-source freshness requirements and monitoring | Do not claim all Fin knowledge updates weekly |
| Fin untargeted content defaults to everyone; audience assignments and sync changes have specific rules | Classification gate for imported sources, explicit public publication and revalidate access within a case | Fin also supports audience-targeted content; compare actual behavior |
| Gorgias AI Agent on social channels handles DMs, not public posts, mentions or comments; replying natively may not stop automation | Supported public comment handling and explicit conversation ownership | Do not guarantee native-app handoff without provider support |
| Gorgias uses shared knowledge and actions across channels | One knowledge core is baseline parity, not unique | Compete on consistency and governance depth |
| Fin already offers content/data/action gap recommendations and multi-turn evals, simulations, batch tests, release testing | Connect identified gaps to source ownership, impact analysis and cross-channel regression | Demand Radar and evaluation alone are not new |
| Respond.io, Kustomer and other inbox products offer unified customer context; Sprinklr offers social listening | Verified identity linkage, structured case continuity and measurable handoff | Respect consent and channel-specific visibility |
| Fin outcome pricing differentiates resolution, procedure handoff, qualification etc. | Explicit verified vs assumed outcomes and cost per outcome | Pricing definitions and plans change; do not misrepresent Fin billing |

## Frontend parity

| Surface / capability | Reference products |
|---|---|
| Floating webchat, branding and embed | Botpress, Intercom, Chatbase, Voiceflow, Dify, Chatwoot |
| Inline and standalone assistant | Botpress, Dify, Chatbase |
| React frontend components and APIs | Botpress |
| Authenticated customer sessions and portal | Intercom, Chatwoot |
| Human handoff, unified inbox, conversation history | Intercom, Chatwoot, Botpress |
| Social DM and support | Chatwoot, Respond.io, Chatbase, Gorgias |
| Source references | DocsBot, CustomGPT.ai |
| Visual builder, workflows and testing | Voiceflow, Botpress, Dify, Flowise |

Absence from a row is not evidence that a vendor lacks the feature. Detailed plan-level matrix and hands-on benchmarks remain open.

## Differentiation hypotheses

High priority: verified response and action contracts; knowledge change impact and release checks; public/private/live-data coherence; contextual social responses; verified case continuity; transparent usage budgets; source-linked demand intelligence. White-label and BYO infrastructure may be commercial levers, but are already offered in parts of the market.

Validate with an identical synthetic dataset, role matrix, CMS changes, social reference tests, transactions, handoff, budget and cost-per-verified-outcome scenarios. No uniqueness, superiority, revenue or product-market fit claim is warranted before testing. See [quality plan](09-quality.md) and [commercial strategy](10-commercial-strategy.md).
