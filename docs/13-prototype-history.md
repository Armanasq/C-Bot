# 13 — Design artifacts and prototype history

Previous design iterations in the conversation established the following direction. This record preserves their design content and reported checks; the binary and HTML files themselves are not in this Git commit.

| Artifact | Reported scope | Boundary |
|---|---|---|
| C-Bot_Product_Strategy_and_Pitch.pptx | 25-slide editable pitch, six mockups, strategy and technical appendix | Design artifact, not product |
| C-Bot_Interactive_Product_Mockup.html | Admin workspace; eight screens, simulated setup, role preview, release approval, budgets | Initial preview rendered empty when scripts were blocked |
| C-Bot_Demo_Fixed.html | Static pre-rendered screen content plus interactive JS | Reported Chromium/no-JS checks in prior conversation |
| C-Bot_Customer_Frontend.html | Web widget, full-page, inline, portal and mobile design; studio | Simulated data and interactions |
| C-Bot_Frontend_Integration.zip | Example host website, iframe loader, chat page and README | Live end-to-end iframe navigation was not verified in previous environment |
| PNG previews | Widget, studio, full page, portal and mobile | Static images |

## Lessons

- A JavaScript-only shell can appear empty in restricted preview. Provide a meaningful server-rendered/static initial state; test failure and no-script behavior where applicable. Do not promise full interactivity in a sandboxed preview.
- Shared chat design must span floating widget, inline/full-page and authenticated portal; admin UI alone does not demonstrate customer experience.
- Embed isolation, allowed origins, responsive behavior, accessibility and host integration need real browser testing. A role selector is only a simulation, never auth.
- Distinguish mocked and connected operations, even when the visual design looks production-ready. Never include a fake success for unimplemented CRM/social/data integration.
- The mature prototype should connect all routes, entities, states and actions listed in [screen specification](04-screen-specification.md), including draft/release invalidation, ownership, case linkage, source detail, policy, budget and recovery.

## Next artifact baseline

A repo-hosted interactive prototype with synthetic fixtures and a shared component system, runnable instructions, route coverage, interaction tests, accessibility checks and design review notes. Include customer host-site embed, admin studio, full-page and portal, social inbox and CRM flows. Store screenshots and deck as separate design assets if their bytes are available and approved for import. Do not mark the prototype as production or as independently reviewed until actual tests/reviews are recorded.
