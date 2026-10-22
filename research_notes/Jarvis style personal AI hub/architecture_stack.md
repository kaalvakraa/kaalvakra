# Architecture and Technology Stack for a "Jarvis-like" Personal AI Hub (state as of October 22, 2026)

## Current flagship model IDs and API prices (Anthropic, OpenAI, xAI, Google)

### Takeaway
As of late October 2026 the four main providers have new flagship lines. Anthropic has Claude Fable 5.1, Opus 5.5, Sonnet 5.5 and Haiku 5.5. OpenAI has gpt-6-astra, gpt-6.1-sol and gpt-6-luna. xAI has grok-4.7 and grok-4.3. Google has gemini-4-argon and Gemini 3.8 Flash, plus gemini-3.8-live for voice. The mid tiers converge around $2 input / $6–10 output per 1M tokens, and the tiny tiers run about $0.10 / $0.50. That makes a routed "cheap model for triage, mid model for most work, frontier model for hard tasks" design economical. Several Google and OpenAI prices are introductory and step up between Dec 1, 2026 and Jan 1, 2027.

**Source-access caveat:** Anthropic's pages were fetched directly. OpenAI (developers.openai.com), Google (ai.google.dev) and xAI (docs.x.ai) pages were blocked by this environment's egress proxy. Their figures come from search-engine extraction of those official pages, not direct page reads. Re-check them before budgeting.

### Cited Findings
**Anthropic (fetched directly from official docs)**
- The current lineup and API IDs are `claude-fable-5-1`, `claude-opus-5-5`, `claude-sonnet-5-5` and `claude-haiku-5-5`. All four have a 1M-token context window, 128K max output and a reliable knowledge cutoff of June 2026. Anthropic recommends starting with Opus 5.5 "for most workloads" and using Fable 5.1 "for demanding reasoning and long-horizon agentic work". — [Claude Models overview](https://platform.claude.com/docs/en/about-claude/models/overview)
- Base prices per million tokens (input / output; cache hit):
  - Fable 5.1: $10 / $50; $0.25
  - Opus 5.5: $4 / $20; $0.20
  - Sonnet 5.5: $2 / $10; $0.10
  - Haiku 5.5, prompts up to 100K tokens: $0.10 / $0.50; $0.01
  - Haiku 5.5, prompts over 100K tokens: $0.50 / $2.50
  - Legacy models still listed: Opus 5 at $5/$25, Sonnet 5 at $2/$10 and Haiku 4.5 at $1/$5.

  — [Claude Pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- Claude Mythos 5 and 5.1 are "limited availability", open only to organizations verified through programs such as the Cyber Verification Program. — [Claude Pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- Discounts and multipliers:
  - The Batch API is 50% off.
  - A 5-minute cache write costs 1.25x base input, and a 1-hour cache write costs 2x.
  - Cache reads cost 0.1x base input. The exceptions are 0.05x on Opus 5.5 and Sonnet 5.5, and 0.025x on Fable 5.1.
  - US-only inference (`inference_geo: "us"`) applies a 1.1x multiplier.
  - The full 1M context is billed at standard pricing on 4.6 and later models, except Haiku 5.5, which is tiered by prompt length.

  — [Claude Pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- The tokenizer used by Claude 4.7 and later "produces approximately 30% more tokens for the same text". — [Claude Pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- Server tool pricing:
  - Web search costs $10 per 1,000 searches.
  - Web fetch has no extra charge.
  - Code execution includes 1,550 free hours per organization per month, then costs $0.05 per container-hour. It is free when used together with web search or web fetch.
  - Claude Managed Agents session runtime costs $0.08 per session-hour, plus tokens.

  — [Claude Pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- Fast mode for Opus 5.5 costs $8 / $40 per MTok. — [Claude Pricing](https://platform.claude.com/docs/en/about-claude/pricing)

**OpenAI (official domain, via search extraction)**
- `gpt-6-astra` is the flagship:
  - $10 input / $1.00 cached input / $50 output per 1M tokens.
  - 1.05M context window and 128K max output.
  - Prompts over 272K input tokens are billed at 2x input and 1.5x output.
  - Batch and Flex are 50% off, Fast mode is 2x, and Ultrafast is $60 / $300.

  — [OpenAI Pricing](https://developers.openai.com/api/docs/pricing); [GPT-6 Astra model page](https://developers.openai.com/api/docs/models/gpt-6-astra)
- `gpt-6.1-sol` costs $2 input / $0.10 cached input / $10 output, with cache writes at $2.50. It is described as one-fifth of Astra's price. — [Introducing GPT-6.1 Sol](https://openai.com/index/introducing-gpt-6-1-sol/); [GPT-6.1 Sol model page](https://developers.openai.com/api/docs/models/gpt-6.1-sol)
- `gpt-6-luna` costs $0.10 input / $0.01 cached input / $0.50 output. — [GPT-6 Luna model page](https://developers.openai.com/api/docs/models/gpt-6-luna)
- "Priority processing" was renamed "Fast mode" on July 30, 2026. — [OpenAI Pricing](https://developers.openai.com/api/docs/pricing)
- **Conflict:** OpenAI's own GPT-5.6 announcement lists Sol at $5/$30, Terra at $2.50/$15 and Luna at $1/$6, and a later post announces price cuts. Third-party pages still cite GPT-5 at $1.25/$10. The GPT-6 family appears on the newest official pages, so the GPT-5.x figures are treated here as superseded. — [GPT-5.6 announcement](https://openai.com/index/gpt-5-6/); [pricepertoken GPT-5](https://pricepertoken.com/pricing-page/model/openai-gpt-5)

**xAI (official domain, via search extraction)**
- `grok-4.7` is the flagship:
  - $2 input / $0.50 cached input / $6 output per 1M tokens.
  - 500K context window.
  - Prompts of 200K tokens or more are billed at $4 / $12.
  - Released September 21, 2026, per secondary sources.

  — [xAI Models & Pricing](https://docs.x.ai/developers/models); [Introducing Grok 4.7](https://x.ai/news/grok-4-7); [mem0 Grok pricing](https://mem0.ai/blog/xai-grok-api-pricing)
- `grok-4.3` costs $1.25 / $2.50 with a 1M context window and $0.20 cached input. — [xAI Pricing](https://docs.x.ai/developers/pricing)
- Other terms:
  - The Batch API is 20% off.
  - The US regional endpoint costs 1.1x.
  - "Grok 4.7 Fast" is not on the public API.
  - Voice speech-to-speech costs $0.08/min.
  - TTS costs $15 per 1M characters.
  - STT costs $0.10/hr over REST and $0.20/hr streaming.

  — [xAI Pricing](https://docs.x.ai/developers/pricing)

**Google (official domain, via search extraction)**
- `gemini-4-argon` is the flagship reasoning model:
  - 1M context window.
  - Introductory price of $2 input / $10 output per 1M tokens through Nov 30, 2026, then $4 / $20.
  - Implicit caching takes 95% off cached input.
  - Not available on the free tier.
  - No Live API support and no audio output.

  — [Gemini 4 Argon model page](https://ai.google.dev/gemini-api/docs/models/gemini-4-argon)
- Argon's availability is contested. The release notes list it as GA on Oct 13, 2026. A Google blog post describes a rollout to "trusted cyber defenders" through a "Fairwind Program". — [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog); [Gemini 4 Argon blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-argon/)
- Gemini 3.8 Flash costs $0.75 / $3.75 (introductory) through Dec 31, 2026, then $1.50 / $7.50 from Jan 1, 2027. Gemini 3.6 Flash costs $1.50 / $7.50. Gemini 3.5 Flash-Lite costs $0.30 / $2.50. — [What's new in Gemini 3.8 Flash](https://ai.google.dev/gemini-api/docs/whats-new-gemini-3.8); [Gemini 3.8 Flash blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/3-8-flash-and-3-8-flash-cyber/)
- Secondary sources list Gemini 3.1 Pro at $2 / $12 for prompts up to 200K tokens and $4 / $18 above that. It may be superseded by Argon. — [metacto Gemini pricing](https://www.metacto.com/blogs/the-true-cost-of-google-gemini-a-guide-to-api-pricing-and-integration)

### Inferences
- The mid tiers are close to price parity: Sonnet 5.5 at $2/$10, gpt-6.1-sol at $2/$10, grok-4.7 at $2/$6 and gemini-4-argon at $2/$10 introductory. Choosing a default mid-tier model can therefore rest on quality, tool-use reliability and latency rather than price.
- The tiny tiers (Haiku 5.5, gpt-6-luna, Gemini 3.5 Flash-Lite) cost 20–100x less than the frontier models. They suit routing, classification, memory extraction and summarization in background jobs.
- Prompt caching matters a great deal for an assistant with a large, stable system prompt and tool list. Cache reads cost 2.5–10% of base input on Claude and about 5–10% on OpenAI.
- The ~30% token inflation on newer Claude models should go into cost estimates.

### Gaps
- Direct page reads of developers.openai.com, ai.google.dev and docs.x.ai were blocked by the session proxy. All OpenAI, Google and xAI numbers are from search-engine extraction of those pages and should be re-verified.
- I could not confirm the exact API ID string for Gemini 3.8 Flash. It is likely `gemini-3.8-flash`, but this is unverified.
- No official per-model benchmark comparison was collected.

## LLM gateway / routing layer: options, routing, fallbacks, cost tracking, rate limits, key management

### Takeaway
For a solo founder there are two realistic paths:
- **Hosted unified API:** OpenRouter or Vercel AI Gateway. You get one key, many models, automatic fallback and no infrastructure to run. The cost is a credit fee (OpenRouter 5.5%) or zero markup (Vercel).
- **Self-hosted LiteLLM proxy:** MIT-licensed, with keys kept in-house, virtual keys, budgets and fallbacks. It costs only a small VPS.

Cloudflare AI Gateway and Portkey sit in between. Cloudflare offers observability, caching and rate limits for free. Portkey costs $49/mo for production.

### Cited Findings
**OpenRouter**
- Platform fee: pay-as-you-go credit purchases carry a 5.5% fee ($0.80 minimum), or 5.0% for crypto. Inference is passed through at provider prices with no markup. — [OpenRouter: Simplifying our platform fee](https://openrouter.ai/blog/announcements/simplifying-our-platform-fee/); [OpenRouter lowest-cost guide](https://openrouter.ai/blog/tutorials/how-to-get-the-lowest-cost-llm-inference-on-openrouter/)
- BYOK (bring your own key):
  - The free allowance is based on list-price inference rather than request count. The FAQ says pay-as-you-go plans get $25,000/month with no BYOK fee, with 5% charged above that.
  - In October 2025 the allowance was 1M free BYOK requests/month, later replaced by the current model.
  - A fee-simplification post says the 5% BYOK fee will eventually become a fixed subscription. This is unconfirmed and conflicts with the current docs.

  — [OpenRouter BYOK docs](https://openrouter.ai/docs/use-cases/byok); [OpenRouter FAQ](https://openrouter.ai/docs/faq); [Oct 2025 BYOK update](https://openrouter.ai/blog/announcements/1-million-free-byok-requests-per-month/)
- Routing and fallbacks:
  - A `fallbacks` array tries models in order, and provider failover runs separately beneath each model.
  - Routing deprioritizes providers with recent outages and weights the rest toward lower prices.
  - Failed and fallback requests are not billed.
  - When a BYOK key is rate-limited, requests fall back to shared OpenRouter credits unless "Always use this key" is set.

  — [OpenRouter + OpenClaw tutorial](https://openrouter.ai/blog/tutorials/openclaw-openrouter/); [OpenRouter on DeepSeek routing](https://openrouter.ai/blog/insights/why-openrouter-for-deepseek/); [OpenRouter BYOK docs](https://openrouter.ai/docs/use-cases/byok)
- OpenRouter is not open source and cannot be self-hosted (per a comparison by a competing gateway vendor). — [llmgateway.io comparison](https://llmgateway.io/blog/ai-gateway-fees-compared)

**Vercel AI Gateway**
- Pricing:
  - No markup or platform fee on tokens, including BYOK.
  - BYOK requires the paid tier.
  - The free tier includes $5/month of credit.
  - If a BYOK request fails, it is retried with Vercel's credentials and billed to your credits.
  - Budgets exclude BYOK spend.
  - Zero Data Retention costs $0.10 per 1,000 requests.

  — [Vercel AI Gateway Pricing](https://vercel.com/docs/ai-gateway/pricing); [Vercel AI Gateway docs](https://vercel.com/docs/ai-gateway)
- Vercel claims its fallback routing "rescued 3.5% of all requests" over seven months. This is a vendor-published figure. — [Vercel: OpenRouter alternatives](https://vercel.com/i/openrouter-alternatives)

**Cloudflare AI Gateway**
- Analytics, caching and rate limiting are free on every plan.
- Features include dynamic routing, guardrails, DLP, and spend limits based on actual token cost (added June 2026).
- Unified Billing adds a 5% fee on purchased credits.
- Log limits: 100K logs in total on Workers Free, and 10M logs per gateway on Workers Paid.

— [Cloudflare AI Gateway pricing](https://developers.cloudflare.com/ai-gateway/reference/pricing/); [Cloudflare AI Gateway features](https://developers.cloudflare.com/ai-gateway/features/); [Cloudflare blog: spend limits](https://blog.cloudflare.com/ai-gateway-spend-limits/)

**LiteLLM**
- The open-source, self-hosted tier is listed as "free forever". It includes virtual keys, users and teams, spend tracking, budgets, rate limits, LLM fallbacks, load balancing and guardrails. — [LiteLLM pricing](https://www.litellm.ai/pricing); [LiteLLM About](https://www.litellm.ai/about)
- **Conflict:** the virtual keys and budget/rate-limit tier docs carry an "Enterprise license" notice.
- Clearly Enterprise-only: JWT-to-virtual-key mapping, key rotation, tag-based budgets, and SSO above 5 users.
- Enterprise is sold as an annual license.

— [LiteLLM Virtual Keys](https://docs.litellm.ai/docs/proxy/virtual_keys); [LiteLLM Enterprise](https://docs.litellm.ai/docs/enterprise)
- One secondary source estimates the infrastructure cost of a production LiteLLM proxy at $50–200/month. — [llmgateway.io comparison](https://llmgateway.io/blog/best-ai-gateways)

**Portkey**
- The Production plan costs $49/month plus $9 per 100K logs. The gateway is open source and failover is automatic (secondary sources). — [llmgateway.io fees compared](https://llmgateway.io/blog/ai-gateway-fees-compared); [TheRouter pricing comparison](https://therouter.ai/blog/ai-model-router-pricing-cost-comparison-2026/)

**Gateways in general**
- A 2026 roundup (MarkTechPost, Oct 14, 2026) ranks Bifrost, Portkey, LiteLLM and Kong among the top gateways. Many of the other comparison pages are vendor-authored, including Vercel's and llmgateway.io's. — [MarkTechPost: Best AI Gateways 2026](https://www.marktechpost.com/2026/10/14/best-ai-gateways-2026/); [Vercel: 7 best AI gateways](https://vercel.com/i/best-ai-gateways)

### Inferences
- For a single user, LiteLLM on the same VPS as the hub costs effectively nothing extra. The $50–200 estimate is for production traffic.
- OpenRouter is the fastest way to reach long-tail and open-weight models, including hosted Kimi, GLM, DeepSeek and Qwen. Its 5.5% fee is small at personal spend levels.
- Either kind of gateway keeps the agent code provider-agnostic.
- A hybrid works well: LiteLLM or Vercel for the primary providers using your own keys, plus OpenRouter as one "provider" behind it for experimentation.

### Gaps
- Helicone was not researched: no reliable 2026 data was collected on its pricing or features.
- The Vercel AI SDK (the TypeScript library, as opposed to the gateway) was not researched in detail.
- Cloudflare's own BYOK documentation was not retrieved. A Vercel comparison page says it is in beta, which is unverified.
- Live docs for LiteLLM, Portkey and OpenRouter could not be fetched directly because of proxy restrictions.

## Tool/integration standard: MCP status, OAuth, governance, cross-vendor adoption, A2A, and app ecosystem maturity

### Takeaway
MCP is the de facto standard for tools.
- **Spec:** The current version is 2026-07-28, which makes the protocol core stateless. It adds Multi Round-Trip Requests, deprecates Dynamic Client Registration in favor of Client ID Metadata Documents (CIMD), and moves Tasks into an extension.
- **Governance:** Since December 2025 MCP has been governed under the Linux Foundation's Agentic AI Foundation.
- **Adoption:** OpenAI, Google and xAI all consume remote MCP servers.
- **App coverage:** First-party remote MCP servers with OAuth exist for GitHub, Notion, Stripe and HubSpot. Slack's status is disputed. Google's Gmail and Calendar servers were still in Developer Preview as of May 2026.
- **A2A** handles agent-to-agent delegation and is complementary to MCP, not a replacement.

### Cited Findings
**Spec 2026-07-28**
- **Stateless core:** The `initialize` handshake and the `Mcp-Session-Id` header are retired. Each request carries its own version, identity and capabilities. An optional `server/discover` call lets clients learn capabilities up front. — [MCP blog: 2026-07-28 spec](https://blog.modelcontextprotocol.io/posts/2026-07-28/)
- **Multi Round-Trip Requests (MRTR):** These replace server-initiated elicitation, sampling and roots.
- **Header routing:** Streamable HTTP requests must carry `Mcp-Method` and `Mcp-Name` headers, so gateways and WAFs can route without parsing bodies.
- **Cacheable lists:** List responses carry `ttlMs` and `cacheScope` fields.
- **Authorization:**
  - Authorization servers return the RFC 9207 `iss` parameter.
  - Credentials are bound to the issuer that minted them.
  - DCR is deprecated in favor of Client ID Metadata Documents.
- **Extensions framework:** It includes Tasks (`io.modelcontextprotocol/tasks`), MCP Apps, and Enterprise Managed Authorization.
- **Deprecations:** Roots, Sampling, Logging and the legacy HTTP+SSE transport are deprecated, with a 12-month minimum window.

— [MCP blog: 2026-07-28 spec](https://blog.modelcontextprotocol.io/posts/2026-07-28/)
- SDKs:
  - The TypeScript, Python, Go and C# Tier 1 SDKs support the new version, and Rust is in beta.
  - Tier 1 SDKs see "close to half a billion downloads a month".
  - The TypeScript and Python SDKs have each passed 1B total downloads.

  — [MCP blog: 2026-07-28 spec](https://blog.modelcontextprotocol.io/posts/2026-07-28/)
- The previous spec version was 2025-11-25. — [Wikipedia: Model Context Protocol](https://en.wikipedia.org/wiki/Model_Context_Protocol)

**Governance**
- The Agentic AI Foundation (AAIF) is a directed fund under the Linux Foundation, announced December 9, 2025.
- It was co-founded by Anthropic, Block and OpenAI, with support from Google, Microsoft, AWS, Cloudflare and Bloomberg.
- Its founding projects are MCP (from Anthropic), goose (from Block) and AGENTS.md (from OpenAI).
- MCP maintainers keep technical control: the LF "will not dictate the technical direction of MCP".

— [MCP joins the Agentic AI Foundation](https://blog.modelcontextprotocol.io/posts/2025-12-09-mcp-joins-agentic-ai-foundation/)

**Cross-vendor adoption**
- **OpenAI:**
  - The Responses API has supported remote MCP servers since May 2025. — [OpenAI Developer Community announcement](https://community.openai.com/t/introducing-support-for-remote-mcp-servers-image-generation-code-interpreter-and-more-in-the-responses-api/1266973)
  - ChatGPT developer mode gained full MCP client support, including write actions, in late 2025 (secondary source). — [truthifi: State of MCP 2026](https://truthifi.com/education/state-of-mcp-2026-ai-agents-custom-connectors)
- **xAI:** Remote MCP tools are supported in the xAI SDK, in the OpenAI-compatible Responses API, and in the Speech-to-Speech API. Transports are Streamable HTTP and SSE. The OpenAI-compatible endpoint lacks the `require_approval` and `connector_id` parameters. — [xAI Remote MCP Tools](https://docs.x.ai/developers/tools/remote-mcp)
- **Google:**
  - The Gemini API and its SDKs gained native MCP support in March 2026 (secondary source).
  - Google Cloud launched a managed remote MCP server for its agent platform in a June 30, 2026 post.

  — [truthifi: State of MCP 2026](https://truthifi.com/education/state-of-mcp-2026-ai-agents-custom-connectors); [Google Cloud blog: remote MCP server](https://cloud.google.com/blog/products/ai-machine-learning/gemini-enterprise-agent-platform-remote-mcp-server)
- Public MCP server counts are reported as "over 10,000" and "over 16,000" (secondary sources, inconsistent). — [tooldirectory.ai: State of MCP servers 2026](https://tooldirectory.ai/blog/state-of-mcp-servers-2026)

**App ecosystem (secondary roundups; verify each vendor's docs)**
- **GitHub:** Remote server at `api.githubcopilot.com/mcp/`, using OAuth or a personal access token.
- **Notion:** Remote server at `mcp.notion.com/mcp`, using OAuth.
- **Stripe:** Remote server at `mcp.stripe.com`, with docs at docs.stripe.com/mcp.
- **HubSpot:** Remote server at `mcp.hubspot.com`, GA April 13, 2026 with write access, using OAuth 2.1 with PKCE.
- **Slack:** Disputed. One source says a Slack-hosted server went GA Feb 17, 2026 at `mcp.slack.com/mcp`. Others say they could not verify it.
- **Google Workspace (Gmail, Calendar):** Remote servers were in Developer Preview as of May 2026 and require enrollment. Community servers remain common in production. One source says the Gmail server has no send tool.

— [OpenHelm: Best remote MCP servers 2026](https://www.openhelm.ai/blog/best-remote-mcp-servers-2026); [mcpservers.org remote list](https://mcpservers.org/remote-mcp-servers); [ChatForest best MCP servers](https://chatforest.com/guides/best-mcp-servers/)

**Tool-context engineering (Anthropic)**
- Loading every tool definition into context is costly. Presenting MCP servers as code APIs cut one example from 150,000 to 2,000 tokens (98.7%). — [Anthropic: Code execution with MCP](https://www.anthropic.com/engineering/code-execution-with-mcp)
- The Tool Search Tool loads tool definitions on demand. Anthropic recommends it when definitions exceed 10K tokens or there are 10 or more tools. In internal testing it raised Opus 4.5 MCP-eval accuracy from 79.5% to 88.1%. — [Anthropic: Advanced tool use](https://www.anthropic.com/engineering/advanced-tool-use)
- Platform docs suggest adding tool search once a toolset grows past about 20 tools. — [Claude docs: Manage tool context](https://platform.claude.com/docs/en/agents-and-tools/tool-use/manage-tool-context)
- Anthropic recommends namespacing tools by service and resource. — [Anthropic: Writing tools for agents](https://www.anthropic.com/engineering/writing-tools-for-agents)

**A2A (Agent2Agent)**
- Google launched A2A in April 2025. The Linux Foundation began hosting it in June 2025.
- In April 2026 the LF reported more than 150 supporting organizations and integration across Google, Microsoft and AWS platforms.

— [Linux Foundation press release](https://linuxfoundation.org/press/a2a-protocol-surpasses-150-organizations-lands-in-major-cloud-platforms-and-sees-enterprise-production-use-in-first-year)
- A 2026 explainer reports A2A v1.0 with signed Agent Cards and JSON-RPC and gRPC bindings, with native support in Azure AI Foundry, Bedrock AgentCore and Google ADK. A2A covers agent-to-agent delegation; MCP covers agent-to-tool access. — [You.com A2A explainer](https://you.com/resources/a2a-protocol-explained-what-agent-to-agent-communication-solves)
- One source claims A2A became an AAIF-hosted project on Aug 17, 2026. This is unverified. — [Pebblous analysis](https://blog.pebblous.ai/blog/a2a-mcp-agentic-ai-foundation-authorization/en/)

**Security**
- Simon Willison's "lethal trifecta": an agent that has (1) private data, (2) exposure to untrusted content and (3) a way to communicate externally can be made to exfiltrate data.
- He argues MCP aggravates this because users mix tools from different sources.
- A documented GitHub MCP exploit had a malicious public issue cause private repository data to leak into a public PR.

— [Willison: The lethal trifecta](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/); [Willison: MCP prompt injection](https://simonwillison.net/2025/Apr/9/mcp-prompt-injection/)

### Inferences
- A personal hub that reads email (untrusted content), has the owner's data, and can send messages or make payments hits all three legs of the trifecta by design. This argues for:
  - human approval on any outbound or irreversible action;
  - per-tool scoping;
  - keeping "read untrusted content" sub-agents separate from "act" sub-agents.
- New MCP servers should target the 2026-07-28 spec: stateless, CIMD-based auth, Streamable HTTP. That lets them run behind any load balancer or serverless platform.
- For apps without a solid first-party server, write a thin custom MCP server over the vendor REST API. Use a unified-API vendor only if many integrations are needed fast.
- A2A is unnecessary for a single-owner hub unless it must delegate to third-party agents.

### Gaps
- No first-party confirmation was obtained for the Slack or Google Workspace MCP server status. The proxy blocked modelcontextprotocol.io and the vendor docs.
- No data was collected on unified-integration vendors (e.g., Composio, Pipedream Connect, Arcade) that offer managed OAuth plus MCP for many apps.
- OAuth support details for xAI's remote MCP were not found.

## Agent frameworks/runtimes for a long-running personal assistant (tools, sub-agents, scheduling, HITL approvals)

### Takeaway
- **Claude Agent SDK:** The most "batteries-included" harness. It provides the Claude Code agent loop, built-in tools, MCP, subagents, hooks, permissions, sessions and skills. It is tied to Claude and to API-key authentication.
- **OpenAI Agents SDK:** Has the cleanest documented human-in-the-loop flow: approval interruptions, plus run state you can serialize and resume.
- **LangGraph:** The usual choice for explicit, checkpointed graph workflows.
- **Mastra:** The leading TypeScript full-stack option.
- **Pydantic AI:** A type-safe Python option.
- **Microsoft Agent Framework:** GA in April 2026; it merged AutoGen and Semantic Kernel.
- **Google ADK:** Suits Google Cloud users and has native A2A.

None of these frameworks gives durable scheduling on its own. Pair the framework with a durable workflow engine or cron.

### Cited Findings
**Claude Agent SDK**
- Python and TypeScript libraries that run the Claude Code binary, with the same agent loop and context management. — [Claude Agent SDK overview](https://code.claude.com/docs/en/agent-sdk/overview)
- Capabilities: built-in tools (files, commands, web search), hooks, subagents, MCP, permissions (which tools run automatically and which need approval), sessions (resume and fork), skills/commands/memory loaded from `.claude/`, and plugins. — [Claude Agent SDK overview](https://code.claude.com/docs/en/agent-sdk/overview)
- "Unless previously approved, Anthropic does not allow third party developers to offer claude.ai login or rate limits for their products, including agents built on the Claude Agent SDK. Use the API key authentication methods." — [Claude Agent SDK overview](https://code.claude.com/docs/en/agent-sdk/overview)
- Licensing is under Anthropic's Commercial Terms of Service, not an OSS license. — [Claude Agent SDK overview](https://code.claude.com/docs/en/agent-sdk/overview)
- Claude Managed Agents is an alternative: a hosted agent harness with sessions in an Anthropic-managed or self-hosted sandbox, priced at $0.08 per session-hour plus tokens. — [Claude Agent SDK overview](https://code.claude.com/docs/en/agent-sdk/overview); [Claude Pricing](https://platform.claude.com/docs/en/about-claude/pricing)

**OpenAI Agents SDK**
- Tools marked for approval pause the run and return "interruptions" that the app approves or rejects. — [OpenAI Agents JS: Human-in-the-loop](https://openai.github.io/openai-agents-js/guides/human-in-the-loop/)
- Run state can be serialized and resumed later from another process. — [openai-agents-python HITL docs](https://github.com/openai/openai-agents-python/blob/main/docs/human_in_the_loop.md)
- Hosted MCP tools accept an approval policy (`always`, `never`, or per-tool). — [OpenAI Agents JS: MCP](https://openai.github.io/openai-agents-js/guides/mcp/)
- Sessions provide a persistent memory layer. — [OpenAI Agents SDK (Python)](https://openai.github.io/openai-agents-python/)

**Comparison roundups (secondary; ratings conflict)**
- Vendor SDKs (Claude, OpenAI, Google ADK) are built for tight model integration. LangGraph, Pydantic AI and Microsoft Agent Framework work at the orchestration layer.
- LangGraph is credited with "checkpointing + time-travel debugging" and is the common pick for complex production workflows.
- Mastra is "best full-stack framework for TypeScript teams".
- Pydantic AI is type-safe but weaker on multi-agent support.

— [morphllm: AI agent frameworks 2026](https://www.morphllm.com/ai-agent-framework); [respan: Best AI agent frameworks](https://www.respan.ai/articles/best-ai-agent-frameworks); [agentlist: LangGraph vs CrewAI vs OpenAI Agents SDK vs Google ADK](https://www.agentlist.top/en/articles/best-ai-agent-framework-2026/)
- Microsoft Agent Framework 1.0 went GA on April 3, 2026, merging AutoGen and Semantic Kernel into one .NET and Python SDK. — [morphllm: AI agent frameworks 2026](https://www.morphllm.com/ai-agent-framework); [dupple: Best AI agent frameworks](https://dupple.com/learn/best-ai-agent-frameworks)
- Google ADK has 1.0 releases for Java and Go and native A2A support. — [agentlist comparison](https://www.agentlist.top/en/articles/best-ai-agent-framework-2026/)
- Cloudflare's `agents` SDK also documents a human-in-the-loop pattern. — [cloudflare/agents HITL doc](https://github.com/cloudflare/agents/blob/main/docs/agents/human-in-the-loop.md)

### Inferences
- **Claude-centric hub:** Use the Claude Agent SDK as the "brain" process. It has the richest built-in harness: subagents, hooks for approval gates, skills and MCP. Route non-Claude calls through a gateway as tools or sub-agents.
- **Provider-neutral hub:** Use LangGraph (Python) or Mastra (TypeScript) on top of a gateway, with explicit checkpoints for approvals.
- **Tool-approval UX:** The OpenAI Agents SDK "interruption plus serialized state" pattern is a good model to copy even in other frameworks. It maps naturally to Telegram or WhatsApp "Approve / Reject" buttons.

### Gaps
- GitHub star counts, licenses and release activity could not be collected: the GitHub API was blocked for unattached repos in this session.
- From prior knowledge, unverified for October 2026: LangGraph, CrewAI, Pydantic AI, OpenAI Agents SDK and Microsoft Agent Framework are MIT; Google ADK is Apache-2.0; Mastra's core is Apache-2.0 with some enterprise directories under other terms.
- No search results covered Google ADK's sessions, memory or long-running tool features.
- It is unclear whether the Claude Agent SDK can target non-Anthropic models. Its docs only describe Claude, including via Bedrock, Vertex, Foundry and AWS. Using it with other providers through an Anthropic-compatible proxy such as LiteLLM is unverified.

## Memory and knowledge: long-term memory layers, vector DBs, RAG over personal documents

### Takeaway
- **Mem0:** Easiest to bolt on. It extracts facts and serves them at prompt time.
- **Zep/Graphiti:** Best for facts that change over time. It uses a bi-temporal knowledge graph, but needs a graph DB and LLM-heavy ingestion.
- **Letta (MemGPT lineage):** A full agent runtime in which the model edits its own memory blocks. Adopting it means adopting its harness.
- **Storage:** For one person, Postgres with pgvector, using hybrid full-text plus vector search, is the simplest store. Qdrant only pays off if heavy metadata filtering or large scale is needed.

Benchmark claims between these vendors conflict and should not drive the decision.

### Cited Findings
- Architecture differences:
  - Mem0 is a fact-extraction memory layer.
  - Letta is an agent runtime with self-edited memory blocks.
  - Zep (built on Graphiti) stores facts with bi-temporal validity windows; a contradicting fact invalidates the old one rather than deleting it.

  — [coworker.ai: Mem0 vs Zep vs Letta](https://coworker.ai/blog/mem0-vs-zep-vs-letta); [dataaspirant comparison](https://dataaspirant.com/blog/mem0-vs-letta-vs-zep/)
- Licensing and deployment:
  - Mem0 and Letta are listed as Apache-2.0.
  - Graphiti OSS runs on Neo4j, FalkorDB, Kuzu or Neptune.
  - Zep Cloud is the managed version.

  — [mnemoverse Q3 2026 comparison](https://mnemoverse.com/docs/library/ai-memory-solutions-2026-q3); [developersdigest memory providers](https://www.developersdigest.tech/blog/best-ai-agent-memory-providers-2026)
- Mem0 needs about two API calls to adopt (add and search). Adopting Letta means adopting its harness. — [coworker.ai comparison](https://coworker.ai/blog/mem0-vs-zep-vs-letta)
- **Benchmarks conflict:** One source puts Zep ahead on LongMemEval (63.8% vs Mem0's 49.0%). Mem0 self-reports 94.4% (April 2026). Zep's 65.99% was later "corrected down to 58.44%". — [dataaspirant](https://dataaspirant.com/blog/mem0-vs-letta-vs-zep/); [fountaincity: 8 knowledge systems](https://fountaincity.tech/resources/blog/agent-memory-knowledge-systems-compared/)
- Graph ingestion is LLM-heavy because every episode triggers entity extraction. Zep advertises sub-200ms retrieval, while OSS Graphiti benchmarks show 600–800ms p95. — [developersdigest](https://www.developersdigest.tech/blog/best-ai-agent-memory-providers-2026)
- pgvector versus Qdrant:
  - pgvector is the choice if you already run Postgres, since there is no second system to back up. Its practical ceiling is about 10M vectors.
  - Qdrant is best for filtered search (filterable HNSW plus payload indexes).
  - pgvector wins for hybrid lexical-plus-vector search.

  — [wz-it: Qdrant vs pgvector](https://wz-it.com/en/knowledge/ki/qdrant-vs-pgvector/); [alexcloudstar vector DB comparison](https://alexcloudstar.com/blog/vector-database-comparison-2026/)
- The Gemini embedding model (`gemini-embedding-001`, July 2025) costs $0.15 per 1M input tokens. This is an older price. — [Google Developers Blog: Gemini Embedding GA](https://developers.googleblog.com/gemini-embedding-available-gemini-api/)

### Inferences
- A pragmatic personal stack:
  - Postgres with pgvector for documents and embeddings.
  - Mem0 OSS on the same Postgres for user facts and preferences.
  - A cheap model (Haiku 5.5, gpt-6-luna or Flash-Lite) for memory extraction.
  - Optionally add Graphiti later for "who/what/when" business relationships, such as clients, deals and dates.
- The 1M-token context windows on current flagships reduce the need for aggressive RAG on small corpora. Retrieval remains cheaper per query because of input-token cost.

### Gaps
- No current (October 2026) pricing was collected for Mem0 Cloud, Zep Cloud or Letta Cloud.
- No independent, reproducible memory benchmark was found.
- Current embedding model prices from OpenAI and others were not collected.

## Voice ("Jarvis" feel): speech-to-speech APIs, orchestration frameworks, wake word, latency

### Takeaway
There are two architectures:
- **Native speech-to-speech:** OpenAI `gpt-realtime-2.1`, Google `gemini-3.8-live`, or xAI voice. This gives the lowest latency and the most natural turn-taking.
- **Cascaded STT → LLM → TTS:** Orchestrated by Pipecat (BSD-2) or LiveKit Agents (Apache-2.0). It lets any LLM, including Claude, be the brain, at a typical time-to-first-audio under about 800ms.

ElevenLabs Agents is the managed shortcut at about $0.08/min plus LLM.

Gemini Live is by far the cheapest per minute, but bills while listening.

For the wake word, Picovoice's free tier was reportedly discontinued on June 30, 2026. openWakeWord's code is Apache-2.0, but its pretrained models are non-commercial, which is fine for personal use.

### Cited Findings
**Native speech-to-speech pricing**
- OpenAI `gpt-realtime-2.1`: $32 per 1M audio input tokens, $0.40 cached, and $64 per 1M audio output. `gpt-realtime-2.1-mini` costs $10 / $0.30 / $20. The original `gpt-realtime` is marked deprecated. — [OpenAI Pricing](https://developers.openai.com/api/docs/pricing); [GPT-Realtime-2.1 model page](https://developers.openai.com/api/docs/models/gpt-realtime-2.1)
- Google `gemini-3.8-live`:
  - $3 per 1M audio input tokens and $12 per 1M audio output; text costs $0.75 / $4.50.
  - That equals about $0.005/min for input audio and $0.018/min for output audio.
  - Audio runs at about 25 tokens per second.
  - Accumulated audio tokens are re-billed on every turn.
  - "Proactive audio" is permanently on, so input is charged while the model listens.
  - Gemini 3.1 Flash Live is now legacy.

  — [Google blog: Gemini 3.8 Live](https://blog.google/innovation-and-ai/technology/developers-tools/build-real-time-voice-applications-gemini-audio/); [Gemini pricing](https://ai.google.dev/gemini-api/docs/pricing); [Live API best practices](https://ai.google.dev/gemini-api/docs/live-api/best-practices)
- xAI voice speech-to-speech costs $0.08/min. xAI's S2S API supports remote MCP tools. — [xAI Pricing](https://docs.x.ai/developers/pricing); [xAI Remote MCP](https://docs.x.ai/developers/tools/remote-mcp)

**Managed and orchestration platforms**
- ElevenLabs Agents:
  - Plans: Free (15 minutes), Starter $6, Creator $11, Pro $99, Scale $299, Business $990.
  - Extra minutes cost $0.08/min; text messages cost $0.003 each.
  - Burst over the concurrency limit costs $0.16/min.
  - LLM usage is billed separately; the docs are ambiguous on whether it is deducted from credits.
  - Silent periods are billed at 5% of the per-minute rate.

  — [ElevenLabs Agents pricing](https://elevenlabs.io/pricing/agents); [ElevenLabs burst pricing](https://elevenlabs.io/docs/agents-platform/guides/burst-pricing); [ElevenLabs PAYG announcement](https://elevenlabs.io/blog/weve-lowered-api-agents-pricing-and-introduced-pay-as-you-go)
- LiveKit Agents is open source (Apache-2.0). LiveKit Cloud costs $0.01 per agent-session minute after 1,000 free minutes and 5 concurrent sessions. — [forasoft LiveKit guide](https://www.forasoft.com/blog/article/livekit-ai-agent-development); [micdrop platform comparison](https://micdrop.dev/blog/top-ai-voice-agent-platforms)
- Pipecat is open source (BSD-2). Pipecat Cloud costs $0.01–$0.03 per active agent minute, depending on instance size. — [micdrop platform comparison](https://micdrop.dev/blog/top-ai-voice-agent-platforms); [rywalker: Agentic voice APIs](https://rywalker.com/research/agentic-voice-apis)

**Latency (secondary, partly vendor-sourced)**
- One estimate puts a full cascaded pipeline's time to first audio under about 800ms. — [forasoft](https://www.forasoft.com/blog/article/livekit-ai-agent-development)
- Cartesia, a competing TTS vendor, reports its Sonic 3.5 at 351ms P90 to first audio, versus more than 1s for the ElevenLabs models it tested. — [Cartesia: AI voice agent platforms](https://www.cartesia.ai/learn/ai-voice-agent-platforms)
- Another comparison says ElevenLabs' "sub-150ms" covers only the model stage, with a real round trip nearer 700ms. — [devtoollab voice platforms](https://devtoollab.com/blog/best-ai-voice-agent-platforms)

**Wake word**
- Picovoice reportedly told users that free-tier AccessKeys would stop working after June 30, 2026, with no non-commercial tier planned. This comes from a forum post relaying an email, not an official announcement. — [Home Assistant community thread](https://community.home-assistant.io/t/fyi-picovoice-confirmed-free-tier-accesskeys-will-stop-working-after-june-30-2026/1012744)
- openWakeWord's code is Apache-2.0. Its pretrained models are CC BY-NC-SA 4.0 (non-commercial) because of their training data. — [openWakeWord model README (Hugging Face)](https://huggingface.co/davidscripka/openwakeword/raw/main/README.md); [openwakeword on PyPI](https://pypi.org/project/openwakeword)

### Inferences
- **"Jarvis" in the browser or phone app:**
  - `gemini-3.8-live` is the cheapest to leave on.
  - `gpt-realtime-2.1` is the premium option.
  - Both can call MCP or function tools, which lets the voice layer hand heavy work to the main agent (e.g., Claude) as a tool call.
- **Claude as the voice brain:** Use a Pipecat or LiveKit cascaded pipeline with streaming STT, Claude Haiku/Sonnet 5.5 and a low-latency TTS. Expect roughly 0.6–1.0s turn latency.
- **Always-listening home device:** Run openWakeWord on-device (a Raspberry Pi or similar) to gate audio. This avoids paying Live API "listening" charges continuously.

### Gaps
- OpenAI's audio tokens-per-minute rate was not found, so per-minute cost for `gpt-realtime-2.1` is not computed.
- No first-party Picovoice pricing page was retrieved.
- microWakeWord licensing was not found.
- No independent, end-to-end latency benchmark across OpenAI Realtime, Gemini Live and cascaded Claude pipelines was found.

## Workflow/automation and durable execution (n8n, Temporal, Inngest, Trigger.dev, cron)

### Takeaway
- **n8n (self-hosted):** Fine for the owner's own internal automations under its Sustainable Use License. It cannot be the backend of a product sold to others.
- **Durable agent loops** (wait for approval, retry, scheduled jobs):
  - Trigger.dev has the cheapest entry, with a free tier and a $10 Hobby plan.
  - Inngest has a generous free tier of 100K executions.
  - Temporal is the most robust but heaviest. Temporal Cloud starts around $100–200/month, or you self-host it.
- Plain cron or systemd timers suffice for a few daily briefings.

### Cited Findings
- **n8n Sustainable Use License:**
  - Grants free use, modification and redistribution, limited to "your own internal business purposes" or non-commercial and personal use.
  - Explicitly NOT allowed: using n8n as the backend for a feature of your own app, for example collecting customers' HubSpot credentials to sync data.
  - Restricted where a product's value derives "entirely or substantially" from n8n.
  - Consulting and building workflows for clients is allowed.
  - The license applies to self-hosted n8n only; n8n Cloud has its own terms.

  — [n8n docs: Sustainable Use License](https://docs.n8n.io/privacy-and-security/sustainable-use-license); [n8n License FAQ](https://docs.n8n.io/n8n-community-license/community-license/license-faq)
- **Temporal Cloud:** Starts at $100/month (Essentials) per one source, or $200/month base per another. Billing is per action, at about $25 per 1M actions. — [comparetiers: Temporal vs Trigger.dev](https://comparetiers.com/compare/temporal-vs-trigger-dev); [apiscout comparison](https://apiscout.dev/guides/inngest-vs-triggerdev-vs-temporal-2026)
- **Trigger.dev:**
  - Free plan with $5/month of credits, 20 concurrent runs and 5 team members.
  - Hobby costs $10/month. Pro costs $50/month (another source says $25).
  - Compute starts at $0.0000169/sec plus a per-run fee.
  - Open source and self-hostable.

  — [comparetiers: Inngest vs Trigger.dev](https://comparetiers.com/compare/inngest-vs-trigger-dev); [buildmvpfast comparison](https://www.buildmvpfast.com/blog/inngest-vs-trigger-dev-vs-bullmq-background-jobs-nextjs-2026)
- **Inngest:** 100K free executions/month. Pro costs about $75/month for 1M executions. Step executions count toward the run total. — [kanopylabs comparison](https://kanopylabs.com/blog/inngest-vs-trigger-dev-vs-temporal); [comparetiers: Inngest vs Temporal](https://comparetiers.com/compare/inngest-vs-temporal)
- **Lightweight scheduling in practitioner builds:** One personal-assistant tutorial runs its scheduled jobs (e.g., morning briefings) under launchd or systemd on always-on hardware. — [kiwop: Build a personal AI assistant with Claude Code + MCP](https://www.kiwop.com/en/blog/build-personal-ai-assistant-claude-code-mcp)

### Inferences
- **Owner-only hub:** n8n self-hosted is license-compliant and gives a large prebuilt integration catalog. If the founder later wants to sell the hub to clients, n8n becomes a licensing problem. Trigger.dev, Inngest or Temporal avoid that.
- **Human-in-the-loop approvals** that may wait hours (e.g., "approve this invoice") map naturally to durable "wait for event" steps in Inngest or Trigger.dev, or Temporal signals.

### Gaps
- Vendor pricing pages for Temporal, Inngest and Trigger.dev were not fetched directly. Figures are from aggregator sites and conflict.
- The n8n Cloud price and the n8n AI Agent node capabilities were not researched.

## Front-ends and channels: web, mobile, Telegram/WhatsApp/Discord

### Takeaway
- Practitioners overwhelmingly use **Telegram** as the first "everywhere" interface for a personal assistant. It needs a bot token and an allowlist of the owner's user ID, and it supports voice notes, photos and documents.
- **WhatsApp Business** is costlier and more regulated. Since Oct 1, 2026 even service and utility replies are billed beyond a free allowance.
- A **web app** (with a realtime voice page) plus a messaging bot covers most needs before building native mobile apps.

### Cited Findings
- Open-source Claude-Telegram personal assistants:
  - `linuz90/claude-telegram-bot` turns Claude Code into a personal assistant over Telegram. It needs a bot token and an allowed user ID, and accepts voice, photos and documents. — [GitHub: claude-telegram-bot](https://github.com/linuz90/claude-telegram-bot)
  - A 30-line Bash approach runs Claude on a VPS behind a Telegram bot. — [renezander: Claude Telegram bot in 30 lines of Bash](https://renezander.com/blog/telegram-bot-claude-api/)
- A Raspberry Pi 4 (8GB) build runs Claude Code with Telegram as the remote interface and MCP connectors for Gmail, Calendar and PDF analysis. — [Medium: Raspberry Pi personal AI assistant](https://medium.com/data-science-collective/i-turned-a-raspberry-pi-into-a-personal-ai-assistant-using-claude-code-channels-and-telegram-27488743b480)
- Telegram MCP servers for the owner's personal account (userbot over MTProto, 182 tools) also exist. One adds a plan-and-apply step for mutating actions. — [GitHub: mcp-telegram](https://github.com/mcp-telegram/mcp-telegram)
- WhatsApp Business Platform pricing:
  - On Oct 1, 2026 the last free lanes closed: replies inside the 24-hour window and utility messages are now billed.
  - There is an allowance of 1,000 free service messages per business number per month.
  - Example US rates: marketing about $0.025 and utility about $0.0034 per message.

  — [engagelab: WhatsApp API pricing 2026](https://www.engagelab.com/blog/whatsapp-business-api-pricing); [blueticks: per-message pricing 2026](https://blueticks.co/blog/whatsapp-business-pricing-change-2026-per-message); [flowcall: rates by country Oct 2026](https://flowcall.co/blog/whatsapp-business-api-pricing-2026)
- OpenClaw, the most prominent open-source personal assistant of 2026, connects through messaging channels, with "DM pairing" for access control. — [Wikipedia: OpenClaw](https://en.wikipedia.org/wiki/OpenClaw); [dev.to: OpenClaw in 2026](https://dev.to/saschadev/openclaw-in-2026-power-risk-and-how-to-keep-your-self-hosted-ai-agent-in-check-8a8)

### Inferences
- Telegram's free bot API, inline keyboards for Approve/Reject, and native voice notes make it the lowest-friction channel for an owner-only hub.
- For a web front-end, a TypeScript stack (e.g., Next.js with the Vercel AI SDK, or Mastra) pairs naturally with Vercel AI Gateway. A Python stack pairs with LiteLLM and LangGraph or Pydantic AI.
- Mobile can start as a PWA. Native apps are needed mainly for an always-available voice button and OS integrations.

### Gaps
- Telegram Bot API pricing and terms and Discord bot terms were not fetched from official sources; that Telegram's Bot API is free is general knowledge, not verified here.
- Mobile frameworks (React Native/Expo, Flutter) and web frameworks were not researched for 2026 specifics.
- Meta's official WhatsApp pricing page was not retrieved; rates come from secondary sources.

## Hosting/deployment options and rough monthly cost for personal use

### Takeaway
A single small VPS is enough to host the gateway, agent runtime, Postgres/pgvector, memory, bot webhooks and a scheduler. A Hetzner CX23 at about €5.50–6/month is enough, though Hetzner raised prices on June 15, 2026. A home server or Raspberry Pi is viable for the always-on and wake-word pieces. Running frontier-class open-weight models locally needs serious GPUs. Small local models (gpt-oss-20b, Qwen ~27B, Gemma 4) fit a single GPU or a 16–32GB machine.

Realistic all-in spend for one heavy personal user is about **$30–300/month**. LLM tokens dominate, plus voice minutes if voice is used heavily.

### Cited Findings
- Hetzner price increase:
  - Effective June 15, 2026: CX/CAX plans rose 30–40%, and CPX/CCX more than doubled.
  - Entry CX23 (2 vCPU, 4GB) went from €3.99 to €5.99 per one source, or €5.49 per another.
  - Plans include 20TB of EU traffic.

  — [costgoat Hetzner calculator](https://costgoat.com/pricing/hetzner); [cybernews: Hetzner price increase](https://cybernews.com/security/hetzner-increases-vps-hosting-price/); [learnwithhasan Hetzner review](https://learnwithhasan.com/self-hosting-hub/vps-providers/hetzner/)
- Open-weight models, October 2026 (secondary; names and specs vary between sources):
  - Kimi K3 and GLM-5.3 lead the open-weight index but need rack-class hardware; one source cites at least 8 GB300 GPUs for Kimi K3.
  - DeepSeek-V4.1-Flash is MIT-licensed.
  - Qwen3.6/3.8-27B (about 18GB at Q4, Apache-2.0) and Gemma 4 31B fit a single GPU.
  - gpt-oss-20b (Apache-2.0) runs on a 16GB laptop.
  - Runtimes: Ollama, vLLM, SGLang and llama.cpp.
  - Kimi K3 and GLM-5.3 carry custom licenses with revenue or API-service thresholds.

  — [pasqualepillitteri: open-weight models Oct 2026](https://pasqualepillitteri.it/en/news/24368/best-open-weight-models-october-2026-compared); [Hugging Face blog: open models to run locally](https://huggingface.co/blog/daya-shankar/open-source-llm-models-to-run-locally); [morphllm: best open-source LLMs](https://www.morphllm.com/best-open-source-llm)
- One practitioner guide budgets a Claude Max ×20 subscription (about $200/month) as the main cost of a Claude Code-based personal assistant. — [kiwop guide](https://www.kiwop.com/en/blog/build-personal-ai-assistant-claude-code-mcp)
- The Agent SDK docs prohibit third-party products from offering claude.ai subscription login. — [Claude Agent SDK overview](https://code.claude.com/docs/en/agent-sdk/overview)
- Unit prices used in the estimate below are those cited in the model, voice and workflow sections above (Claude pricing, Gemini Live, ElevenLabs, Trigger.dev/Inngest). — [Claude Pricing](https://platform.claude.com/docs/en/about-claude/pricing); [Google blog: Gemini 3.8 Live](https://blog.google/innovation-and-ai/technology/developers-tools/build-real-time-voice-applications-gemini-audio/); [ElevenLabs Agents pricing](https://elevenlabs.io/pricing/agents)

### Inferences
**Worked LLM cost estimate.** These are my assumptions, not sourced. One "agentic task" makes 5 model calls. Each call sends about 25K input tokens: a 20K cached prefix plus 5K new tokens. Each call outputs 800 tokens. The first call writes the 20K prefix to the 5-minute cache.

| Model | Cost per task | 300 tasks/mo (10/day) | 900 tasks/mo (30/day) | How the per-task cost is built |
| --- | --- | --- | --- | --- |
| Claude Sonnet 5.5 | ≈ $0.15 | ≈ $44 | ≈ $133 | First call ≈ $0.068 (20K × $2.50 cache write + 5K × $2 + 800 × $10, per M tokens); four later calls ≈ $0.02 each |
| Claude Opus 5.5 | ≈ $0.30 | ≈ $89 | ≈ $266 | All rates are 2x Sonnet 5.5 |
| Claude Haiku 5.5 | ≈ $0.0074 | ≈ $2 | ≈ $7 | All rates are 1/20 of Sonnet 5.5 |

gpt-6.1-sol has the same list rates as Sonnet 5.5, so it gives a similar estimate. A router that sends about 70% of tasks to a tiny model and keeps the frontier model for about 5% would put a heavy user around $30–80/month in LLM spend.

**Voice estimate.** Assume 30 min/day (about 900 min/month), split 60% listening and 40% speaking.
- `gemini-3.8-live`: base cost ≈ 540 × $0.005 + 360 × $0.018 ≈ $9/month. The real cost is higher because accumulated audio tokens are re-billed every turn.
- ElevenLabs Agents or xAI speech-to-speech at $0.08/min: ≈ $72/month, plus LLM cost for ElevenLabs.

**Infrastructure estimate.**
- One VPS: about €6–20/month.
- Gateway: LiteLLM self-hosted at $0, or OpenRouter at 5.5% of credits.
- Durable execution: Trigger.dev free or $10, or Inngest free.
- Postgres/pgvector and Mem0 OSS on the same box at $0.
- Telegram at $0.

**Total.**
- Text-only light use: about $15–50/month.
- Heavy agentic use with routing: about $50–150/month.
- Heavy use plus daily voice on premium models plus Opus/Fable-heavy work: about $150–300+/month.

**Local models** mostly cut cost for background or private tasks such as classification, embeddings and summarization. They do not replace frontier models for complex agentic tool use at personal scale. GPU hardware is a capital expense, not a monthly one.

### Gaps
- Hetzner's official pricing page was not fetched; aggregator figures conflict (€5.49 vs €5.99 for the CX23).
- Other hosts (Fly.io, Railway, Render, Cloudflare Workers/Durable Objects, AWS Lightsail) were not price-checked.
- No sourced figure for GPU or home-server hardware costs.
- Token-usage assumptions are illustrative, not measured from a real personal-assistant workload.

## Reference architectures and practitioner write-ups (2025–2026): what worked, what didn't

### Takeaway
The dominant 2026 reference point is **OpenClaw**, an open-source, self-hosted "personal AI that actually does things". Its design is a gateway daemon on the owner's machine, messaging-app channels, Claude as the default model, and a skills marketplace. Its security problems in 2026 are the main cautionary tale:
- malicious skills on its marketplace;
- internet-exposed instances;
- agents running with full host privileges.

Smaller builds converge on a common pattern: Claude Code or the Agent SDK, MCP connectors for Gmail, Calendar and Slack, a Telegram bot restricted to the owner, and cron or systemd for briefings.

### Cited Findings
- **OpenClaw architecture:**
  - Runs as a Gateway daemon on the user's machine, keeping messages, files, calendar and email local.
  - Anthropic's Claude is the default external API.
  - "The agent can do anything you can do on that machine, plus whatever external APIs you wire in."

  — [dev.to: OpenClaw in 2026](https://dev.to/saschadev/openclaw-in-2026-power-risk-and-how-to-keep-your-self-hosted-ai-agent-in-check-8a8); [omniscient.media: The OpenClaw story](https://www.omniscient.media/post/the-openclaw-story-architecture-features-security-and-the-rise-of-the-autonomous-personal-agent); [Wikipedia: OpenClaw](https://en.wikipedia.org/wiki/OpenClaw)
- **OpenClaw security lessons (secondary, unverified against the project changelog):**
  - February 2026: researchers found over 300 malicious skills on ClawHub.
  - Internet-exposed instances were flagged as an enterprise risk.
  - Running as root or with passwordless sudo makes every agent action effectively root.
  - Built-in mitigations: per-session Docker sandbox, tool allow/deny lists, DM pairing, and a VirusTotal partnership. Sandboxing is off by default for the main session.
  - Spring 2026 hardening added Landlock and seccomp profiles, required acknowledgment before installing unsigned skills, and fixed a memory-poisoning bug.

  — [dev.to: OpenClaw in 2026](https://dev.to/saschadev/openclaw-in-2026-power-risk-and-how-to-keep-your-self-hosted-ai-agent-in-check-8a8); [petronellatech: OpenClaw 2026 changelog](https://petronellatech.com/blog/openclaw-ai-agent-guide-2026/); [serenitiesai: OpenClaw privacy guide](https://serenitiesai.com/articles/self-hosted-ai-agents-openclaw-privacy-2026)
- OpenRouter publishes an official OpenClaw setup tutorial with model fallbacks. — [OpenRouter: OpenClaw + OpenRouter](https://openrouter.ai/blog/tutorials/openclaw-openrouter/)
- **Claude Code plus MCP personal assistant (kiwop):** about 500 lines of Python, Gmail/Slack/IMAP, scheduled briefings, and a two-way Telegram bot, run on always-on hardware under launchd or systemd. — [kiwop guide](https://www.kiwop.com/en/blog/build-personal-ai-assistant-claude-code-mcp)
- **Raspberry Pi 4 build:** Claude Code with Telegram and MCP connectors for Gmail and Calendar. — [Medium: Raspberry Pi assistant](https://medium.com/data-science-collective/i-turned-a-raspberry-pi-into-a-personal-ai-assistant-using-claude-code-channels-and-telegram-27488743b480)
- **Recurring practitioner advice:**
  - Restrict the bot to the owner's user ID.
  - Prefer bot tokens over userbots.
  - Require explicit approval for mutating actions; mcp-telegram's plan-and-apply step is one example.

  — [GitHub: claude-telegram-bot](https://github.com/linuz90/claude-telegram-bot); [GitHub: mcp-telegram](https://github.com/mcp-telegram/mcp-telegram)
- **Prompt injection is the core unsolved risk** for assistants that read untrusted content and can act. Willison argues guardrail products are insufficient and that users must avoid combining all three legs of the trifecta. — [Willison: The lethal trifecta](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/)
- **Tool sprawl degrades accuracy and cost.** Use on-demand tool search or code-execution-style tool access once past roughly 10–20 tools. — [Anthropic: Advanced tool use](https://www.anthropic.com/engineering/advanced-tool-use); [Anthropic: Code execution with MCP](https://www.anthropic.com/engineering/code-execution-with-mcp)

### Inferences
A reference architecture for a solo founder, synthesized from the findings above:
1. **Channels:** Telegram bot (owner-only), a web app (chat plus a realtime voice page) and optionally WhatsApp.
2. **Orchestrator:** Claude Agent SDK (Claude-first) or LangGraph/Mastra (provider-neutral), running as a long-lived service.
3. **Model access:** A LiteLLM proxy or Vercel AI Gateway, routing across Claude, GPT-6.x, Grok 4.7, Gemini and local Ollama models. OpenRouter can serve as a catch-all.
4. **Tools:** First-party remote MCP servers (GitHub, Notion, Stripe, HubSpot), plus custom MCP servers for gaps (Gmail and Calendar while Google's servers are in preview, and internal business systems). Use tool search to keep context small.
5. **Memory:** Postgres with pgvector plus Mem0 OSS. Graphiti is optional.
6. **Durability and scheduling:** Trigger.dev or Inngest for approvals and long waits, or cron/systemd for simple briefings.
7. **Voice:** Gemini 3.8 Live or OpenAI Realtime calling the orchestrator as a tool, or a Pipecat/LiveKit cascade with Claude. Use openWakeWord on a home device.
8. **Security:**
   - Human approval for outbound and irreversible actions.
   - Separate low-privilege "reader" agents for untrusted email and web content.
   - Least-privilege OAuth scopes.
   - No public exposure of the control plane (VPN or Tailscale-style access).
   - No root.
   - Vet any third-party skills or MCP servers.

The main failure modes reported were security, not capability: malicious plugins, exposed instances and over-privileged agents. Tool overload and runaway token cost are the next most common.

### Gaps
- No first-person, detailed "what failed" retrospective from a solo founder was found. The lessons are inferred from tutorials, security write-ups and OpenClaw coverage.
- OpenClaw's official repo, changelog and trust site could not be checked directly. Star counts and current release status are unverified.
- Other notable personal-assistant projects were not researched for 2026 status. Examples include Khoj, Open WebUI and Home Assistant Assist with an LLM backend.
