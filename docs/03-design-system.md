# 03 — UX, UI and design system

## Product design intent

The experience should feel like a mature B2B workspace with a calm, compact visual hierarchy, not a collection of AI-themed dashboard cards. Show meaningful information and next actions; avoid decorative charts, gratuitous gradients and confusing nested menus. Use progressive disclosure: basic defaults for owners, advanced configuration for administrators and inspectable contracts for developers.

## Proposed visual foundation

The prior mockups used restrained teal as the primary accent with neutral surfaces. A design token system should support tenant branding without compromising accessibility. These are candidate tokens, not a final brand specification:

| Token | Candidate | Usage |
|---|---|---|
| brand.primary | #167e70 | Primary actions, selected state; white text contrast must be verified |
| brand.strong | #124e45 | Chat header, strong branded surfaces |
| surface.default | #ffffff | Content surfaces |
| surface.subtle | #f5f7f8 | Secondary panels and backgrounds |
| text.primary | #172426 | Main text |
| text.secondary | #4a5b60 | Secondary labels; validate against surface |
| border.default | #d7dfe1 | Dividers and control boundaries |
| status | semantic | Error/warning/success colors paired with labels/icons |
| focus | high-contrast visible ring | Keyboard interaction independent of brand color |

Use a consistent spacing scale (4, 8, 12, 16, 24, 32, 48 px), type scale (12–14 for secondary text, 14–16 body, 20–28 headings), readable system fonts, semantic status labels and modest radii. Do not use status color as the sole meaning. Verify contrast for all states; adjustable branding should warn or choose accessible foreground colors.

## Information architecture

Primary sidebar: **Overview, Assistants, Knowledge, Inbox, Connections, Insights, Settings**. Tests/releases belong to Assistants and Knowledge; policies/usage/billing to Settings; social/CRM connectors to Connections and their day-to-day operations to Inbox. Workflows are contextual within Assistants, with a dedicated workspace view when needed. Global search, workspace switcher, notification center, help, user menu and environment indicator are shared.

Desktop: persistent navigation, main content, optional detail drawer. Tablet: collapsible navigation. Mobile: compact navigation, stacked content and focused task views. Never hide required actions behind hover. A table should have a useful narrow-screen representation instead of forcing an unusable layout; wide data grids may scroll within a labelled container.

## Reusable components

App shell, breadcrumb, page title, tabs, filter/search, data table, empty/loading/error states, inspector drawer, confirmation dialog, form field/error, permission selector, status indicator, connection card, timeline, audit event, version diff, release gate, trace tree, usage meter, source/evidence card, message composer, attachment, rich response card, human handoff banner, accessible toast/live status, pagination and skeleton.

Use consistent interaction contracts: primary action at task level; secondary actions adjacent; dangerous actions visually separated; disabled controls explain why; success confirmation includes the actual result. Persist filters and drafts where appropriate. Avoid silently losing unsaved changes; allow undo only when operation is actually reversible. For async operations distinguish queued, running, completed, partially failed, canceled and failed. Preserve entered values on recoverable errors.

## Accessibility requirements

Target WCAG 2.2 AA, using W3C guidance in [research register](12-research-register.md). This is a design/verification target, not a compliance certificate.

- Semantic landmarks, heading hierarchy, labels, native form controls, descriptive button names and alternative text; no icon-only unlabeled actions.
- Keyboard navigation, logical focus order, skip links, visible focus, modal focus management and return focus, escape where appropriate.
- Text contrast at least 4.5:1 for normal text and 3:1 for large text; meaningful UI boundaries and focus indicators checked; do not rely solely on color.
- WCAG 2.2 target-size minimum of 24 CSS px where applicable; prefer approximately 44 px for primary touch actions. Support zoom, reflow, no blocked orientation and text scaling.
- Reduced motion; no unnecessary autoplay or flashing; accessible real-time status announcements without flooding screen readers.
- Form errors clearly attached to inputs; no inaccessible CAPTCHA or authentication that blocks assistive use; allow paste and password managers.
- Tables have header associations, sortable control labels and meaningful data alternatives to charts.
- RTL layout and bidi-safe IDs/URLs, localized date/currency formats, timezone clarity, pluralization and long-text wrapping.
- Screen-reader users can inspect message history, stop output, receive completed-response announcements, and request a human. Do not announce every streaming token.

Verification: automated accessibility scan (e.g. axe), keyboard-only walkthrough, screen-reader test, zoom/reflow at 320 CSS px, touch, RTL and dark/light brand variants. Automated scores are insufficient.

## Customer UI rules

Customer chat is a shared component system for floating, inline, full-page and portal surfaces. Widget should not block page content by default; configurable launcher position, open/close state, responsive height, safe-area inset and accessible dialog behavior. Offer suggested questions, language, message composer, retry/stop, human access, source cards, feedback, conversation continuity, attachment/voice if enabled. A private portal session must not rely on a browser-provided role string.

Rich components are generated from validated schema: product cards, comparison table, form, appointment slots, source card, document card, confirmation, progress, secure sign-in/handoff. A channel adapter provides equivalent supported text/buttons/links when rich components are unavailable. Never render arbitrary LLM HTML. Protect links and downloads; distinguish verified source links from general navigation.

## Integration studio

Preview appearance live on desktop/mobile and in a host-site context. Configure identity, logo, accent, accessible text, launcher, placement, welcome message, suggestions, allowed domains, locales, channel bindings, auth requirement and escalation. Generate copyable embed/API snippet and integration instructions. Show published vs draft config and test before activation. Never expose provider credentials or privileged API keys in the snippet.

## Design review protocol

Review lenses: product owner (job completion and priority); UX (information hierarchy, task flow, recoverability); accessibility (WCAG/manual); architecture (domain relationships and state); security/privacy (identity, authorization, data exposure); operations (failure, retry, trace, billing); commercial (outcomes and honest claims). Independent multi-agent reviewers are not available in the prior environment; these are separate review perspectives, not independently executed agent reviews.
