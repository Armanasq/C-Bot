# 12 — Research register

**Last consolidation:** 2026-12-03. Sources below support market observations and technical design references; prior discussions also included numerous vendor pages. Public documentation is a snapshot, not an exhaustive product inventory. No independent product trials were completed. Recheck prices, API rules and enterprise-plan functionality before launch or external claims.

## Market studies (rechecked during documentation consolidation)

- Gartner, [87% of customers say human access is essential](https://www.gartner.com/en/newsroom/press-releases/2026-08-04-gartner-survey-finds-87-percent-of-customers-say-companies-using-genai-for-customer-service-must-provide-access-to-a-human-agent0), Aug 4 2026. Survey 3,566 B2B/B2C customers Feb–Mar 2026; 87% human access, 58% task completion among GenAI users, 74% B2B.
- Gartner, [customers approximately 3x more likely to use third-party GenAI](https://www.gartner.com/en/newsroom/press-releases/2026-07-08-gartner-survey-finds-customers-are-three-times-more-likely-to-use-third-party-genai-than-company-provided-chatbots-for-customer-service), July 8 2026. Same customer survey; separate survey of 1,303 senior leaders Jan–Apr 2026 reported 24% of service/support leaders had positive financial returns across AI use cases.
- Gartner, [only 27% willing to try a chatbot again after negative experience](https://www.gartner.com/en/newsroom/press-releases/2026-09-02-gartner-finds-only-27-percent-of-customers-would-try-a-chatbot-again-after-a-negative-experience), Sep 2 2026. Same customer survey.
- Capgemini, [Reimagining customer experience: Human-led, AI-powered](https://www.capgemini.com/insights/research-library/human-led-ai-powered-cx-transformation/), 2026. Reported 23% unified cross-channel strategy and 28% seamless context transfer. Study-specific figures, not C-Bot outcomes.

Earlier discussion also referenced a November 2026 Twilio report on cross-channel context, transparency and human escalation. Exact publication URL was not recovered in this consolidation; do not cite or quantify it until verified.

## Competitor evidence (rechecked)

- Respond.io, [AI Agents: Known Limitations and Workarounds](https://respond.io/help/ai-agents/ai-agents-known-limitations-and-workarounds), Nov 30 2026. Last 30 messages; quoted original messages unavailable to agent; story visual and social post/comment-to-DM context constraints; ad context exists with restrictions; structured-field workaround.
- Intercom, [Sync and manage websites](https://www.intercom.com/help/en/articles/9357945-sync-and-manage-websites). Public-only website sync, usually weekly; heavy sources may be every 14 days; inactive usage can pause scheduled sync. URL-based audience rules and history.
- Intercom, [Fin FAQs](https://www.intercom.com/help/en/articles/7837535-fin-ai-agent-faqs). Native/public article updates may be immediate; several connected sources typically minutes; public website weekly.
- Intercom, [Manage audiences](https://www.intercom.com/help/en/articles/9357948-manage-audiences-for-fin-and-copilot). Untargeted items default to everyone; audience settings apply to content, guidance, data, procedures and workflows.
- Intercom, [Optimize Fin](https://www.intercom.com/help/en/articles/11390088-optimize-fin-instantly-with-the-help-of-ai), Oct 2 2026. Content/data/action gap recommendations already exist.
- Intercom, [Content recommendations](https://www.intercom.com/help/en/articles/11394959-use-ai-powered-content-recommendations-to-improve-fin). Missing/unclear/duplicate/contradictory content; approval workflow.
- Intercom, [Evals vs simulations vs batch tests vs previews](https://www.intercom.com/help/en/articles/14077180-evals-vs-simulations-vs-batch-tests-vs-previews). Multi-turn evaluation, regression, release and audience testing already exist.
- Intercom, [Fin AI Agent outcomes](https://www.intercom.com/help/en/articles/8205718-fin-ai-agent-outcomes). Current definition and price for each outcome; $0.99 resolution at review date.
- Gorgias, [AI Agent on Socials generally available](https://updates.gorgias.com/publications/ai-agent-on-socials-is-now-generally-available). Shared knowledge/settings and Instagram, Messenger, WhatsApp DMs.
- Gorgias, [Enable AI Agent on Instagram and Facebook Messenger](https://docs.gorgias.com/en-US/enable-ai-agent-on-instagram-and-facebook-messenger-7355524). Public comments/mentions not answered by AI Agent; native app response does not itself stop AI; channel restrictions and handover.
- WhatsApp, [Business Messaging Policy](https://whatsappbusiness.com/policy/), last updated Sept 23 2026 at review. Service window, approved templates, escalation, restricted goods and messaging rules. Recheck before each channel launch.

The broader vendor list and capabilities are in [market research](01-market-research.md). Vendor docs, pricing and trials must be revalidated for a plan-by-plan matrix; do not label untested features as absent.

## Standards and technical references (design references; exact versions to validate)

- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) — accessibility target.
- [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/) — interaction patterns.
- [OpenAPI Specification](https://spec.openapis.org/oas/latest.html) — typed HTTP API contracts.
- [OAuth 2.0 security best current practice (RFC 9700)](https://www.rfc-editor.org/rfc/rfc9700) — authorization security.
- [OpenID Connect](https://openid.net/developers/how-connect-works/) — identity federation.
- [Model Context Protocol](https://modelcontextprotocol.io/) — optional tool/resource interoperability.
- [Agent2Agent protocol](https://a2a-protocol.org/) — optional external agent interoperability.
- [OpenTelemetry](https://opentelemetry.io/docs/) — tracing, metrics and logs.
- [OpenFGA](https://openfga.dev/docs) and [OPA](https://www.openpolicyagent.org/docs/) — candidate authorization systems.
- [OWASP GenAI Security Project](https://genai.owasp.org/) — LLM and agentic security guidance.
- [GDPR regulation text](https://eur-lex.europa.eu/eli/reg/2016/679/oj) — privacy requirements; legal review required.
- [Meta developer documentation](https://developers.facebook.com/docs/) — verify channel endpoints, scopes, app review and webhooks.
- [LinkedIn developer documentation](https://learn.microsoft.com/en-us/linkedin/) — verify Community Management API access tiers and allowed actions.
- [RouteLLM](https://arxiv.org/abs/2406.18665) — candidate learned model routing; benchmark before adoption.
- [Reciprocal Rank Fusion paper](https://doi.org/10.1145/1571941.1572114) — hybrid ranking reference.

## Evidence and research protocol

Classify every assertion: **documented external finding**, **prior project observation**, **proposed design**, **hypothesis**, or **verified implementation result**. Retain source URL/date, exact scope and limitations. Use authoritative provider/standard sources first; independent hands-on trials for comparative behavior. Do not convert an omitted feature into proof of absence. Do not fabricate market size, scores, financial returns or implementation status. Keep synthetic examples labelled. Reverify any precise spec versions, pricing, policies and dated claims before external publication.

## Open research

Hands-on competitive benchmark; customer discovery; social account access and policy matrix; CMS/CRM connector feasibility and commercial licenses; workload/quality/cost measurements; trademark/domain; applicable legal obligations; accessibility audit and security threat testing. Earlier speculative technical candidates (including more recent model routers and graph retrieval) require exact paper/version and empirical validation before adoption.
