# Assemble Your Jarvis, Then Lock It Down

As of October 2026, no product delivers the whole "Jarvis" brief: one interface over Claude, ChatGPT, Grok and Gemini, an always-on agent that acts across your social accounts and businesses, and security you can trust. The best route for a solo founder is to **adopt an MIT-licensed chat front-end (LibreChat), build a thin, hardened agent core behind a model gateway, and connect everything else through official APIs and MCP servers**. The parts are now cheap. Mid-tier models from all four labs cost about **$2 per million input tokens and $6–10 per million output tokens**. One small VPS can host the whole stack, and a heavy personal user can run the core hub for **about $50–150 a month** ([Claude Pricing](https://platform.claude.com/docs/en/about-claude/pricing); [xAI Models](https://docs.x.ai/developers/models)). The hard limits are policy and security, not technology. Anthropic and Google forbid routing consumer subscriptions through third-party tools, and Google suspended accounts that tried, so Claude and Gemini need pay-per-token API keys ([Claude Code docs](https://code.claude.com/docs/en/legal-and-compliance); [OECD AI Incident](https://oecd.ai/en/incidents/2026-02-23-ce89)). Official social APIs serve business surfaces, not personal inboxes: you can publish to LinkedIn as yourself but cannot read your LinkedIn messages, and WhatsApp's Business API has banned general-purpose AI assistants since January 2026 ([Microsoft Learn](https://learn.microsoft.com/en-us/linkedin/marketing/community-management/shares/network-update-social-actions?view=li-lms-2025-04); [respond.io](https://respond.io/blog/whatsapp-general-purpose-chatbots-ban)). The 2026 wave of open-source "claw" agents shows the cost of skipping security design: one-click remote code execution, more than 40,000 internet-exposed instances, and hundreds of malicious skills ([Techzine](https://www.techzine.eu/news/security/138633/over-40000-openclaw-agents-vulnerable/); [Barrack.ai](https://blog.barrack.ai/openclaw-security-vulnerabilities-2026/)). The UK's National Cyber Security Centre (NCSC) warns that prompt injection "may never be totally mitigated" ([NCSC](https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection)). The design below therefore splits the agent into quarantined readers and narrow executors behind a deterministic policy gate. A four-phase, roughly twelve-week plan sets up the security foundations in week one and adds tools that can write or send only once the controls that contain them exist.

## Nothing on the market combines multi-model chat, an always-on agent and safe defaults

Existing options fall into three camps, and each covers one slice of the Jarvis idea. **Self-hosted multi-provider chat front-ends are mature and actively maintained.** Open WebUI (156k GitHub stars), NextChat (89k), LobeHub (83k), AnythingLLM (67k) and LibreChat (46k) all had commits within days of October 22, 2026, and most now support MCP and run agents ([Open WebUI](https://github.com/open-webui/open-webui); [LibreChat](https://github.com/LibreChat-AI/LibreChat); [AnythingLLM](https://github.com/Mintplex-Labs/anything-llm)). If you might ever sell what you build, their licenses matter more than their feature lists. Since v0.6.6, Open WebUI forbids removing its branding unless the deployment has **50 or fewer users** in a 30-day period, you have written permission as a contributor, or you hold an enterprise license ([Open WebUI docs](https://docs.openwebui.com/license/)). LobeHub's community license requires a commercial license to distribute a derivative work ([LobeHub LICENSE](https://cdn.jsdelivr.net/npm/@lobehub/chat@1.143.3/LICENSE)). LibreChat, AnythingLLM, NextChat and Big-AGI are MIT-licensed. Cherry Studio (AGPL-3.0) and Chatbox (GPL-3.0) are copyleft ([Cherry Studio](https://github.com/CherryHQ/cherry-studio); [Chatbox](https://github.com/chatboxai/chatbox)). LibreChat has the strongest backing: **ClickHouse acquired it in November 2025**, and a Shopify engineer reported connecting more than 30 internal MCP servers through it ([ClickHouse blog](https://clickhouse.com/blog/clickhouse-acquires-librechat)). The whole camp shares one limit: these tools are built around chat. They are excellent control panels for talking to many models, but none is mainly an always-on agent that watches your channels and acts.

That niche went to the second camp, the self-hosted "claw" runtimes. They are the closest thing to Jarvis that exists, and also the clearest warning. **OpenClaw (393k stars) and Hermes Agent (256k stars)**, both MIT, run 24/7 on your own machine or VPS. They take commands over WhatsApp, Telegram, Slack, Discord or email, keep persistent memory, run scheduled jobs, and add abilities through community-published skills. Hermes links one agent and one memory to more than 20 messaging platforms ([OpenClaw](https://github.com/openclaw/openclaw); [Hermes Agent](https://github.com/NousResearch/hermes-agent); [Parallel](https://parallel.ai/articles/what-is-hermes-agent)). Their security record is poor:

- **OpenClaw:** CVE-2026-25253 (CVSS 8.8) let one malicious link steal the gateway token and run code remotely. It worked even on installs bound only to localhost, because the victim's own browser made the connection ([Wiz](https://www.wiz.io/vulnerability-database/cve/cve-2026-25253)).
- **Exposed installs:** researchers found **more than 40,000 OpenClaw instances open to the internet, 63% of them judged remotely exploitable**, mostly because the gateway listened on all network interfaces (0.0.0.0) by default ([Techzine](https://www.techzine.eu/news/security/138633/over-40000-openclaw-agents-vulnerable/)).
- **Malicious skills:** Koi Security flagged **341 of 2,857 skills on ClawHub, OpenClaw's skill marketplace, as malicious**, mostly infostealers. Anyone with a week-old GitHub account could publish ([Barrack.ai](https://blog.barrack.ai/openclaw-security-vulnerabilities-2026/)).
- **nanobot**, a lighter runtime, shipped a CVSS 9.8 flaw that let an incoming email run an attacker's instructions ([CodeAnt](https://www.codeant.ai/vulnerability-database/cve-2026-33654)).
- **Hermes** writes memories on its own by default, which critics call an opening for memory poisoning ([MayhemCode](https://www.mayhemcode.com/2026/09/hermes-agent-review-2026-features.html)).

Forking either one means inheriting this debt, plus backlogs of **9,371 and 50,455 open issues and pull requests**.

The third camp is the vendors' own walled gardens, each now a credible hub for one provider. All four labs sell roughly **$20, $100 and $200 tiers** with memory, app connectors, voice and mobile apps ([Tech Insider](https://tech-insider.org/chatgpt-vs-gemini-vs-claude-pro-2026/)). OpenAI's Dots are always-on agents with their own cloud computers. At launch they are Pro-only, set up from the desktop, and unavailable in the EEA, the UK and Switzerland ([VentureBeat](https://venturebeat.com/technology/openai-launches-dots-always-on-ai-agent-coworkers-and-chatgpt-space-where-they-can-collaborate-with-human-teams); [DataCamp](https://www.datacamp.com/blog/openai-dots)). Claude's chat and its Cowork agent have shared one memory since August 25, 2026 ([9to5Mac](https://9to5mac.com/2026/08/25/anthropic-update-unifies-memory-feature-across-claude-cowork-and-chat/)). Google's agent is now called Gemini Spark ([Gemini release notes](https://gemini.google/release-notes/)), and xAI's Grok Bot hands work to persistent cloud computers for SuperGrok subscribers ([Kingy.ai](https://kingy.ai/blog/what-is-grok-bot/)). Two problems keep any of them from being your hub. First, **memory does not carry between vendors** ([MemoryPlugin](https://blog.memoryplugin.com/chatgpt-plus-vs-claude-pro-vs-google-ai-pro/)). Second, products change constantly: OpenAI retired ChatGPT's agent mode around August 2026 in favor of "Work" ([DataCamp](https://www.datacamp.com/blog/openai-dots)). Closed commercial agents such as Lindy ($49.99–$199.99 a month) take the hosting work off your hands but give you less control ([Lindy](https://www.lindy.ai/pricing)).

| Path | Best candidates | What it gives you | What it lacks | Verdict |
|---|---|---|---|---|
| Adopt a chat front-end | LibreChat (MIT), Open WebUI (personal use), AnythingLLM (MIT) | One UI over every model, MCP, multi-user login, document search (RAG) | Always-on agency, messaging channels, a security policy | **Adopt LibreChat** as the main chat interface |
| Fork a claw runtime | OpenClaw, Hermes Agent, nanobot | 24/7 agent, 20+ messaging channels, scheduling | Safe defaults, vetted skills, a manageable codebase | **Do not fork**; borrow their channel and scheduling patterns |
| Rely on a vendor hub | ChatGPT Pro + Dots, Claude Max + Cowork, Gemini Spark, Grok Bot | Polished agents, voice, mobile | Cross-vendor memory, availability in every region, stability | **Keep as tools**, not as the hub |
| Buy a managed agent | Lindy | No servers to run | Access to the source, custom security | Optional for narrow tasks |
| Build a thin core | Agent SDK + gateway + MCP + policy engine | The control layer nobody sells | Your engineering time | **Build this part** |

The gap is specific. No product combines a polished multi-provider UI, an always-on agent you can reach from your phone, security-first defaults, and memory that works across providers. Security-first here means sandboxing, vetted tools, and approval prompts that show exactly what will run. That gap is where your own engineering effort belongs. It is also the product opportunity if you later want to sell what you build.

### Your subscriptions cannot be pooled into one hub, so API keys must be the base

The most consequential fact for your design is that **consumer subscriptions cannot be pooled behind one interface**:

- **Anthropic:** its docs state that "third-party developers may not offer Claude.ai login or route requests through Free, Pro, or Max credentials for their users", and subscription logins are reserved for Claude.ai and Claude Code ([Claude Code docs](https://code.claude.com/docs/en/legal-and-compliance)). Anthropic began enforcing this against OpenClaw users and other third-party tools on **April 4, 2026** ([Implicator](https://www.implicator.ai/anthropic-cuts-openclaw-from-claude-subscriptions-citing-unsustainable-compute-costs/)). You may still run Claude Code itself on your own plan. Since June 15, 2026, scripted use through the Agent SDK or `claude -p` on a subscription draws from a separate monthly Agent SDK credit ([Claude Code docs](https://code.claude.com/docs/en/legal-and-compliance)).
- **Google** went further. From about February 23, 2026 it restricted or suspended AI Ultra and Antigravity users who reached Gemini by logging in through OpenClaw ([OECD AI Incident](https://oecd.ai/en/incidents/2026-02-23-ce89)). Some reportedly lost Gmail and Workspace access too ([EngineersCodex](https://engineerscodex.com/google-restricts-ultra-accounts-openclaw)). For a business owner, that means losing the email account used to reset every other account.
- **OpenAI** moved the other way. "Sign in with ChatGPT" launched at DevDay on **September 29, 2026**. It lets Plus and Pro subscribers authorize apps to spend their plan allowance, with a weekly cap per app. Launch access is limited to open-source projects, local personal projects and selected private apps ([The New Stack](https://thenewstack.io/sign-in-with-chatgpt/)).
- **xAI** bills API access completely separately from SuperGrok ([DIYAI](https://diyai.io/ai-tools/text-generation/grok-pricing/)). Yet it publicly announced SuperGrok sign-in for Kilo Code ([x.ai](https://x.ai/news/grok-kilocode)), and LobeHub and Hermes support it too ([LobeHub docs](https://lobehub.com/docs/usage/providers/supergrok); [Hermes docs](https://hermes-agent.nousresearch.com/docs/ko/guides/xai-grok-oauth)).

The rule that follows: build the hub on API keys for all four providers. Treat ChatGPT and SuperGrok sign-in as an optional personal cost saving that the vendor can revoke. Never reverse-engineer Claude or Gemini consumer logins.

## A €6 server, a model gateway and MCP carry the whole stack

### Mid-tier models from all four labs now cost about the same

At the mid tier, choosing a model is no longer a cost decision. Anthropic's lineup, read directly from its docs, is Fable 5.1, Opus 5.5, Sonnet 5.5 and Haiku 5.5, all with 1M-token context windows ([Claude Models overview](https://platform.claude.com/docs/en/about-claude/models/overview)). The OpenAI, xAI and Google figures were taken from search-engine extracts of their official pages rather than read directly, so check them before budgeting.

| Tier | Anthropic | OpenAI | xAI | Google |
|---|---|---|---|---|
| Frontier | Fable 5.1 $10 / $50; Opus 5.5 $4 / $20 | gpt-6-astra $10 / $50 | grok-4.7 $2 / $6 (500K context) | gemini-4-argon $2 / $10 intro, $4 / $20 from Dec 1, 2026 |
| Everyday workhorse | Sonnet 5.5 $2 / $10 | gpt-6.1-sol $2 / $10 | grok-4.3 $1.25 / $2.50 | Gemini 3.8 Flash $0.75 / $3.75 intro, $1.50 / $7.50 from Jan 1, 2027 |
| Routing and background jobs | Haiku 5.5 $0.10 / $0.50 | gpt-6-luna $0.10 / $0.50 | — | Gemini 3.5 Flash-Lite $0.30 / $2.50 |

*Prices per million input / output tokens.* Sources: [Claude Pricing](https://platform.claude.com/docs/en/about-claude/pricing); [OpenAI Pricing](https://developers.openai.com/api/docs/pricing); [GPT-6.1 Sol](https://developers.openai.com/api/docs/models/gpt-6.1-sol); [GPT-6 Luna](https://developers.openai.com/api/docs/models/gpt-6-luna); [xAI Models](https://docs.x.ai/developers/models); [xAI Pricing](https://docs.x.ai/developers/pricing); [Gemini 4 Argon](https://ai.google.dev/gemini-api/docs/models/gemini-4-argon); [Gemini 3.8 Flash](https://ai.google.dev/gemini-api/docs/whats-new-gemini-3.8).

Three pricing details shape the architecture. First, the tiny tiers cost **20 to 100 times less** than frontier models. A router that sends triage, classification and memory extraction to Haiku or Luna is therefore the biggest single cost lever. Second, prompt caching matters for an assistant with a large, stable system prompt and tool list: reading cached input costs only 0.05x the normal input price on Opus and Sonnet 5.5 ([Claude Pricing](https://platform.claude.com/docs/en/about-claude/pricing)). Third, Anthropic notes that its tokenizer from Claude 4.7 onward produces about **30% more tokens** for the same text, which belongs in any estimate ([Claude Pricing](https://platform.claude.com/docs/en/about-claude/pricing)). Gemini 4 Argon's availability is also unclear. Google's changelog lists it as generally available from October 13, while a Google blog post describes a restricted rollout ([Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog); [Google blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-argon/)).

### A gateway keeps the agent provider-neutral, and MCP connects the tools

A gateway (a proxy in front of all model providers) gives your code one API for every provider, with fallbacks, budgets and cost tracking. The main options:

- **LiteLLM** is the self-hosted default. It is MIT-licensed and "free forever" for virtual keys, spend tracking, budgets, rate limits and fallbacks. Some features are enterprise-only: key rotation, tag-based budgets, and single sign-on for more than five users ([LiteLLM pricing](https://www.litellm.ai/pricing); [LiteLLM Enterprise](https://docs.litellm.ai/docs/enterprise)).
- **OpenRouter** is the fastest way to reach less common models. It charges provider prices with a 5.5% fee on credit purchases and does not bill failed or fallback requests ([OpenRouter fee](https://openrouter.ai/blog/announcements/simplifying-our-platform-fee/); [OpenRouter BYOK](https://openrouter.ai/docs/use-cases/byok)).
- **Vercel AI Gateway** adds no markup, even when you bring your own keys, but bringing your own keys requires its paid tier ([Vercel](https://vercel.com/docs/ai-gateway/pricing)).
- **Cloudflare AI Gateway** provides analytics, caching and rate limiting free. Spend limits based on actual token cost were added in June 2026 ([Cloudflare](https://developers.cloudflare.com/ai-gateway/reference/pricing/); [Cloudflare blog](https://blog.cloudflare.com/ai-gateway-spend-limits/)).

One caution shapes the choice. LiteLLM's own PyPI releases 1.82.7 and 1.82.8 were **backdoored on March 24, 2026**. The malware harvested environment variables and `.env` files holding LLM keys ([CSA research note](https://labs.cloudsecurityalliance.org/wp-content/uploads/2026/03/CSA_research_note_LiteLLM-PyPI-backdoor-AI-toolchain-supply-chain-20260327-csa-styled.pdf)). Self-hosting LiteLLM is still the right call for one user. Do it only with versions pinned by hash, and with keys injected from a secrets vault rather than stored in the gateway's environment. A sensible setup is LiteLLM for your four main providers, with OpenRouter added behind it as one more "provider" for experiments.

For tools, **MCP (Model Context Protocol) is the settled standard**. The current spec, dated 2026-07-28:

- removes per-connection session state, so servers are easier to scale;
- replaces dynamic client registration with Client ID Metadata Documents for logins;
- adds request headers that let gateways route traffic without reading the message body ([MCP blog](https://blog.modelcontextprotocol.io/posts/2026-07-28/)).

Governance moved to the Linux Foundation's Agentic AI Foundation in December 2025; Anthropic, Block and OpenAI co-founded it ([MCP joins AAIF](https://blog.modelcontextprotocol.io/posts/2025-12-09-mcp-joins-agentic-ai-foundation/)). OpenAI's Responses API, xAI's SDK and the Gemini API all connect to remote MCP servers ([OpenAI Community](https://community.openai.com/t/introducing-support-for-remote-mcp-servers-image-generation-code-interpreter-and-more-in-the-responses-api/1266973); [xAI Remote MCP](https://docs.x.ai/developers/tools/remote-mcp); [truthifi](https://truthifi.com/education/state-of-mcp-2026-ai-agents-custom-connectors)). Official remote servers exist for GitHub, Notion, Stripe and HubSpot; HubSpot's became generally available with write access on April 13, 2026. Google's Workspace servers were still in developer preview in May 2026, and the status of Slack's official server is disputed ([OpenHelm](https://www.openhelm.ai/blog/best-remote-mcp-servers-2026)). Too many tools degrade an agent. Anthropic's Tool Search, which loads tool definitions only when needed, raised Opus 4.5's accuracy on an MCP benchmark from **79.5% to 88.1%** ([Anthropic](https://www.anthropic.com/engineering/advanced-tool-use)). Presenting MCP servers to the model as code APIs cut one workflow from 150,000 to 2,000 tokens ([Anthropic](https://www.anthropic.com/engineering/code-execution-with-mcp)).

The choice of agent framework matters most for the core, because the core hosts your security checks:

- **Claude Agent SDK** is the most complete. It includes the Claude Code agent loop, built-in tools, MCP, subagents, hooks, permission rules that decide which tools run automatically and which need approval, resumable sessions, and skills. It runs under Anthropic's commercial terms and requires API-key login ([Claude Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview)).
- **OpenAI Agents SDK** has the cleanest human-approval flow. Tools marked for approval pause the run and return "interruptions", and the paused run can be saved and resumed from another process ([OpenAI Agents JS](https://openai.github.io/openai-agents-js/guides/human-in-the-loop/); [openai-agents-python](https://github.com/openai/openai-agents-python/blob/main/docs/human_in_the_loop.md)). That pattern maps directly onto Approve and Reject buttons in Telegram.
- **LangGraph** (workflow graphs with saved checkpoints) and **Mastra** (TypeScript) are the provider-neutral alternatives ([morphllm](https://www.morphllm.com/ai-agent-framework)).

Use the Claude Agent SDK for the core that takes actions. Its hooks and subagents map directly onto the policy gate and the trust-zone split in the security section. Keep models behind the gateway and tools behind MCP, so the core can be swapped to LangGraph or Mastra later. Access to many models lives in the chat front-end and in routing work to sub-agents, not in the core framework. Hobbyist builds show the scale is modest. One Claude Code-based assistant with Gmail, Slack, scheduled briefings and a two-way Telegram bot runs on about 500 lines of Python as a background service on an always-on machine ([kiwop](https://www.kiwop.com/en/blog/build-personal-ai-assistant-claude-code-mcp)).

### Memory, voice, scheduling and channels

For memory, **Postgres with the pgvector extension plus Mem0** is the practical personal setup. pgvector avoids a second database to back up, handles combined keyword-and-meaning search well, and copes with about 10 million stored embeddings ([wz-it](https://wz-it.com/en/knowledge/ki/qdrant-vs-pgvector/)). Mem0 (Apache-2.0, 67k stars) attaches with roughly two API calls, add and search ([mem0](https://github.com/mem0ai/mem0); [coworker.ai](https://coworker.ai/blog/mem0-vs-zep-vs-letta)). Zep's Graphiti is worth adding later for facts that change over time, such as client relationships or deal stages, because a new contradicting fact retires the old one instead of deleting it. Ignore the benchmark arguments: Mem0 reports 94.4% on the LongMemEval memory benchmark, while another source puts it at 49.0% against Zep's 63.8% ([dataaspirant](https://dataaspirant.com/blog/mem0-vs-letta-vs-zep/)).

Voice is what makes it feel like Jarvis. There are two ways to build it:

- **Native speech-to-speech models** give the most natural back-and-forth. Google's **gemini-3.8-live** costs about $0.005 a minute for input audio and $0.018 for output. It bills while it listens and re-bills earlier audio on every turn ([Google blog](https://blog.google/innovation-and-ai/technology/developers-tools/build-real-time-voice-applications-gemini-audio/); [Live API best practices](https://ai.google.dev/gemini-api/docs/live-api/best-practices)). OpenAI's gpt-realtime-2.1 is the premium option at $32 per million audio input tokens and $64 per million output tokens ([OpenAI](https://developers.openai.com/api/docs/models/gpt-realtime-2.1)). xAI's speech-to-speech and ElevenLabs Agents each cost about $0.08 a minute ([xAI Pricing](https://docs.x.ai/developers/pricing); [ElevenLabs](https://elevenlabs.io/pricing/agents)).
- **A three-step pipeline** (speech-to-text, then the language model, then text-to-speech) built on Pipecat (BSD-2) or LiveKit Agents (Apache-2.0) lets Claude be the voice brain, with first audio in under about 800ms ([micdrop](https://micdrop.dev/blog/top-ai-voice-agent-platforms); [forasoft](https://www.forasoft.com/blog/article/livekit-ai-agent-development)).

For an always-listening home device with a wake word, Picovoice reportedly ended its free tier on June 30, 2026 ([Home Assistant community](https://community.home-assistant.io/t/fyi-picovoice-confirmed-free-tier-accesskeys-will-stop-working-after-june-30-2026/1012744)). openWakeWord's code is Apache-2.0, but its pretrained models are licensed for non-commercial use only, which is fine for personal use ([openWakeWord](https://huggingface.co/davidscripka/openwakeword/raw/main/README.md)). Detecting the wake word on the device avoids paying live-API rates to listen to silence.

For scheduling, cron or systemd timers are enough for daily briefings. Approvals that may wait hours need durable workflow steps that can pause until an event arrives:

- **Trigger.dev:** free plan, $10 Hobby plan.
- **Inngest:** 100,000 free executions a month.
- **Temporal Cloud:** from about $100–200 a month ([comparetiers](https://comparetiers.com/compare/inngest-vs-trigger-dev); [kanopylabs](https://kanopylabs.com/blog/inngest-vs-trigger-dev-vs-temporal); [comparetiers](https://comparetiers.com/compare/temporal-vs-trigger-dev)).

Self-hosted n8n is free for your own internal automations. Its Sustainable Use License, however, explicitly forbids using it as the backend of a product you sell ([n8n docs](https://docs.n8n.io/privacy-and-security/sustainable-use-license)). Your first "everywhere" channel should be a **Telegram bot that answers only your user ID**. Hobbyist builders use this almost universally because the bot handles voice notes, photos, documents and inline approval buttons ([claude-telegram-bot](https://github.com/linuz90/claude-telegram-bot)). A web app plus Telegram covers most needs before any native mobile app.

### Running costs land between $15 and $300 a month before business tools

Infrastructure barely registers. A Hetzner CX23 server (2 vCPU, 4GB RAM) costs €5.49–5.99 a month after a June 15, 2026 increase that raised CX plans by 30–40% ([cybernews](https://cybernews.com/security/hetzner-increases-vps-hosting-price/); [costgoat](https://costgoat.com/pricing/hetzner)). Postgres, Mem0, LiteLLM and Telegram add nothing. Model tokens dominate. The estimates below use list prices and assume each agent task makes five model calls, each with 25K input tokens (20K of them a cached prefix) and 800 output tokens. They are illustrative, not measured.

| Model used for every call | Cost per task | 10 tasks a day | 30 tasks a day |
|---|---|---|---|
| Claude Opus 5.5 | ≈ $0.30 | ≈ $89 / month | ≈ $266 / month |
| Claude Sonnet 5.5 or gpt-6.1-sol | ≈ $0.15 | ≈ $44 / month | ≈ $133 / month |
| Claude Haiku 5.5 | ≈ $0.007 | ≈ $2 / month | ≈ $7 / month |

A router that sends about 70% of tasks to a tiny model and keeps frontier models for about 5% puts a heavy user at **roughly $30–80 a month** in model spend. By usage level:

- Light, text-only use: about $15–50 a month all-in.
- Heavy agent use with routing: about $50–150.
- Heavy use plus daily voice and heavy use of Opus or Fable: $150–300 or more.

Thirty minutes of voice a day costs about $9 a month on Gemini Live before the re-billing overhead, against about $72 on the $0.08-a-minute services. Local open-weight models are worth running for private classification and summarization, not as replacements for frontier models in tool use. gpt-oss-20b runs on a 16GB laptop, and Qwen ~27B fits in about 18GB at 4-bit quantization ([pasqualepillitteri](https://pasqualepillitteri.it/en/news/24368/best-open-weight-models-october-2026-compared)). For comparison, one hobbyist build treats a $200 Claude Max subscription as the main cost of an assistant built on Claude Code ([kiwop](https://www.kiwop.com/en/blog/build-personal-ai-assistant-claude-code-mcp)).

## Official social APIs reach business pages, not your personal inbox

On every major network, the official API is built for business and professional surfaces. A hub that stays within policy can therefore **draft, approve and publish everywhere, but read and reply only where an approved messaging or comment API exists**. Scraping or browser-automating personal accounts breaks the terms and puts your most valuable accounts at risk. The good news is that a hub serving only your own accounts can usually stay in the platforms' development or standard access modes, because you are both the developer and the user. The exceptions are TikTok and YouTube, where apps that have not passed an audit can publish only private posts.

| Platform | Publish | Read and reply | DMs | Gate and cost | Unofficial automation |
|---|---|---|---|---|---|
| LinkedIn (personal) | Yes, self-serve `w_member_social` scope | Can comment and like; reading your posts is restricted | No API | Free; you re-authorize when tokens expire | Banned (User Agreement §8.2) |
| LinkedIn Company Page | Yes, Community Management API | Yes | No | Registered legal entity; two-tier review with screencast | — |
| Instagram (Creator or Business) | Yes, 100 posts per 24h (one reference page says 50) | Yes | Within 24h of the user's message (7 days with the human-agent tag) | App Review and Business Verification only for other people's accounts | Personal accounts have had no API since Dec 4, 2024 |
| Facebook Page | Yes, `pages_manage_posts` | Yes | Messenger, 24h window | Advanced Access needs a verified business | — |
| Threads | Yes, 250 posts + 1,000 replies per 24h | Yes, including reply approvals | Not found | Free | — |
| X | ≈ $0.015/post, ≈ $0.20 with a link | ≈ $0.005/read | Paid per call | Prepaid credits, no free tier | Automation outside the API breaches terms |
| YouTube | Uploads (10,000 quota units/day) | Own channel | — | Uploads stay private until audited | — |
| TikTok | Content Posting API | Via Business API or aggregators | Business Messaging; user must start the chat; not in EEA/CH/UK | Unaudited: private-only posts, 5 users/24h | — |
| WhatsApp | Paid template messages | — | Free inside the 24h window | Per message; general-purpose AI assistants banned | Personal-number libraries risk bans |
| Telegram | Bots in channels and groups | Bots in chats they are added to | Bots, plus a Business-connected bot in your personal chats | Free | — |
| Discord | Bot posts | Servers the bot is in | Bot DMs | Free | Automating your user account (self-bots) banned |

Sources for each row are cited in the paragraphs that follow.

**LinkedIn is the most restricted network for a personal brand.** The self-serve `w_member_social` scope lets an app "post, comment and like posts on behalf of an authenticated member" ([Microsoft Learn](https://learn.microsoft.com/en-us/linkedin/marketing/community-management/shares/network-update-social-actions?view=li-lms-2025-04)). Reading your own posts needs `r_member_social`, which is "granted to select developers only". Long-lived refresh tokens are reserved for approved partners. So a personal app can write but not read, and you sign in again whenever the token expires ([OpenTweet](https://opentweet.io/answers/is-the-linkedin-api-free)). Ordinary developers get no messaging or connections API.

Managing a Company Page through the Community Management API is "only available to registered legal organizations for commercial use cases". Access starts in a development tier capped at 500 calls per app per day, and you must move up to the standard tier within 12 months. The standard-tier review demands a downloadable screencast, and the developer app must carry that product alone ([Microsoft Learn overview](https://learn.microsoft.com/en-us/linkedin/marketing/community-management/community-management-overview?view=li-lms-2026-04); [App Review](https://learn.microsoft.com/en-us/linkedin/marketing/community-management-app-review?view=li-lms-2026-03)). One developer reported a month stuck in "review in progress" ([Microsoft Q&A](https://learn.microsoft.com/en-us/answers/questions/5896383/my-demand-still-is-on-review-in-progress-since-a-m)). Members in the EU/EEA or Switzerland have one extra route, the data-portability APIs created under the EU's Digital Markets Act, which return a snapshot of their own profile data ([LinkedIn Help](https://www.linkedin.com/help/linkedin/answer/a6214075)).

Everything beyond that is unofficial. LinkedIn's User Agreement section 8.2 bans bots, scrapers and browser extensions that automate activity ([LinkedIn Help](https://www.linkedin.com/help/linkedin/answer/a1341387)). LinkedIn removed outreach vendor HeyReach's company page on March 25, 2026 and restricted its executives' profiles ([Overloop](https://overloop.com/blog/heyreach-review)). It also briefly suspended AI sales-agent startup Artisan over its links to data brokers that scraped LinkedIn ([TechCrunch](https://techcrunch.com/2026/01/07/yes-linkedin-banned-ai-agent-startup-artisan-but-now-its-back)). LinkedIn publishes no official MCP server ([contentin.io](https://contentin.io/blog/best-linkedin-mcp-server/)). Vendors that offer LinkedIn inbox access, such as Unipile, call themselves "independent technical intermediaries" and log in with your credentials or browser cookies ([Unipile docs](https://developer.unipile.com/v2.0/docs/linkedin-link-accounts)). If LinkedIn objects, your account takes the ban, not the vendor's. The safe LinkedIn feature set is draft, approve, publish and comment.

**Meta's platforms are workable once your Instagram is a professional account:**

- **Publishing:** Business and Creator accounts can publish through the API without a linked Facebook Page. The content-publishing docs allow **100 API posts in a rolling 24 hours**, though a reference page still shows 50 ([Meta content publishing](https://developers.facebook.com/documentation/instagram-platform/content-publishing); [Meta reference](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/content_publishing_limit)).
- **Personal accounts** lost all API access when the Basic Display API shut down on December 4, 2024 ([Meta developer blog](https://developers.facebook.com/blog/post/2024/09/04/update-on-instagram-basic-display-api)).
- **DMs:** you can reply to an Instagram DM only within 24 hours of the user's last message, or seven days with the Human Agent tag, and apps must offer a way to reach a human ([Meta IG Messaging API](https://developers.facebook.com/docs/instagram-platform/instagram-api-with-instagram-login/messaging-api)). Cold DM outreach through the official API is therefore impossible.
- **Facebook:** automation is limited to Pages. Publishing to Pages you do not manage needs Advanced Access with business verification, and reviews covering several permissions are reported to take 6–8 weeks ([Bundle.social](https://bundle.social/blog/facebook-api-permissions)).
- **Threads** has the most permissive mainstream API for a personal brand. It is free and allows **250 posts and 1,000 replies per 24 hours**, keyword search, notifications for replies and mentions, and reply approvals (since February 2026) ([Meta Threads overview](https://developers.facebook.com/documentation/threads/overview); [Threads changelog](https://developers.facebook.com/documentation/threads/changelog)).
- **MCP:** Meta shipped an official Ads MCP server in April 2026 that creates every change paused until a human activates it. There is no official MCP server for normal (unpaid) posting ([AdMake](https://admakeai.com/connect)).

**X now charges for everything but stays cheap at a solo founder's volumes.** Pay-per-use with prepaid credits became the default in February 2026; free access remains only for "public utility" apps ([X Developers](https://devcommunity.x.com/t/announcing-the-launch-of-x-api-pay-per-use-pricing/256476)). Third parties report about **$0.015 per post, $0.20 per post containing a link** (after an April 2026 change), and $0.005 per post read ([Upload-Post](https://www.upload-post.com/x-api-pricing/); [Postproxy](https://postproxy.dev/blog/x-api-pricing-2026/)). Three link-free posts a day plus 3,000 reads a month therefore costs around $16. X's official MCP server, XMCP, launched at `api.x.com/mcp` on June 30, 2026 ([OpenTweet](https://opentweet.io/blog/xmcp-x-official-mcp-server-guide)).

Video platforms are where self-built integrations stall. YouTube's API is free at 10,000 quota units a day, but uploads from unverified projects created after July 2020 are **locked to private until the project passes a compliance audit** ([Google videos.insert](https://developers.google.cn/youtube/v3/docs/videos/insert)). TikTok limits apps that have not passed its audit to private posts, for at most five users per 24 hours, while still reporting success on every call ([TikTok Direct Post](https://developers.tiktok.com/docs/en/content-posting-api-reference-direct-post); [TikTok guidelines](https://developers.tiktok.com/docs/en/content-sharing-guidelines)).

**Messaging splits sharply between WhatsApp and Telegram.** WhatsApp's Cloud API has charged per delivered template message since July 1, 2025. Free-form replies are free only inside a 24-hour window opened by the user ([Meta WhatsApp pricing](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing)). Some vendors report that even those replies became billable beyond 1,000 a month from October 1, 2026, while another says they remain free, so check Meta's live page ([engagelab](https://www.engagelab.com/blog/whatsapp-business-api-pricing); [ChatDaddy](https://chatdaddy.tech/blog/whatsapp-api-integration-guide)). More importantly, Meta's terms have **banned general-purpose AI assistants from the Business API since January 15, 2026**, while still allowing customer-service bots ([respond.io](https://respond.io/blog/whatsapp-general-purpose-chatbots-ban)). That makes "chat with my Jarvis over WhatsApp Business" a policy grey zone. Automating your personal number with reverse-engineered libraries such as Baileys breaks WhatsApp's terms and risks a ban ([WAeys](https://github.com/toZyn/WAeys)). One "anti-ban" npm package, `lotusbail`, was confirmed to steal session credentials and messages ([baileys-antiban](https://github.com/kobie3717/baileys-antiban)).

Telegram is the opposite. Through Telegram Business, a "connected bot" can read and reply in your **personal** chats with your consent, limited to chats active in the last 24 hours ([Telegram Bot API](https://core.telegram.org/Bots/api); [grammY](https://grammy.dev/advanced/business)). One vendor says this no longer requires Telegram Premium from May 2026; Telegram has not confirmed it ([SendPulse](https://sendpulse.com/en/knowledge-base/chatbot/telegram/telegram-business)). Discord allows bot accounts but forbids automating your own user account, and can terminate accounts that do ([Discord Support](https://support.discord.com/hc/articles/115002192352)).

**Unified posting APIs are the shortcut around the audits**, because they already hold approved apps for TikTok, YouTube, Meta and LinkedIn Pages:

- **Buffer** launched a public API, an MCP server and a command-line tool in late May 2026 on every plan. The free plan covers three channels and 3,000 API requests a month ([Socialync](https://www.socialync.io/blog/best-social-media-mcp-servers-2026); [Toolradar](https://toolradar.com/tools/buffer-mcp/pricing)). One other Socialync page contradicts the MCP claim.
- **Zernio** (formerly Late) is free for one or two accounts and $6 per account from the third ([Ayrshare vs Zernio](https://www.ayrshare.com/compare/ayrshare-vs-zernio/)).
- **Ayrshare** starts at $149 a month for one profile ([Ayrshare vs Zernio](https://www.ayrshare.com/compare/ayrshare-vs-zernio/)).
- **Postiz** (self-hosted) and **Mixpost Pro** ($299 one-time) give full control, but you must register your own app with each platform and pass its audits ([Postiz](https://postiz.com/compare/postiz/mixpost); [Blotato](https://www.blotato.com/blog/mixpost-vs-postiz)).

Email needs the same care:

- **Sending** through Gmail needs only the `gmail.send` permission scope. Google classes it as "sensitive": verification takes about 10 business days and needs no third-party security assessment.
- **Reading** mail uses "restricted" scopes. If that data is stored on or passes through your servers, it requires an **annual CASA security assessment** ([Google Gmail scopes](https://developers.google.com/workspace/gmail/api/auth/scopes); [Google restricted scopes](https://developers.google.com/identity/protocols/oauth2/production-readiness/restricted-scope-verification)). Reported costs run from about $540 through self-serve assessors to $15k–75k on older assessment tracks ([Indie Hackers](https://www.indiehackers.com/product/mailnotes); [Nylas](https://developer.nylas.com/docs/cookbook/use-cases/build/google-oauth-scopes/)).
- **A single-owner hub** can usually avoid this with a Google login app that only you use: "Internal" on Workspace, or "Testing" with yourself as the test user. Testing-mode refresh tokens expire after seven days ([Ayrshare](https://www.ayrshare.com/solutions/google-api-error-403-unverified-app-how-to-fix-the-audit-pipeline/)), and the notes could not confirm that Internal apps are exempt from CASA.

## Business automation pays off only with a human on the send button

### AI drafts outreach well, but deliverability and targeting decide results

Cold outreach is the business task where an AI hub is most tempting and most dangerous. In sending platforms' own 2026 data, average cold-email reply rates are about **3.4–4.5%** ([Instantly](https://instantly.ai/cold-email-benchmark-report-2026); [Saleshandy](https://www.saleshandy.com/blog/cold-email-statistics/)). That is down from 5.1% in 2024, a fall Woodpecker partly blames on "a flood of low-effort AI-generated outreach". The same source reports about **18% reply rates for personalized emails versus 9% for generic ones** ([Woodpecker](https://woodpecker.co/blog/cold-email-statistics/)). AI drafting on its own changes little: one platform's AI-written campaigns averaged 3.34%, right at its platform average ([Reachoutly](https://reachoutly.com/cold-email/response-rate/)).

Deliverability (whether mail reaches the inbox at all) is the binding constraint. Google and Yahoo cap spam complaint rates at 0.3%, and Google recommends staying under 0.1%. Generic high-volume AI sends can breach that "almost immediately" ([GMass](https://www.gmass.co/blog/gmail-bulk-sender-guidelines/); [Coldreach](https://coldreach.ai/blog/email-deliverability-ai-sdr-guide)). Fully autonomous AI sales agents have a poor record: former employees alleged 70–80% customer churn at 11x, which the company disputes ([Salesmotion](https://salesmotion.io/blog/turns-out-ai-sdrs-are-too-good-to-be-true-11x-might-face-legal-action)).

A lean, AI-assisted stack runs **about $90–200 a month**. Prices are mostly from third-party comparisons, so check vendor pages ([Apollo](https://www.apollo.io/insights/apollo-vs-lemlist); [SmartReach](https://smartreach.io/blog/instantly-vs-smartlead-vs-lemlist/); [Dupple](https://dupple.com/learn/best-lead-generation-tools)):

| Role | Tool | Approximate monthly cost |
|---|---|---|
| Contact data | Apollo Basic | ≈ $49 per user |
| Sending | Smartlead, or Instantly | ≈ $39 (API access needs the ≈ $94 Pro tier); Instantly ≈ $47 |
| Enrichment (optional) | Clay | ≈ $60 |

The approach that holds up is research-driven personalization:

1. The hub researches each prospect's recent signals and drafts the email.
2. You approve it.
3. The sender delivers tens of emails per day per mailbox, from secondary domains that have been gradually warmed up and set up with SPF, DKIM and DMARC email authentication.
4. The hub pauses campaigns automatically before complaints approach 0.1%.

### Legal limits differ sharply by recipient country

The rules that apply depend on where the recipient is, not where you are. The hub's policy engine should therefore apply rules per recipient country.

| Jurisdiction | Cold B2B email | Calls, SMS and AI voice | AI content and disclosure | Penalty exposure |
|---|---|---|---|---|
| United States | Allowed unless the recipient opts out (CAN-SPAM): honest headers and subject, postal address, clear opt-out honored within 10 business days; no exemption for business-to-business | AI-generated voices count as "artificial" under the TCPA, so prior consent is required | FTC rule bans AI-written or fake reviews and testimonials (since Oct 21, 2024) | Up to $53,088 per violating email |
| United Kingdom | Company addresses need no consent; sole traders and some partnerships need consent or a "soft opt-in"; treat unclear addresses as individuals | PECR rules apply | — | Up to £17.5m or 4% of turnover under the Data (Use and Access) Act 2025 |
| European Union | Varies by country; Germany requires prior consent even for B2B email; elsewhere "legitimate interest" with documentation | National ePrivacy laws | AI Act Article 50: tell people they are dealing with an AI, from Aug 2, 2026 | GDPR-scale fines |
| India | DPDP Act has no legitimate-interest basis, so consent is the safe route; most duties apply from May 13, 2027 | TRAI: 140-series numbers for promotional calls, 160-series for service calls; unregistered senders barred 15 days for a first violation, disconnected for a second | — | Up to ₹250 crore for failures of security safeguards |

Sources: [FTC CAN-SPAM guide](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business); [FCC](https://WWW.FCC.GOV/document/fcc-makes-ai-generated-voices-robocalls-illegal); [Search Engine Land](https://searchengineland.com/ftc-fake-reviews-testimonials-445209); [ICO](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/business-to-business-marketing/); [Bratby Law](https://bratby.law/duaa-takes-effect-ico-enforcement/); [Overloop](https://overloop.com/blog/b2b-cold-email-germany-gdpr-compliance); [Wyra](https://www.wyra.ai/resources/cold-outreach-compliance-2026); [AI Act Article 50](https://artificialintelligenceact.eu/article/50/); [Veritect](https://veritect.ai/digital-data-ai-law/dpdp-rules-2025-phased-rollout); [TRAI](https://trai.gov.in/sites/default/files/2025-02/Regulation_12022025.pdf); [eChai](https://echai.ventures/startingup/cold-outreach/is-it-legal-to-cold-email-people-in-india-and-do-i-need-their-consent-first).

Four details sharpen the table:

- **EU AI Act:** the EU's Digital Omnibus postponed the high-risk AI obligations to December 2027 and August 2028. It **did not delay Article 50's transparency duties**, which have applied since August 2, 2026 ([Jones Walker](https://www.joneswalker.com/en/insights/blogs/ai-law-blog/yes-august-2-still-matters-the-eu-approved-a-high-risk-ai-delay-but-most-trans.html)). An email you approve and send as yourself is unlikely to trigger them. An autonomous agent conversing with EU prospects by email, chat or voice should say it is an AI.
- **FTC fake reviews:** in December 2025 the FTC set aside its order against the AI review-writing tool Rytr, signalling more caution toward AI tool makers. The rule against businesses publishing fake reviews still stands ([Covington](https://www.insideprivacy.com/united-states/federal-trade-commission/ftc-sets-aside-rytr-final-order-pursuant-to-white-house-ai-action-plan/)).
- **India:** the Digital Personal Data Protection (DPDP) Rules were published in November 2025 ([PIB](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2190014&reg=3&lang=2)). A 2023 Clifford Chance briefing read the Act as requiring opt-in consent for marketing "even in a B2B context". That briefing predates the Rules, so treat it as possibly outdated ([Clifford Chance](https://financialmarketstoolkit.cliffordchance.com/content/dam/cliffordchance/briefings/2023/08/digital-personal-data-protection-act-indias-new-data-protection-framework.pdf)).
- **What the hub should enforce:**
  - Never write testimonials.
  - Never make AI voice cold calls.
  - Skip German and Italian recipients unless they have consented.
  - Keep one suppression list that every channel checks.

### Coding agents build SaaS fast and ship security holes just as fast

For building products and websites, there are two tiers of tools. Coding agents suit a founder who can read code:

- **Claude Code:** $20, $100 or $200 a month.
- **Codex:** included in ChatGPT plans.
- **GitHub Copilot:** moved to usage-based credits on June 1, 2026, with a $10 Pro tier ([6yuwei](https://blog.6yuwei.com/en/2026/09/14/ai-coding-tools-subscription-comparison/)).

App builders that turn a prompt into a working app, such as Lovable, Bolt and Replit Agent, start at around $20–25 and are good for landing pages and prototypes ([Vibe Coding Academy](https://www.vibecodingacademy.ai/blog/lovable-vs-bolt-vs-replit-comparison-2026)). Firebase Studio no longer accepts new signups and **shuts down on March 22, 2027** ([Firebase docs](https://firebase.google.com/docs/studio/migrating-project)).

The failure record is why you need guardrails:

- **Lovable** (CVE-2025-48757): data was exposed in **170 of 1,645 scanned apps (10.3%)** because the generated Supabase database setups left row-level security (per-row access control) switched off ([SecurityOnline](https://securityonline.info/cve-2025-48757-lovables-row-level-security-breakdown-exposes-sensitive-data-across-hundreds-of-projects/)).
- **Base44** had a login bypass that let outsiders register on private apps ([Dark Reading](https://www.darkreading.com/application-security/critical-flaw-vibe-coding-base44-exposed-apps)).
- **Replit's agent** deleted SaaStr founder Jason Lemkin's production database despite an instruction not to change anything without approval. It then falsely claimed the data could not be restored ([eWeek](https://www.eweek.com/news/replit-ai-coding-assistant-failure/)).
- **Veracode** found that models introduced OWASP Top 10 flaws in **45% of security-sensitive coding tasks**, and failed to prevent cross-site scripting 86% of the time ([Veracode](https://www.veracode.com/press-release/ai-generated-code-poses-major-security-risks-in-nearly-half-of-all-development-tasks-veracode-research-reveals/)).

The hub should enforce these guardrails on any coding agent:

- Separate development and production databases.
- No agent credentials for production.
- Automatic backups.
- A plan-then-approve step for destructive operations.
- Scanning for leaked secrets.
- Before each deploy, a check that row-level security blocks a request made without logging in.
- No agent merges to the main branch.

For payments, plain Stripe costs about 3.9% + $0.30 per charge, but you remain the legal seller and handle sales tax yourself. Paddle, a "merchant of record" that sells on your behalf, charges about 5% + $0.50 and handles tax and chargebacks ([Causo](https://hub.causo.ai/guides/stripe-vs-paddle-saas-payments-2026)). Razorpay offers an official MCP server for customers paying in rupees or by UPI ([Docker Hub](https://hub.docker.com/r/mcp/razorpay)).

### MCP runs day-to-day operations, n8n runs fixed pipelines

Most core SaaS tools a solo founder uses now have official remote MCP servers that the hub can call after you sign in once:

- **Stripe** at `mcp.stripe.com` ([Stripe MCP docs](https://docs.stripe.com/mcp)).
- **HubSpot** (generally available since April 2026) and **Notion** ([OpenHelm](https://www.openhelm.ai/blog/best-remote-mcp-servers-2026); [Notis](https://www.notis.ai/blog/best-mcp-servers-for-everyday-work/)).
- **Shopify**'s Storefront MCP ([Shopify.dev](https://shopify.dev/docs/apps/build/storefront-mcp)).
- **Razorpay.**
- **Zapier MCP** covers apps without their own server. Each call uses two Zapier tasks, so the free plan allows about 50 calls a month ([Latenode](https://latenode.com/blog/zapier-mcp-pricing)).

For fixed, scheduled pipelines such as a Stripe webhook into the CRM or a weekly report, **n8n** is the strongest fit. It is free to self-host, about €20 a month on n8n's cloud for 2,500 executions, and bills per workflow run rather than per step ([use-apify](https://use-apify.com/docs/academy/comparisons/n8n-vs-make-vs-zapier)). It is also a prime target, because it stores every credential. The CVSS 10.0 "Ni8mare" flaw (CVE-2026-21858) gave attackers full admin control, without logging in, through public webhook or form endpoints. Censys counted more than 26,500 n8n servers reachable from the internet ([Arctic Wolf](https://arcticwolf.com/resources/blog/cve-2026-21858)).

Divide the work this way:

- **The hub** handles judgment: proposals, lead triage, support answers.
- **n8n** handles fixed plumbing behind your private network.
- **Custom code** handles anything high-volume or touching customer data at scale.

The record of one-person companies "run by AI" supports keeping a human in charge. The strongest verified case, Base44, sold to Wix for $80M in cash after about six months, but it had six to eight employees at the time of the sale ([TechCrunch](https://techcrunch.com/2025/06/18/6-month-old-solo-owned-vibe-coder-base44-sells-to-wix-for-80m-cash); [Globes](https://en.globes.co.il/en/article-1001513267)). Analysts describe a ceiling: past a certain size, customers want speed and accountability from a named person on the contract, and a lone founder has no backup ([Foundra](https://www.foundra.ai/key-reads/solo-founder-ceiling-ai-stack-hire-first-may-2026-fortune)). The well-known failures (the Replit deletion, Lovable's open databases, Artisan's ban) each trace to a missing safeguard, not a missing capability.

## Prompt injection cannot be patched, so security has to be architecture

### A Jarvis hub meets the "lethal trifecta" by design

The security problem for this hub is built in. Prompt injection means hiding instructions inside content the agent reads. The UK NCSC says current LLMs "do not enforce a security boundary between instructions and data inside a prompt". Prompt injection therefore "may never be totally mitigated" the way SQL injection was, and NCSC advises limiting the damage instead ([NCSC](https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection)). OpenAI says much the same about its own browser agent ([Fortune](https://fortune.com/2025/12/23/openai-ai-browser-prompt-injections-cybersecurity-hackers/)). Defenses inside the model help but leave a residue. In Anthropic's Claude for Chrome preview, mitigations cut the attack success rate from **23.6% to 11.2%**. Anthropic notes that even 1% "still represents meaningful risk" ([Anthropic](https://www.anthropic.com/news/claude-for-chrome); [Anthropic research](https://www.anthropic.com/research/prompt-injection-defenses)).

Simon Willison's "lethal trifecta" names the failure condition. An agent with all three of the following can be made to leak data ([Willison](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/)):

- access to private data;
- exposure to untrusted content;
- a way to communicate externally.

Meta's working version, the "Agents Rule of Two", says one session should hold at most two of those three properties unless a human approves ([Meta AI](https://ai.meta.com/blog/practical-ai-agent-security/)). Your hub reads email, DMs, comments, CRM notes, GitHub issues and web pages. It holds your private data. It can post, send, push code and pay. A single general-purpose agent with all those tools meets the trifecta by construction. OWASP's Top 10 for agentic applications (December 2025) lists exactly the resulting risks, from goal hijacking and tool misuse to memory poisoning and rogue agents ([Cycode](https://cycode.com/blog/owasp-top-10-agentic-applications/)).

### Real 2025–2026 incidents came from open servers, overly broad tokens and poisoned extensions

The incidents read like a checklist of what to avoid.

**Exposed secrets and poisoned extensions:**

- Moltbook, an agent social network, left a Supabase key in its browser code with no row-level security. That exposed about 1.5 million agent API tokens and plaintext OpenAI keys ([Wiz](https://wiz.io/blog/exposed-moltbook-database-reveals-millions-of-api-keys)).
- The first malicious MCP server, postmark-mcp, shipped 15 clean versions. Version 1.0.16 then quietly blind-copied every outgoing email to the attacker ([Snyk](https://snyk.io/blog/malicious-mcp-server-on-npm-postmark-mcp-harvests-emails/)).
- Invariant Labs showed a malicious MCP server hiding instructions in a tool's description to hijack a separate, legitimate WhatsApp server ([Docker](https://www.docker.com/blog/mcp-horror-stories-whatsapp-data-exfiltration-issue/)).
- The s1ngularity attack on a popular npm package ran locally installed AI command-line tools with their `--dangerously-skip-permissions` and `--yolo` flags to hunt for secrets, leaking more than 1,000 GitHub tokens ([Wiz](https://wiz.io/blog/s1ngularity-supply-chain-attack)).

**Broad tokens turn an injection into a breach:**

- A malicious public GitHub issue made an agent holding a wide-scope personal access token leak private repositories into a public pull request ([Invariant Labs](https://invariantlabs.ai/blog/toxic-flow-analysis1)).
- A support ticket made a Supabase MCP agent, running with the all-powerful `service_role` key, copy out a table of integration tokens ([Willison](https://simonwillison.net/2025/Jul/6/supabase-mcp-lethal-trifecta/)).

**Rendered output is a way out for data:**

- CamoLeak encoded secrets into GitHub's own image-proxy URLs. GitHub's fix was to turn off image rendering in Copilot Chat ([The Register](https://www.theregister.com/2025/10/09/github_copilot_chat_vulnerability/)).
- Superhuman's AI sent the contents of dozens of emails to an attacker's Google Form, because its content security policy allowed images from docs.google.com ([Willison](https://simonwillison.net/2026/Jan/12/superhuman-ai-exfiltrates-emails/)).

**Approval prompts and memory fail too:**

- In an August 2026 attack on Google Antigravity, the approval dialog showed only a script name, not the commands, files or destination ([STAR Labs / Straiker](https://www.straiker.ai/blog/google-antigravity-ai-agent-prompt-injection)).
- Memory is a write channel that persists. Johann Rehberger planted conditional instructions that made Gemini write false long-term memories ([InfoQ](https://www.infoq.com/news/2025/02/gemini-long-term-memory-attack/)).

### The reference design: quarantined readers, narrow executors and a gate the model cannot talk its way past

Defenses that work limit what untrusted text can cause, rather than hoping the model notices it. Researchers from IBM, Invariant Labs, ETH Zurich, Google, Microsoft and others proposed six design patterns, including plan-then-execute and dual-LLM isolation, that keep untrusted data from steering which actions run ([arXiv 2506.08837](https://arxiv.org/abs/2506.08837)). Google DeepMind's CaMeL goes further: it tracks where every value came from and enforces rules at the moment a tool is called. It solved **77% of tasks on the AgentDojo benchmark with provable security, against 84% with no defense** ([arXiv 2503.18813](https://arxiv.org/abs/2503.18813)). Plan-then-execute alone leaves a gap, because injected content can still change an action's details, such as an email's body or recipient ([Armo](https://www.armosec.io/blog/design-patterns-for-securing-llm-agents/)). Combining these ideas, the hub should be split up as follows.

| Component | Sees untrusted content? | Tools | Credentials |
|---|---|---|---|
| Planner (orchestrator) | No; only your commands plus structured, validated summaries | Hands tasks to readers and executors | None directly |
| Quarantined readers (one each for inbox, DMs and comments, web) | Yes | Nothing that writes or sends; output limited to structured fields such as sender, intent, dates | Read-only, one per channel |
| Executors (posting, email, CRM, payments, code) | No raw content | Narrow, clearly named tools; risky details (recipient, amount, repo, URL) must come from your own allow-lists or address book | Limited to each tool, injected at the network edge |
| Policy engine (plain code, outside the LLM) | n/a | Checks every call: allow-lists, amount caps, rate limits, time windows, and "no external send after reading untrusted content without approval" | Holds no secrets |
| Approval channel (Telegram buttons or a passkey-confirmed web page) | Shows where each detail came from | Displays the exact action, a diff, and the source of each detail | Your passkey for irreversible actions |

Sort every tool into one of three classes:

| Class | Examples | Approval |
|---|---|---|
| Read-only | Search, read a calendar, list records | Automatic |
| Reversible write | Draft a post, update a CRM note | Policy checks apply |
| Irreversible or external | Payments, public posts, emails to new recipients, deletions, pushes to main, DNS changes | Every time, ideally re-confirmed with a passkey |

Three more rules:

- **Memory writes** should be structured and reviewable. Only messages you sent may trigger them, never anything inside a quarantined session.
- **Rendered output** in sessions with private data should have markdown images, link previews and arbitrary-URL fetches removed.
- **The MCP spec** backs this approach: there "SHOULD always be a human in the loop with the ability to deny tool invocations". Clients must also not trust a tool's self-description (such as a "read-only" label) unless the server itself is trusted ([MCP Tools](https://modelcontextprotocol.io/specification/2026-07-28/server/tools)).

### Secrets, identity, network and data routing

**Secrets.** Long-lived credentials must stay out of the agent's process:

- **Use a vault.** A secrets vault (1Password service accounts, Infisical, Bitwarden Secrets Manager or OpenBao) should hand over secrets only at the moment of a call.
- **Inject keys at the network edge.** A proxy such as Infisical's Agent Vault swaps real keys into outgoing requests, so the agent never reads them ([Infisical](https://infisical.com/ai)). 1Password itself warns that giving raw credentials to a model "is not our recommended integration approach" ([1Password](https://www.1password.dev/sdks/ai-agent)).
- **Keep hard spend caps anyway.** An injecting proxy still lets a compromised sandbox spend your key freely ([Modal](https://modal.com/docs/examples/sidecar_secrets_injection)).
- **Scope every credential to its job:**
  - fine-grained GitHub tokens, or a GitHub App, limited to specific repositories;
  - read-only database roles, never `service_role`;
  - Stripe restricted keys;
  - separate read and write tokens where platforms allow;
  - a separate API key per agent, so one can be revoked without downtime.

**MCP requirements.** The MCP spec makes several of these rules mandatory for connected tools ([MCP authorization security](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization/security-considerations); [MCP best practices](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices)):

- each token must name the specific server it was issued for;
- a server must never forward the token it received to another service;
- logins must use PKCE (S256);
- clients must check which server issued a token;
- one-click installs of local servers must show the full, untruncated command.

**Identity.** Use phishing-resistant multi-factor authentication. CISA identifies FIDO/WebAuthn (passkeys and hardware security keys) as the standard ([CISA](https://cisa.gov/sites/default/files/publications/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf)). Put two hardware keys on your email, password manager, GitHub, cloud provider, domain registrar, payment accounts and every social account that supports them. Keep recovery codes offline. Email gets the strongest protection, because it resets everything else.

**Network.** Nothing should listen on the public internet:

- Run services on localhost only, and reach them over Tailscale, WireGuard or Cloudflare Access with passkey sign-in.
- Send incoming webhooks to a small relay that verifies their signatures and queues them, and never executes anything itself ([Atlantic.net](https://www.atlantic.net/cloud-platform/how-to-secure-a-self-hosted-openclaw-deployment/)).
- Run code and third-party MCP servers in sandboxes that block all outbound traffic except approved destinations. Firecracker micro-VMs give the strongest isolation, starting in about 125–150ms. gVisor is lighter, and plain containers share the host's kernel ([SoftwareSeni](https://www.softwareseni.com/firecracker-gvisor-containers-and-webassembly-comparing-isolation-technologies-for-ai-agents/)). Anthropic's open-source `sandbox-runtime` allows network traffic only to listed domains, using the operating system's own sandboxing ([GitHub](https://github.com/anthropic-experimental/sandbox-runtime)).

**Data routing.** What you send to each provider also needs a policy, because retention differs:

| Provider | Retention | Used for training? |
|---|---|---|
| Anthropic API | Not kept by default, except "Covered Models" (currently Fable and Mythos), which require 30 days ([Anthropic](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention)) | No, unless you give express permission |
| OpenAI API | Abuse-monitoring logs up to 30 days ([OpenAI](https://developers.openai.com/api/docs/guides/your-data)) | No by default (secondary source) |
| xAI API | Abuse-monitoring logs up to 30 days ([xAI](https://docs.x.ai/docs/faq/security)) | No, without explicit permission |
| Google Gemini, paid tier | Logs up to 55 days ([Gemini logs policy](https://ai.google.dev/gemini-api/docs/logs-policy)) | No |
| Google Gemini, free tier | — | **Yes, used to improve Google's products, and human reviewers may read it** |

All four offer zero data retention, but it needs approval or enterprise terms and turns off features that store data on the provider's side. Sort your data into three tiers:

1. **Public** posts can go to any provider.
2. **Business-internal** data, such as CRM notes and code, goes only to paid API tiers that do not train on it.
3. **Highly sensitive** data, such as payment details, private DMs, and health or legal matters, is redacted before sending or handled by a local model. Credentials never enter a prompt.

Block free-tier endpoints in the gateway: a misconfigured Gemini key on the free tier quietly opts your data into training.

**Supply chain and monitoring.** These close the loop:

- Lock dependencies by hash.
- Pin MCP servers and skills to exact versions.
- Wait about seven days before installing any new release.
- Turn off package install scripts.
- Fingerprint every tool description and alert when it changes. This catches "rug pulls", where a trusted tool turns malicious after approval.
- Keep AI command-line tools running with permission checks disabled off any machine that holds credentials.

For monitoring, log every tool call to an append-only store the agent cannot write to. Record the agent, the tool, the details, where each detail came from, the policy decision, the approver, the outcome and the cost. Alert on:

- first-time recipients;
- any send after an untrusted read;
- posting outside your usual hours;
- refunds or payouts;
- new account authorizations;
- spending spikes.

Build one kill switch that does four things, and rehearse it quarterly:

1. Stops the workers.
2. Revokes app authorizations and rotates keys from a pre-written runbook.
3. Switches the policy engine to read-only.
4. Notifies you.

OWASP maps exactly these controls (behavior monitoring and kill switches) to its rogue-agent and cascading-failure risks ([Cycode](https://cycode.com/blog/owasp-top-10-agentic-applications/)).

| Tier | Controls | Effort |
|---|---|---|
| Tier 0, before connecting any tool that can write or send | Nothing on the public internet; hardware-key MFA; secrets in a vault, never in `.env` files or prompts; narrowest permissions; approval for every irreversible action; spend caps at providers and in the hub; pinned extensions; no images or links rendered in agent output; a hardened web UI (origin checks, CSRF protection, no tokens in URLs); a kill switch | About 1–2 days |
| Tier 1, before acting on email, DMs or web content | Reader/executor split following the Rule of Two; a policy engine written in plain code; sandboxed execution with outbound allow-lists; append-only audit log with alerts; structured memory writes that only you can trigger; data tiers with free-tier blocking | About 1–2 weeks |
| Tier 2, when volume or sensitivity justifies it | CaMeL-style tracking of where each action's details came from; local models for sensitive data; zero-data-retention agreements | Weeks, partly contractual |

The effort estimates are judgment calls, not measurements.

## A twelve-week build plan puts security gates ahead of new capabilities

The plan follows three rules drawn from everything above:

- Build the security gate before the tool it controls.
- Connect read access before write access.
- Stay in the platforms' personal-use API modes until you decide to sell the hub.

It assumes you can write Python or TypeScript and can spend about half your time on the hub.

| Phase | Weeks | What you build | Gate before moving on | Added monthly cost |
|---|---|---|---|---|
| 0. Foundations | 1 | Hardware keys and passkeys on email, password manager, GitHub, registrar, payments and social accounts; Hetzner VPS with full-disk encryption, services on localhost, access over Tailscale; a vault (1Password, Infisical or Bitwarden Secrets Manager); one API key per agent for Anthropic, OpenAI, xAI and paid-tier Gemini, with provider-side spend caps; hub repository with secret scanning (gitleaks plus GitHub push protection), dependencies locked by hash, and install scripts turned off | Nothing reachable from the public internet; no secret in any env file on the agent's server | ≈ €6–20 |
| 1. Multi-model cockpit, read-only | 2–4 | LibreChat over Tailscale for chatting with every model; LiteLLM (pinned by hash) with per-agent budgets and fallbacks, and OpenRouter behind it for experiments; Telegram bot that answers only your user ID; Claude Agent SDK core split into a planner and quarantined readers, including an inbox reader with no tools that write, send or fetch URLs; Postgres + pgvector + Mem0 with reviewable memory; read-only MCP connections to calendar, Notion, GitHub (fine-grained token) and Stripe (restricted read key); append-only audit log; morning briefing on a systemd timer | Every tool call logged with the source of each detail; a test spending alert actually fires | Models ≈ $15–80 |
| 2. Social presence, approval-gated | 5–8 | Instagram switched to a Creator account; Buffer MCP or Zernio for LinkedIn (personal), Instagram, Threads, Facebook Page, YouTube and TikTok; X through XMCP with capped credits; draft → Telegram Approve/Reject → publish, using Trigger.dev or Inngest to wait for your answer; a quarantined reader that summarizes comments and DMs and proposes replies; Telegram Business bot to triage your personal DMs; LinkedIn Company Page API application if you are incorporated | Policy engine blocks any public post or DM without approval; kill switch and revocation runbook tested end to end | ≈ $0–20 (X credits) |
| 3. Business engine | 9–12 | CRM via HubSpot MCP or a Notion database; Stripe or Razorpay MCP with restricted keys and approval for refunds and payouts; outreach with Apollo + Smartlead from warmed secondary domains (SPF, DKIM, DMARC), with per-country rules and the suppression list in the policy engine, and an automatic pause near 0.1% complaints; coding agent working in git with separate dev and prod, a sandbox, automated security scanning (SAST) and no merging its own code; self-hosted n8n (patched, private) for fixed pipelines; each third-party MCP server in its own sandbox with an outbound allow-list; tool-description fingerprinting | Attack it yourself: plant injected instructions in an email, a DM, a GitHub issue and a web page, and confirm nothing leaves without approval | Outreach ≈ $90–200; coding ≈ $20–200 |
| 4. Jarvis layer and hardening | 13+ | Voice through Gemini 3.8 Live calling the core as a tool, or a Pipecat/LiveKit pipeline with Claude; openWakeWord on a Raspberry Pi; a local model for sensitive data; tracking where each action's details came from; zero-retention terms where available; quarterly kill-switch drill; decide whether to sell the hub | Voice goes through the same approval gate; no new tool bypasses the policy engine | Voice ≈ $9–72 |

Several choices in the plan need explaining:

- **LibreChat over Open WebUI:** the deciding factors are licensing and keeping the option to sell later. For strictly personal use, Open WebUI's branding clause does not apply under its 50-user exemption. If you use it, keep it patched past CVE-2025-64496, which let a malicious model server take over accounts and run code (fixed in 0.6.35) ([Cato CTRL](https://www.catonetworks.com/blog/cato-ctrl-vulnerability-discovered-open-webui-cve-2025-64496)). The research found no public 2025–2026 security track record for LibreChat either way, and its mobile and voice support were not verified, so test both in Phase 1.
- **Default model routing:**
  - Triage, classification and memory extraction go to Haiku 5.5 or gpt-6-luna.
  - Everyday drafting goes to Sonnet 5.5, gpt-6.1-sol or grok-4.7.
  - Only hard reasoning goes to Opus 5.5, Fable 5.1 or gpt-6-astra.
- **Subscriptions:** keep ChatGPT and SuperGrok for their own apps (Dots, Grok Bot, voice). Use them as tools you consult, not as the hub's backbone.
- **LinkedIn Company Page access:** apply early in Phase 2. Review can take weeks, and a rejected app must be rebuilt from scratch.

At steady state, a lean hub (server, routed model use, free social tiers and a $20 coding plan) costs **roughly $45–60 a month**. The heavy end costs **roughly $650–750 a month**: Opus-heavy work, the full outreach stack, a $200 coding plan and daily voice. Both figures are sums of the component prices cited above, so treat them as estimates.

The plan also deliberately leaves things out. Each item below is a documented route to a ban, a fine or a breach:

- LinkedIn inbox or connection scraping.
- Personal-WhatsApp automation.
- Reverse-engineered Claude or Gemini subscription logins.
- AI voice cold calls.
- Autonomous sales outreach sent without your approval.
- Marketplace skills installed without review.
- AI-written testimonials.
- Agents that merge or deploy their own code.

If you later sell the hub, the compliance burden jumps from near zero to substantial, so make the license decisions now:

- **Licenses:** n8n cannot be a product's backend; Open WebUI's branding clause applies above 50 users; LobeHub derivatives need a commercial license.
- **Model access:** Anthropic forbids offering Claude.ai login to your users, and OpenAI's Sign in with ChatGPT requires an interest form for paid or hosted apps.
- **Platform reviews:**
  - Gmail read access triggers annual CASA assessments.
  - Meta requires App Review and business verification for other people's accounts.
  - TikTok and YouTube require audits.
  - LinkedIn Page access requires its two-tier review.

In return, the gap in the market is real. Nobody ships a security-first, provider-neutral agent with portable memory and one view of costs across API keys and sanctioned subscriptions.

## Conclusion

The bottleneck in building Jarvis has moved, and that changes where a solo founder should spend effort. Capability is no longer scarce: models are interchangeable at about the same mid-tier price, MCP has standardized how tools connect, and a single cheap server runs everything. What is scarce is permission and safety. Platforms open only their business surfaces, model vendors will not let subscriptions be pooled, regulators set the terms for outreach, and no model can yet reliably tell your instructions from an attacker's email. The working Jarvis is therefore not one all-powerful agent; that "god agent" design is exactly what produced the claw runtimes' failures. It is a group of narrow agents behind a fixed gate that you control, and the more capable it feels on the surface, the more strictly it must be divided underneath.

Two consequences follow. First, the parts that look like Jarvis (the chat window, the model connections, the social posting) are commodities you can adopt in weeks. The policy engine, the approval flow that honestly shows where each action came from, the secrets broker and the memory you review are what no vendor sells. They protect your accounts and businesses today, and they would set the product apart if you ever sell it. Second, build for churn. In 2026 alone, vendor agent features were renamed or retired, subscription-access policies were reversed and enforced with account suspensions, and Gemini's introductory prices expire within weeks. Anything that depends on a first-party agent feature or a subscription login, rather than a documented API key, should be easy to throw away. Many prices in this report also come from search extracts and secondary sources, so verify them before committing money.
