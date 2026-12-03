# 05 — Knowledge and data architecture

## Logical data layer

Support managed ingestion, live federated retrieval and hybrid execution. Indexed representations are derived data, not authoritative systems. Store provenance and permissions alongside data, not in a separate prompt convention.

| Data | Authority | Retrieval |
|---|---|---|
| Public company information | Approved CMS/website | Versioned index + current source metadata |
| Internal policies/contracts | Approved document system | ACL-aware retrieval and effective dates |
| Prices, inventory, availability | Product database/API | Typed live query, deterministic numeric values |
| Customer/order records | CRM/ERP | Verified identity, scoped live retrieval |
| Historical information | Versioned archive | As-of lookup |
| Campaign facts | Approved campaign registry + source system | Channel-aware mapping and effective dates |

Connector roadmap: WordPress, Drupal, TYPO3, Joomla, Strapi, Contentful, Directus; PostgreSQL, MySQL, MariaDB, SQL Server, Oracle; MongoDB and search systems; Qdrant/pgvector/Weaviate/Milvus/Pinecone adapters where useful; S3/Azure Blob/GCS; PDFs, DOCX, spreadsheets, CSV, HTML, JSON/XML, multimedia where approved; SharePoint, Confluence, Notion, Google Drive; Salesforce, HubSpot, SAP, Odoo, Dynamics; Shopify, WooCommerce, Magento; REST, GraphQL, webhooks, SFTP, MCP. This is target coverage, not existing connectors. Start with a narrow validated subset.

## Connector contract

A connector declares read/write operations, authorization scopes, identity model, supported events, ACL availability, schema, rate limits, incremental sync support, freshness behavior and failure modes. Separate credentials from connector config. Use least privilege, encrypted references, scope-aware tests, and health/diagnostic events.

Sync lifecycle: configured → authorization verified → schema/sample reviewed → ingesting → staged → approved → active; subsequent jobs may be running, partial, failed, paused or revoked. Use a durable cursor/watermark, stable external record IDs, checksums/version identifiers and idempotent upserts; reconcile deletions and ACL changes independently. Webhooks trigger delta jobs, with scheduled reconciliation for missed changes. Handle pagination, rate limits, retries, partial failure, reauthorization and dead letters.

## Knowledge record

Each item carries tenant_id, source_id, stable external_id, canonical title/URL, content and version/hash, locale, owner, classification, ACL/attributes, created/modified/ingested times, effective_from/effective_until, freshness policy, deletion/revocation state, relationships, and parsing/index status. Chunks preserve item ID, source span and permissions. Structured results carry schema/record identifiers, data timestamp and authoritative system.

Classify sources before public activation. Public/private/authenticated/role/team/customer/subscription/region/document/row/field/time/channel constraints are evaluated by policy. Do not rely on UI visibility or LLM instructions. Apply scope before vector/lexical retrieval and SQL/tool execution; filter output again where necessary. Deny by default when required ACL data is missing.

## Retrieval and routing

1. Normalize and resolve references; retrieve authorized conversation/case facts.
2. Classify intent and ambiguity; choose direct cache/lookup, structured live read, hybrid retrieval, action, clarification or escalation.
3. Construct a server-controlled authorized scope. Do not allow arbitrary LLM-written SQL against unrestricted tables.
4. Lexical and dense retrieval with source-level and chunk-level scope enforcement; fuse ranks with reciprocal rank fusion (RRF), optionally rerank.
5. Respect source precedence, validity window and freshness; check contradictions and missing evidence.
6. Generate answer with structured evidence IDs. For numeric values use exact typed data and formatting rules.
7. Resolve canonical source labels/links and verify material claims/disclosure. Deliver or retry/clarify/escalate.

RRF candidate: score(d) = sum over rankings of 1/(k + rank(d)); tune k, top-k and reranking using held-out tests. Choose embeddings, chunking and hybrid search through empirical evaluation, not vendor hype. Graph retrieval, multi-agent planning and large-model verification are optional after demonstrating measurable improvement. Temporal reasoning must distinguish event time, effective time, source update time and retrieval time.

## Knowledge digital twin / release concept

Maintain a versioned logical representation with source dependencies. Record which evidence items were used by prior responses and tests. On update: diff changed items → find direct dependencies and candidate affected tests → prioritize by risk → execute targeted and periodic full suites → approve release. Dependency inference is incomplete; targeted tests cannot substitute for critical full regression. If a data deletion, ACL revocation or unsafe source is detected, block it immediately; never wait for content approval.

Separate immutable release snapshots from live data, security policies and revocation. A rollback restores eligible configuration/content only; it cannot reauthorize removed access or make expired/current transactional data valid. Source unavailability, conflicts and stale records must lead to explicit degraded handling.

## MVG-derived design tests

- Original German canonical source URL/title remains correct in German or English output; no synthetic translated slugs.
- Public request cannot retrieve private source content, even after a previously authorized session or cache hit.
- Private member sees allowed public and private content under verified permissions.
- Catalog query returns the intended current records and authoritative values, with completeness verified against a fixture.
- Expired date/policy excluded; current information selected.
- CMS update, deletion and revocation propagate through all eligible channel bindings.
