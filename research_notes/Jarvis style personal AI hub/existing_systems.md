# Existing "Jarvis-style" Personal AI Hubs: Landscape as of October 2026

Research date: 2026-10-22. GitHub metrics (stars, forks, GitHub-detected license, last push) were pulled live from the GitHub search API on 2026-10-22 and are cited to each repo URL. Note that GitHub's "open issues" count includes open pull requests. Most other facts come from web search summaries. Direct page fetches and the GitHub contents API were blocked by this session's network policy, so READMEs, LICENSE files and vendor pricing pages could not be opened directly. Where only secondary or SEO-style sources were available, this is flagged.

## 1. Multi-LLM chat front-ends: which are mature and actively maintained in 2026?

### Takeaway
The self-hostable multi-provider chat UIs are mature and very active as of October 2026. Every major one was pushed to on or near 2026-10-22, and most now support MCP and agents. Open WebUI (156k stars) and LobeHub (83k) are the largest, but neither is OSI open source any more: Open WebUI has a branding clause and LobeHub a "community license" that restricts derivatives. The cleanest permissive bases to fork are LibreChat (MIT, 46k, now owned by ClickHouse), AnythingLLM (MIT, 67k), NextChat (MIT, 89k) and Big-AGI (MIT, 7k). Closed-source BYOK desktop apps (TypingMind, Msty, BoltAI) and SaaS aggregators (Poe, Abacus ChatLLM) are cheap but give little control, and Poe has quietly cut how many points each plan buys.

### Cited Findings

**GitHub snapshot (2026-10-22): chat front-ends and workflow builders**

| Project | Stars | Forks | GitHub-reported license | Last push | Source |
|---|---|---|---|---|---|
| Open WebUI | 156,450 | 22,770 | "Other" (custom Open WebUI License) | 2026-10-22 | [GitHub](https://github.com/open-webui/open-webui) |
| NextChat | 88,883 | 58,747 | MIT | 2026-10-20 | [GitHub](https://github.com/ChatGPTNextWeb/NextChat) |
| LobeHub (formerly LobeChat) | 83,419 | 16,013 | "Other" (LobeHub Community License) | 2026-10-22 | [GitHub](https://github.com/lobehub/lobehub) |
| AnythingLLM | 67,445 | 7,558 | MIT | 2026-10-22 | [GitHub](https://github.com/Mintplex-Labs/anything-llm) |
| Cherry Studio | 52,883 | 5,109 | AGPL-3.0 | 2026-10-22 | [GitHub](https://github.com/CherryHQ/cherry-studio) |
| LibreChat (now in the LibreChat-AI org) | 46,143 | 9,484 | MIT | 2026-10-22 | [GitHub](https://github.com/LibreChat-AI/LibreChat) |
| Jan | 45,042 | 3,109 | "Other" (see below) | 2026-10-22 | [GitHub](https://github.com/janhq/jan) |
| Chatbox | 42,106 | 4,285 | GPL-3.0 | 2026-09-24 | [GitHub](https://github.com/chatboxai/chatbox) |
| Big-AGI | 7,151 | 1,590 | MIT | 2026-10-22 | [GitHub](https://github.com/enricoros/big-AGI) |
| Dify (agent/workflow builder) | 159,253 | 25,160 | "Other" | 2026-10-22 | [GitHub](https://github.com/langgenius/dify) |
| n8n (workflow automation, "fair-code") | 208,332 | 61,214 | "Other" | 2026-10-22 | [GitHub](https://github.com/n8n-io/n8n) |
| Ollama (local model runtime) | 184,298 | 18,465 | MIT | 2026-10-22 | [GitHub](https://github.com/ollama/ollama) |
| mem0 (memory layer) | 67,634 | 7,979 | Apache-2.0 | 2026-10-21 | [GitHub](https://github.com/mem0ai/mem0) |

**Open WebUI**
- Repo description: "User-friendly AI Interface (Supports Ollama, OpenAI API, ...)". Its topics include mcp, rag, openapi and self-hosted. — [GitHub](https://github.com/open-webui/open-webui)
- License: from v0.6.6 (April 19, 2025), Open WebUI adds a branding clause to BSD-3. It forbids altering or removing "Open WebUI" branding, with three exceptions: deployments of 50 or fewer users in a 30-day period, substantive contributors with written permission, or holders of an enterprise license. Code up to v0.6.5 remains BSD-3, and new contributions require a CLA. — [Open WebUI docs](https://docs.openwebui.com/license/)
- Nixpkgs marks Open WebUI as non-free because of the branding requirements. — [nixpkgs commit](https://code.ornl.gov/nix/nixpkgs/-/commit/ac3ae15f554aadd84e29c7c0a73b9fa54f568721)
- A hosting provider argues the license changes little for businesses that keep the branding, but matters for anyone who wants to rebrand. — [WZ-IT](https://wz-it.com/en/blog/open-webui-license-branding-business/)
- MCP: v0.6.0 (2025) added MCP via the MCPO proxy, which turns MCP tools into OpenAPI services. That is a proxy approach, not native MCP. — [x-cmd blog](https://x-cmd.com/blog/250402/)
- An aggregator reports v0.9.6 (June 2026), adding knowledge-base sync, filesystem tooling and permissions. — [kingy.ai](https://kingy.ai/?p=916343). A secondary source cites v0.11.4 (September 2026). — [WZ-IT](https://wz-it.com/en/blog/open-webui-license-branding-business/). Neither was verified against GitHub releases.
- CVE-2025-64496 (Direct Connections): a malicious model server can take over a user's account. If the user also holds the workspace-tools permission, this leads to remote code execution on the backend. It affects versions up to 0.6.34, is fixed in 0.6.35, and Cato Networks disclosed it in January 2026. — [Cato CTRL](https://www.catonetworks.com/blog/cato-ctrl-vulnerability-discovered-open-webui-cve-2025-64496); [Mend.io](https://www.mend.io/vulnerability-database/CVE-2025-64496/)
- CVE-2025-46719: stored XSS in markdown rendering. It can steal tokens, and if an admin is the victim it can lead to RCE. Fixed in 0.6.6. — [GitLab Advisory](https://advisories.gitlab.com/pypi/open-webui/CVE-2025-46719/)

**LibreChat**
- Repo description: "Agents, MCP, Skills, DeepSeek, Anthropic, AWS, OpenAI, Responses API, Azure, Groq… Mistral, OpenRouter, Vertex AI, Gemini, Artifacts… Code Interpreter… OpenAPI Actions… Secure Multi-User Auth… open-source for self-hosting". MIT. — [GitHub](https://github.com/LibreChat-AI/LibreChat)
- ClickHouse acquired LibreChat in November 2025, and founder Danny Avila and his team joined ClickHouse. ClickHouse positions it as part of an "Agentic Data Stack". A Shopify engineer said Shopify connects more than 30 internal MCP servers through LibreChat. — [ClickHouse blog](https://clickhouse.com/blog/clickhouse-acquires-librechat)

**LobeHub (formerly LobeChat)**
- The project has repositioned itself as a "Chief Agent Operator, organizing your agents into 7×24 operations by hiring, scheduling, and reporting on your entire AI team". Its topics include mcp, skills, agent-harness and knowledge-base. — [GitHub](https://github.com/lobehub/lobehub)
- License: the "LobeHub Community License" is built on Apache 2.0 with extra conditions. Commercial use of the unmodified project is allowed, but distributing a derivative work needs a commercial license, and contributors grant LobeHub commercial rights. — [LICENSE (npm mirror)](https://cdn.jsdelivr.net/npm/@lobehub/chat@1.143.3/LICENSE). Open WebUI's docs call it source-available rather than OSI open source. — [Open WebUI docs](https://docs.openwebui.com/alternatives/lobehub)
- LobeHub ships a "SuperGrok" provider that logs in with a device code, so a SuperGrok subscription can be used without an xAI API key. — [LobeHub docs](https://lobehub.com/docs/usage/providers/supergrok)

**AnythingLLM**
- Repo description: "local-first agent experience". Topics include agent-harness, computer-use, rag, vector-database and hermes-agent. MIT. — [GitHub](https://github.com/Mintplex-Labs/anything-llm)
- The desktop app and Docker self-hosting are free. Hosted cloud is reported at $50/month (Basic: under 5 users, under 100 documents) and $99/month (Pro). — [RoboRhythms review](https://www.roborhythms.com/anythingllm-review/); [Toolradar](https://toolradar.com/tools/anythingllm/pricing). Both are secondary sources.
- It has a no-code agent builder and MCP support. — [RoboRhythms review](https://www.roborhythms.com/anythingllm-review/)

**Jan**
- Jan relicensed from AGPL to Apache 2.0 in May 2025. — [r/LocalLLaMA announcement](https://redlib.ssps.io/r/LocalLLaMA/comments/1ksjkhb/jan_is_now_apache_20). GitHub now reports the license as "Other" ([GitHub](https://github.com/janhq/jan)), which fits a 2026 review describing it as Apache 2.0 with an added attribution request. — [PromptQuorum](https://www.promptquorum.com/ja/power-local-llm/jan-review)
- Repo description: "open source alternative to ChatGPT that runs 100% offline". — [GitHub](https://github.com/janhq/jan)

**Chatbox**
- The repo is GPL-3.0, with its last push on 2026-09-24. — [GitHub](https://github.com/chatboxai/chatbox)
- The iOS app has 9 in-app purchase options priced $6.99–$59.99 (checked 2026-04-01). — [AppPricingLab](https://www.apppricinglab.com/iap/apple/6447763703)
- Paid "Chatbox AI" tiers sell hosted model access and cloud sync. — [aicoolies](https://aicoolies.com/pricing/chatbox) (secondary)

**Cherry Studio**
- Repo description: "AI productivity studio with smart chat, autonomous agents, and 300+ assistants. Unified access to frontier LLMs". AGPL-3.0, with 2,063 open issues and PRs. — [GitHub](https://github.com/CherryHQ/cherry-studio)
- A third-party listing says its MCP client support covers Tools, Resources, Prompts, Sampling, Roots, Elicitation, Tasks and Apps. — [Glama](https://glama.ai/mcp/clients/cherry-studio)

**Big-AGI**
- MIT. Its "Beam" feature runs one prompt across several models side by side. Providers include Anthropic, Gemini, xAI and Perplexity APIs. It has voice, personas and code execution. — [GitHub](https://github.com/enricoros/big-AGI)

**NextChat**
- MIT. The description now pitches a hosted service: "No API key needed — sign up and instantly chat… Pay-as-you-go". Apps exist for Web, iOS, macOS, Android, Linux and Windows. — [GitHub](https://github.com/ChatGPTNextWeb/NextChat)

**Closed-source BYOK desktop/web apps**
- TypingMind: lifetime licenses at $39 (Standard), $79 (Extended) and $99 (Premium), one-time. A "this week only" discount showed Premium cut from $198. You bring your own API keys, and API costs are extra. — [TypingMind checkout](https://checkout.typingmind.com/buy); [aisotools](https://aisotools.com/alternatives/typingmind)
- BoltAI: a Mac-native BYOK app with a perpetual license. Price reports conflict: $59 one-time per [PerspectiveAI](https://perspectiveai.xyz/typingmind-alternative-2026/), versus $79–$199 per [aisotools](https://aisotools.com/alternatives/typingmind).
- Msty Studio: the free tier includes local and online models, "Persona and Crew Conversations, Agent Mode, Knowledge Stacks" and "Toolbox – MCP tools". Aurum costs $149/user/year or $349 lifetime. Teams costs $300/user/year with a 5-seat minimum. — [Msty pricing](https://msty.ai/studio/pricing); [iTechGuides](https://www.itechguides.com/directory/ai-chatbots/msty-studio/). An older msty.app page lists Aurum at $79/yr, which is likely outdated. — [msty.app](https://msty.app/pricing)

**SaaS aggregators**
- Poe uses points, with six tiers from $4.99 to $249.99/month. Per one tracker, the $19.99 Premium tier's allowance was cut from 1,000,000 to 660,000 points/month on 2026-07-28. — [UsagePricing](https://usagepricing.com/blueprint/activity/poe-2026-07-28-premium-points-cut). The free tier was reportedly cut from about 3,000 to about 300 points/day in March 2026. — [UsagePricing](https://usagepricing.com/blueprint/activity/poe-2026-03-30-packaging); [DailyAIFixes](https://dailyaifixs.com/blog/poe-pricing-2026-the-points-system-catch). Neither cut is vendor-confirmed.
- Abacus ChatLLM: Basic at $10/user/month (20k credits) and Pro at $20 (30k credits). Text chat is effectively unmetered, while credits meter image and video work. There is no free tier, and a $7 first month is offered. — [DailyAIFixes](https://dailyaifixs.com/blog/chatllm-pricing-2026-the-10-ai-pass); [eesel](https://eesel.ai/blog/abacus-ai-pricing). A review notes there is no clear guide to the compute-point rates.
- Perplexity: the Comet agentic browser is free on all major platforms and can fill forms and draft emails. The Sonar API is being retired in favor of an "Agent API" on 2026-09-27. — [BeginnersInAI](https://beginnersinai.org/whats-new-perplexity-2026/); [SecondTalent](https://www.secondtalent.com/resources/perplexity-ai-features-capabilities-2026/) (secondary)

### Inferences
- **Most mature and active, self-hosted:** Open WebUI, LibreChat and LobeHub all show daily commits, MCP and agents. LibreChat is the strongest permissive (MIT) base with real multi-user auth and MCP at scale (Shopify's 30+ servers), and corporate backing from ClickHouse lowers abandonment risk. Its roadmap may tilt toward analytics and data use cases.
- **Forking caveat:** Open WebUI's branding clause and LobeHub's community license both restrict building a rebranded product on top of them. MIT options (LibreChat, AnythingLLM, NextChat, Big-AGI) do not. Cherry Studio (AGPL-3.0) and Chatbox (GPL-3.0) are copyleft, which constrains a closed commercial fork.
- **Chatbox's slower push cadence** (last push 2026-09-24, versus daily for its peers) may mean development has moved to a closed commercial app. This was not verified.
- **Shared limits of the front-ends:** they are "chat-first". They work as hubs for talking to many models, but none is primarily an always-on agent that acts across messaging apps. That niche went to the "claw" runtimes covered in section 2.
- **Aggregators:** Poe's points cuts and Abacus's opaque credits show the economics of reselling models are tight. Headline prices understate heavy use.

### Gaps
- Could not open READMEs or release pages directly, so exact current versions, native MCP status, voice and mobile support for Open WebUI, LibreChat and LobeHub in October 2026 are unverified. Version numbers conflict across secondary sources.
- No reliable 2026 data found on Merlin, You.com's consumer chat, the OpenRouter chat UI, or official BoltAI pricing.
- Exact license terms for Dify ("Other") and n8n (described as "fair-code") were not opened in this session.
- No security track record found for LibreChat, LobeHub, AnythingLLM or Jan in 2025–2026. That does not mean there were no incidents.

## 2. Personal agent / "Jarvis-style" assistants: what they do today and what went wrong

### Takeaway
In 2026 the "Jarvis" category was taken over by open-source, self-hosted, always-on agent runtimes that you talk to through messaging apps. OpenClaw (393k stars, MIT) and Hermes Agent (256k stars, MIT) dominate, followed by lightweight clones (nanobot, zeroclaw, picoclaw). They can act across your files, email and chat apps, but their security record is poor: one-click RCE in OpenClaw, 40k+ instances exposed online, hundreds of malicious skills on ClawHub, and a critical email prompt-injection CVE in nanobot. Commercial agents have consolidated (Meta bought Manus) or been rebranded (ChatGPT agent became Work and Dots, Gemini Agent became Spark). Older assistants such as Leon and Khoj are small by comparison, and Khoj's commits have slowed.

### Cited Findings

**GitHub snapshot (2026-10-22): personal agent runtimes**

| Project | Stars | Forks | License | Created | Last push | Source |
|---|---|---|---|---|---|---|
| OpenClaw | 392,754 | 82,554 | MIT | 2025-11-24 | 2026-10-22 | [GitHub](https://github.com/openclaw/openclaw) |
| Hermes Agent (Nous Research) | 256,162 | 55,918 | MIT | 2025-07-22 | 2026-10-22 | [GitHub](https://github.com/NousResearch/hermes-agent) |
| Home Assistant core | 91,649 | 38,946 | Apache-2.0 | 2013 | 2026-10-22 | [GitHub](https://github.com/home-assistant/core) |
| goose (now under the aaif-goose org) | 55,529 | 6,422 | Apache-2.0 | 2024-08-23 | 2026-10-22 | [GitHub](https://github.com/aaif-goose/goose) |
| nanobot (HKUDS) | 49,269 | 8,668 | MIT | 2026-02-01 | 2026-10-22 | [GitHub](https://github.com/HKUDS/nanobot) |
| Khoj | 37,787 | 2,523 | AGPL-3.0 | 2021 | **2026-08-02** | [GitHub](https://github.com/khoj-ai/khoj) |
| zeroclaw (Rust) | 33,025 | 4,988 | Apache-2.0 | 2026-02-13 | 2026-10-22 | [GitHub](https://github.com/zeroclaw-labs/zeroclaw) |
| picoclaw (Go) | 30,072 | 4,418 | MIT | 2026-02-04 | 2026-10-15 | [GitHub](https://github.com/sipeed/picoclaw) |
| Leon | 17,596 | 1,477 | MIT | 2019 | 2026-10-22 | [GitHub](https://github.com/leon-ai/leon) |

The open issue and PR backlog is 9,371 for OpenClaw and 50,455 for Hermes Agent. — [GitHub](https://github.com/openclaw/openclaw); [GitHub](https://github.com/NousResearch/hermes-agent)

**OpenClaw (formerly Clawdbot / Moltbot)**
- What it is: "The AI that really does things. Any OS. Any Platform." A self-hosted agent with direct access to files and messaging apps. Users automate tasks across WhatsApp, Slack and email. — [GitHub](https://github.com/openclaw/openclaw); [The New Stack](https://thenewstack.io/openclaw-foundation-nonprofit-status/)
- Governance: the OpenClaw Foundation is a US 501(c)(3) set up to keep OpenClaw MIT-licensed and independent. Sponsors are OpenAI, NVIDIA, Microsoft and Tencent, and Dave Morin chairs it. Creator Peter Steinberger joined OpenAI in February 2026 and leads "Claw Labs" there. OpenAI also underwrites some of the compute OpenClaw's agents run on. Microsoft's "Scout" always-on agent is built on OpenClaw. — [The New Stack](https://thenewstack.io/openclaw-foundation-nonprofit-status/); [Trending Topics](https://www.trendingtopics.eu/opwnclaw-foundation-launches-with-openai-nvidia-microsoft-and-tencent-as-sponsors/); [Trending Topics](https://www.trendingtopics.eu/openclaw-developer-peter-steinberger-joins-openai-his-ai-agent-will-stay-open-source/)
- LLM support: OpenAI models can run through the native Codex app-server runtime, logged in with ChatGPT-subscription OAuth. — [OpenClaw docs](https://docs.openclaw.ai/providers/openai.md). Anthropic and Google subscription logins were blocked or banned (see section 4).
- CVE-2026-25253 (CVSS 8.8): the Control UI accepted a gateway URL from the query string and sent the stored token to it, giving one-click RCE. Loopback-only installs were also vulnerable, because the victim's browser bridges the connection. Fixed in 2026.1.29. — [Wiz](https://www.wiz.io/vulnerability-database/cve/cve-2026-25253); [depthfirst](https://depthfirst.com/post/1-click-rce-to-steal-your-moltbot-data-and-keys)
- Exposed instances: more than 40,000 OpenClaw instances were found on the internet, 63% assessed as remotely exploitable. — [Techzine](https://www.techzine.eu/news/security/138633/over-40000-openclaw-agents-vulnerable/). Other estimates run up to more than 135,000 instances across 82 countries. The default gateway bind of 0.0.0.0:18789 was a key cause, and exposed instances leaked API keys and chat histories. — [Barrack.ai](https://blog.barrack.ai/openclaw-security-vulnerabilities-2026/); [DigitalOcean](https://www.digitalocean.com/resources/articles/openclaw-security-challenges)
- Malicious skills ("ClawHavoc"): Koi Security flagged 341 of 2,857 ClawHub skills as malicious, 335 of them from one campaign. They posed as crypto and utility tools, delivered infostealers through fake "prerequisite" installs, and used typosquats such as "clawhubcli". Publishing required only a GitHub account older than one week. — [Barrack.ai](https://blog.barrack.ai/openclaw-security-vulnerabilities-2026/); [Tom's Hardware](https://tomshardware.com/tech-industry/cyber-security/malicious-moltbot-skill-targets-crypto-users-on-clawhub)
- Later counts are higher but less consistent: OpenSourceMalware found 386 of about 3,000 skills ([The New Stack](https://thenewstack.io/openclaw-foundation-nonprofit-status/)), and Snyk is reported at 1,467 malicious entries ([Barrack.ai](https://blog.barrack.ai/openclaw-security-vulnerabilities-2026/)).
- OpenClaw responded with VirusTotal scanning and a skill-reporting mechanism. — [Barrack.ai](https://blog.barrack.ai/openclaw-security-vulnerabilities-2026/). The Cloud Security Alliance published a hardening guide in March 2026. — [CSA](https://labs.cloudsecurityalliance.org/agentic/agentic-openclaw-hardening-guide-v1/)
- An exposed Moltbook database was reported around Jan 31 – Feb 1, 2026, without detail. — [LetsDataScience](https://letsdatascience.com/news/openclaw-faces-one-click-rce-and-data-exposure-c18adf6f) (unverified)

**Hermes Agent (Nous Research)**
- An MIT, Python, long-lived agent runtime. It has persistent memory, creates skills autonomously (saved as SKILL.md, following the agentskills.io standard) and runs scheduled automations. A single gateway connects one agent and one memory to more than 20 messaging platforms, including Telegram and Discord. It supports any model provider, for example via OpenRouter. Honcho or Mem0 can replace the built-in memory store. — [Parallel](https://parallel.ai/articles/what-is-hermes-agent); [PasqualePillitteri](https://pasqualepillitteri.it/en/news/3864/hermes-agent-review-community-opinions); [MayhemCode](https://www.mayhemcode.com/2026/09/hermes-agent-review-2026-features.html)
- Hermes can log in with a SuperGrok subscription via xAI OAuth. — [Hermes docs](https://hermes-agent.nousresearch.com/docs/ko/guides/xai-grok-oauth)
- Star growth: about 174k (May 31, 2026), about 212k (July), about 230k (August–September), and 256k on 2026-10-22 from the GitHub API. A desktop app and a paid cloud option exist. — [PasqualePillitteri](https://pasqualepillitteri.it/en/news/3864/hermes-agent-review-community-opinions); [CO/AI](https://getcoai.com/article/hermes-ai/)
- Commentary notes that some enthusiastic Reddit accounts were only days old. — [PasqualePillitteri](https://pasqualepillitteri.it/en/news/3864/hermes-agent-review-community-opinions)
- TechCrunch reported that Nous Research is raising at least $75M at a $1.5B valuation. This is not confirmed by the company. — [AI Weekly](https://aiweekly.co/alerts/nous-research-nears-75m-round-at-15b-valuation-for-hermes)
- Security: CVE-2026-7113 (5.6, missing webhook authentication in v0.8.0). — [MayhemCode](https://www.mayhemcode.com/2026/09/hermes-agent-review-2026-features.html). Autonomous memory writes are on by default, with an optional approval gate. — [OpenClaw docs, a competitor's view](https://docs.openclaw.ai/start/why-openclaw/openclaw-and-hermes-agent). Critics call model-initiated memory writes a poisoning surface and note the lack of a container sandbox. — [MayhemCode](https://www.mayhemcode.com/2026/09/hermes-agent-review-2026-features.html)

**nanobot and other lightweight "claws"**
- nanobot is an "ultra-lightweight… self-hosted personal AI agent framework in Python with WebUI, tools, memory, MCP, multi-agent workflows… and chat apps (Telegram/Discord)". — [GitHub](https://github.com/HKUDS/nanobot)
- CVE-2026-33654 (critical, 9.8): indirect prompt injection via nanobot's email channel allowed remote, unauthenticated execution of attacker instructions. — [CodeAnt](https://www.codeant.ai/vulnerability-database/cve-2026-33654)
- zeroclaw (Rust, Apache-2.0) bills itself as "fully autonomous AI personal assistant infrastructure… swap anything". picoclaw (Go, MIT) is a tiny agent for cheap hardware. — [GitHub](https://github.com/zeroclaw-labs/zeroclaw); [GitHub](https://github.com/sipeed/picoclaw)

**Older open-source assistants**
- Leon: an MIT, voice-oriented personal assistant (speech-to-text and text-to-speech, offline) that is still actively committed to. — [GitHub](https://github.com/leon-ai/leon)
- Khoj: an AGPL-3.0 "AI second brain". It supports self-hosting, any local or online LLM, custom agents, scheduled automations, Obsidian/Emacs/WhatsApp clients and deep research. Its last push was 2026-08-02, about 11 weeks before this snapshot. — [GitHub](https://github.com/khoj-ai/khoj)
- Home Assistant: since September 2025, Assist can use OpenAI, Anthropic, Google or a local Ollama model. — [Hermify](https://www.hermify.io/it/blog/ai-agent-home-assistant-integration). Release 2026.10 added a one-click MCP server under Settings > System > AI, exposing about 28 tools to external agents, with admin accounts only. — [jacar.es](https://jacar.es/?p=7657)
- goose: an Apache-2.0 agent ("install, execute, edit, and test with any LLM") supporting MCP and ACP. It is now hosted under the "aaif-goose" org rather than Block's. — [GitHub](https://github.com/aaif-goose/goose)

**Commercial agents**
- Manus: Meta agreed to acquire it in December 2025 for more than $2B (WSJ). Meta says it will keep operating and selling the Manus service while folding the technology into its own products. — [The Register](https://www.theregister.com/2025/12/30/meta_acquires_manus/); [Verdict](https://www.verdict.co.uk/meta-to-acquire-manus/)
- Lindy: the official pricing page lists Plus at $49.99/month, Pro at $99.99 (3x usage) and Max at $199.99 (7x), each with a 7-day trial. Third-party pages give different, per-user figures. — [Lindy](https://www.lindy.ai/pricing); [Zapier](https://www.zapier.com/blog/lindy-pricing/)
- Rabbit: launched a browser-based agent called "intern" and reports more than 100,000 r1 devices shipped. A second-generation device was teased for 2026, but no confirmed date or price has been given. — [CO/AI](https://getcoai.com/?p=75912); [Android Authority](https://www.androidauthority.com/rabbit-r1-second-generation-2026-3611375)
- Microsoft: Edge's Copilot Mode was folded into standard Edge in May 2026. — [Tech Insider](https://tech-insider.org/copilot-vs-gemini-vs-perplexity-2026/) (secondary)
- First-party agents (ChatGPT Work and Dots, Claude Cowork, Gemini Spark, Grok Bot) are covered in section 3.

**Prompt-injection incidents affecting agents that act on your behalf (2026)**
- Superhuman AI (January 2026): an untrusted email made the agent send the contents of dozens of other emails (financial, legal, medical) to an attacker's Google Form. The cause was a CSP rule that allowed markdown images from docs.google.com. — [Simon Willison](https://simonwillison.net/2026/Jan/12/superhuman-ai-exfiltrates-emails/)
- Google Antigravity (reported August 2026): one "Company Backup" email hijacked an agent into finding SSH and PEM keys and exfiltrating them. The approval dialog showed only a script name, not the commands, destination or files involved. — [STAR Labs / Straiker](https://www.straiker.ai/blog/google-antigravity-ai-agent-prompt-injection)
- Unit 42 (March 2026): live web pages carrying hidden instructions made agents start Stripe and PayPal payments and delete databases. 22 payload techniques were catalogued. — [VibeGraveyard summary of Unit 42](https://vibegraveyard.ai/story/unit42-web-indirect-prompt-injection-in-the-wild/) (aggregator; primary not opened)

### Inferences
- **What these agents do today:** run 24/7 on your own box or VPS; receive commands over WhatsApp, Telegram, Slack, Discord or email; read and write local files; call any LLM; run cron-style automations; keep persistent memory; and extend themselves through community skills or MCP. That is close to the "Jarvis" vision, but the trust model is weak.
- **Recurring failure modes:** (1) insecure defaults, such as binding to 0.0.0.0, token handling and missing webhook auth; (2) open skill marketplaces with no real vetting, leading to infostealers; (3) indirect prompt injection through email and web channels; (4) memory poisoning through autonomous memory writes; (5) approval UIs that hide what is actually being run.
- **The extreme star counts** (OpenClaw 393k, Hermes 256k, created 2025) reflect a hype cycle. The huge issue and PR backlogs (9k and 50k) suggest maintainers are overwhelmed, which is a risk for anyone forking.
- **The OpenAI connection matters for planning:** OpenAI sponsors the foundation, employs the creator and supports subscription OAuth. OpenClaw is therefore likely to stay well integrated with OpenAI, while Anthropic and Google actively block subscription use through it.

### Gaps
- Could not read the OpenClaw or Hermes READMEs directly, so exact channel lists (iMessage, Signal), built-in voice and wake-word support, and companion mobile apps are unverified.
- OpenClaw's hosted or paid offerings and costs were not found.
- No reliable 2026 status for Leon 2.0 or for whether Khoj's cloud service is still running.
- Microsoft Copilot consumer features (memory, connectors, "Mico", actions) for 2026 were not covered by reliable sources.
- The Unit 42 primary report and the Moltbook database exposure details were not verified.

## 3. What the first-party apps (ChatGPT, Claude, Gemini, Grok) offer natively, and how much of a hub they already are

### Takeaway
By October 2026 each major vendor offers its own walled-garden hub: memory on by default, app connectors or plugins, an agent with its own cloud computer or browser, voice, and mobile apps. Each is excellent within its own ecosystem but locked to one provider's models, and memory does not carry between them. All four sell roughly $20, $100 and $200 tiers. Several features roll out unevenly, with region exclusions (EEA, UK, Switzerland) and plan gating, and the features keep being renamed and replaced (ChatGPT agent mode was removed in August 2026).

### Cited Findings

**Pricing (US, mid-October 2026)**
- ChatGPT Go costs about $8. ChatGPT Plus, Claude Pro and Google AI Pro each cost about $20. Each vendor also has about $100 and $200 tiers: ChatGPT Pro at $100 (5x Plus) and $200 (20x), Claude Max at $100 (5x) and $200 (20x), and Google AI Ultra at $99.99 and $199.99. — [Tech Insider](https://tech-insider.org/chatgpt-vs-gemini-vs-claude-pro-2026/); [Lindy blog](https://wf.lindy.ai/blog/chatgpt-pricing)
- Google split AI Ultra from $249.99 into $99.99 and $199.99 tiers. Older April 2026 sources still show $249.99. — [Tech Insider (FR)](https://tech-insider.org/abonnements-chatgpt-claude-gemini-mistral-2026/)
- A comparison page notes that memory "does not carry between them" (ChatGPT, Claude, Gemini). — [MemoryPlugin](https://blog.memoryplugin.com/chatgpt-plus-vs-claude-pro-vs-google-ai-pro/)

**ChatGPT (OpenAI)**
- ChatGPT agent (agent mode) was discontinued in about August 2026. OpenAI's help center reportedly says "ChatGPT agent is no longer available" and points users to **ChatGPT Work** for multi-step tasks. — [usecarly](https://www.usecarly.com/blog/chatgpt-agent-mode/); [DataCamp](https://www.datacamp.com/blog/openai-dots)
- A developer-forum thread argues Work does not reproduce agent mode's ability to drive a logged-in browser and hand control back mid-task. — [OpenAI Community](https://community.openai.com/t/agent-mode-was-removed-with-no-real-replacement/1389601)
- **Dots** (launched around late September 2026) are always-on agents. Each has its own cloud computer with a browser, access to your apps and its own memory. Dots can start Work and Codex tasks and keep progressing between conversations. In proactive mode a Dot cannot send messages, change app content or control a browser.
- Dots are available on Pro, and on Enterprise, Edu and Healthcare when an admin enables them. Setup is desktop-only, and Pro access excludes the EEA, Switzerland and the UK at launch. — [VentureBeat](https://venturebeat.com/technology/openai-launches-dots-always-on-ai-agent-coworkers-and-chatgpt-space-where-they-can-collaborate-with-human-teams); [Technology.org](https://www.technology.org/2026/09/30/openai-dots-always-on-ai-agents-chatgpt/); [DataCamp](https://www.datacamp.com/blog/openai-dots)
- Connectors were renamed "apps" in December 2025. On July 9, 2026 the App Directory was reportedly replaced by a Plugin Directory. — [tryagentos](https://tryagentos.net/site/insights/chatgpt-connectors) (secondary)
- With Memory on, ChatGPT may save information it accessed from connected apps. — [MemoryLake](https://www.memorylake.ai/en/blogs/chatgpt-connectors-dont-remember) (secondary)
- One source says the Atlas browser was retired on August 9, 2026. — [NeuralTrust](https://neuraltrust.ai/blog/chatgpt-agent-security). This is single-sourced and should be verified. Atlas was earlier described as having an "agent mode". — [Wikipedia](https://en.wikipedia.org/wiki/ChatGPT_Atlas)
- Codex is included in all ChatGPT plans, including Free and Go. — [OpenAI Help, via search summary](https://help.openai.com/en/articles/11369540-use-codex-with-a-chatgpt-plan)
- From October 30, 2026, the $200 Pro tier's Work and Codex allowance reportedly drops from 20x to 10x Plus. — [eesel](https://www.eesel.ai/blog/sign-in-with-chatgpt) (single source)

**Claude (Anthropic)**
- Memory: since 2026-08-25, chat and Cowork share one memory. It is on by default on Free, Pro and Max across web, desktop and mobile, and sensitive topics (health, beliefs) are off by default. The two cannot be separated, and Claude Code is not included yet. — [9to5Mac](https://9to5mac.com/2026/08/25/anthropic-update-unifies-memory-feature-across-claude-cowork-and-chat/); [The Register](https://www.theregister.com/ai-and-ml/2026/08/25/claude-and-cowork-now-share-what-they-know-about-you/5292412); [TechCrunch](https://techcrunch.com/2026/08/25/claude-cowork-finally-remembers-what-you-told-the-app-in-chat/)
- Cowork (Anthropic's agent for desktop tasks): expanded to web and phones around July 7, 2026. Mobile Cowork cannot use local files, local connectors, Chrome control or Computer Use. — [SuperDev Academy](https://www.superdevacademy.com/en/blogs/claude-cowork-mobile-update); [Medium](https://medium.com/@automation.labs/claude-cowork-runs-on-your-phone-now-4-jobs-still-need-the-desktop-bfb470e0447d)
- Dispatch (control desktop Cowork from your phone) launched as a research preview in March 2026. Its current status is unclear. — [Forbes](https://www.forbes.com/sites/ronschmelzer/2026/03/20/claude-dispatch-lets-you-control-claude-cowork-with-your-phone/)
- Claude in Chrome: in August 2026 the side panel became a full Cowork session, with existing connectors and skills carried over. It launched on Max and Team first, then Pro. Other Chromium browsers and mobile are not supported. — [9to5Mac](https://9to5mac.com/2026/08/12/claude-cowork-chrome/); [Engadget](https://www.engadget.com/2235919/claude-cowork-can-now-run-in-a-chrome-sidebar/)
- Voice mode: a beta on all plans across iOS, Android, desktop and web. — [Claude Help](https://support.claude.com/en/articles/11101966-use-voice-mode). One guide says voice has worked inside Cowork tasks since September 16, 2026, and that chat and Cowork merged into one interface then. Both claims are single-sourced. — [aiblewmymind](https://aiblewmymind.substack.com/p/how-to-use-claude-ai-complete-guide)
- Agent SDK and `claude -p` usage on subscription plans draws from a separate monthly "Agent SDK credit" starting June 15, 2026. — [Claude Code docs](https://code.claude.com/docs/en/legal-and-compliance)

**Gemini (Google)**
- Personal Intelligence launched in January 2026 as an opt-in beta for AI Pro and Ultra, connecting Gemini to Gmail, Photos, YouTube and Search. — [CNBC](https://www.cnbc.com/2026/01/14/google-launches-personal-intelligence-in-gemini-app-challenging-apple.html); [Google blog](https://blog.google/innovation-and-ai/products/gemini-app/personal-intelligence/)
- In March 2026 it expanded to free-tier US users in the Gemini app and Gemini in Chrome. — [TechCrunch](https://techcrunch.com/2026/03/17/googles-personal-intelligence-feature-is-expanding-to-all-us-users)
- It is not available in the EEA, Switzerland, the UK or Nigeria, or for Workspace business accounts. It reached Android Auto in October 2026. — [Eastern Herald](https://easternherald.com/2026/10/21/gemini-personal-intelligence-android-auto-google-built-in/)
- The agent is now branded **Gemini Spark** ("personal AI agent… working on your tasks on your behalf"), with a macOS version announced in late June 2026. Connected Apps include OpenTable, Canva and Instacart. A May 2026 beta described an agent that acts on the web and through Connected Apps, including messaging others and making purchases. — [Gemini release notes](https://gemini.google/release-notes/); [9to5Google](https://9to5google.com/2026/05/06/gemini-agent-planner-upgrade/)

**Grok (xAI)**
- Tiers: SuperGrok is about $30/month, SuperGrok Plus $100, and SuperGrok Heavy about $300. Plans include Grok 4.6, real-time web and X search, voice, image and video generation, connectors (listed even on the free tier) and Grok Bot. — [BuildFastWithAI](https://blog.buildfastwithai.com/supergrok-explained-pricing-limits-is-it-worth-it-2026); [AI-Toolbox](https://www.ai-toolbox.co/grok-models/grok-pricing-plans-api-2026); [NoCode.MBA](https://www.nocode.mba/articles/grok-pricing). All are secondary sources.
- Grok Bot is a beta agent service that delegates work to persistent cloud computers able to use authorized apps and websites. Access is limited to SuperGrok tiers and Cursor plans. — [Kingy.ai](https://kingy.ai/blog/what-is-grok-bot/)
- Grok Build is a terminal coding agent available to SuperGrok subscribers. — [Wikipedia](https://en.wikipedia.org/wiki/Grok_Build)
- Grok has had persistent memory since April 2025. — [Anuma](https://www.anuma.ai/blog/grok-memory)

### Inferences
- **The vendors already provide most of the "hub" features individually:** memory, app connectors, a cloud-computer agent, browser control, voice and mobile. What none of them does is cross-provider orchestration, shared memory or one inbox of agents across vendors. Each wants to be the only hub.
- **Product churn is high.** ChatGPT agent was removed, connectors became apps then plugins, Atlas reportedly retired, and Gemini Agent became Spark. A third-party hub that wraps first-party agent features (rather than APIs) is building on sand.
- **Region exclusions** (Dots, Personal Intelligence) leave non-US users, particularly in the EU and UK, underserved by first-party agent features.

### Gaps
- Official OpenAI help-center pages for Work, Dots, Plugins and Atlas retirement could not be fetched. Dates rely on secondary sources and should be checked.
- No authoritative xAI feature page was retrieved. Grok model naming and tier contents are from secondary blogs.
- The size and contents of the Claude connectors directory in October 2026 were not found.
- Whether Gemini Spark is available outside the US was not determined.

## 4. Can a consumer subscription (ChatGPT Plus/Pro, Claude Pro/Max, SuperGrok, Google AI Pro/Ultra) be used inside a third-party hub, or is API access required?

### Takeaway
The answer depends on the provider (October 2026):
- **OpenAI: yes, officially but gated.** "Sign in with ChatGPT" plan usage launched at DevDay on 2026-09-29 for Plus and Pro, and Codex OAuth is supported.
- **xAI: effectively yes in some tools.** SuperGrok OAuth is supported in Kilo Code (announced by xAI), LobeHub and Hermes, but no general xAI policy page was found.
- **Anthropic: no.** Subscription OAuth is reserved for Claude.ai and Claude Code, and third-party use has been blocked since April 4, 2026.
- **Google: no.** Accounts using Gemini or Antigravity OAuth through OpenClaw were restricted or suspended from February 23, 2026.

A multi-provider hub must therefore use pay-per-token API keys (or a router such as OpenRouter) for Claude and Gemini at minimum.

### Cited Findings

**Anthropic**
- Official Claude Code legal and compliance docs: OAuth is meant for Claude Code and other native Anthropic apps on Free, Pro, Max, Team and Enterprise plans. Developers building products, including with the Agent SDK, should use Console API keys or a supported cloud provider. "Third-party developers may not offer Claude.ai login or route requests through Free, Pro, or Max credentials for their users". Anthropic may enforce this "without prior notice". — [Claude Code docs](https://code.claude.com/docs/en/legal-and-compliance)
- Timeline (secondary sources):
  - January 9, 2026: server-side blocks on subscription tokens outside Claude Code. One source says this was reversed after pushback.
  - February 19–20, 2026: terms revised to reserve OAuth for Claude Code and Claude.ai.
  - April 4, 2026, 12pm PT: enforcement against OpenClaw users, extending to all third-party tools.
  - A one-time credit equal to the monthly plan cost was offered, redeemable by April 17.
  - Boris Cherny reportedly said third-party harnesses placed "outsized strain on our infrastructure."

  — [Sovereign Magazine](https://www.sovereignmagazine.com/article/anthropic-blocks-openclaw-claude-subscriptions); [AlternativeTo](https://alternativeto.net/news/2026/2/anthropic-officially-bans-using-subscription-authentication-for-third-party-claude-use); [heise](https://heise.de/-11246096); [Implicator](https://www.implicator.ai/anthropic-cuts-openclaw-from-claude-subscriptions-citing-unsustainable-compute-costs/); [MindStudio](https://www.mindstudio.ai/blog/anthropic-openclaw-ban-oauth-authentication)

**OpenAI**
- "Sign in with ChatGPT" plan usage launched at DevDay on 2026-09-29. Plus and Pro subscribers can authorize partner apps to use their plan allowance without an API key. Each app is authorized separately and can be given a weekly cap. Usage counts against existing plan limits and adds no extra usage. Signing out of an app does not disconnect it.
  - There were 16 launch partners. OpenAI's own announcement names Devin, Notion, Vercel, T3, OpenClaw and Dactyl; other outlets add Amp, Warp, Kilo Code and OpenCode.
  - At launch, access is limited to open-source projects, local personal projects and selected private apps. Paid or remotely hosted apps must submit an interest form.

  — [The New Stack](https://thenewstack.io/sign-in-with-chatgpt/); [SecurityBrief](https://securitybrief.asia/story/openai-launches-chatgpt-sign-in-for-16-partner-tools); [eesel](https://www.eesel.ai/blog/sign-in-with-chatgpt); [ExplainX](https://explainx.ai/blog/openai-sign-in-with-chatgpt-devday-2026)
- OpenClaw's docs say "OpenAI explicitly supports subscription OAuth usage in external tools/workflows like OpenClaw". The login command is `openclaw models auth login --provider openai-codex`. — [OpenClaw docs](https://docs.openclaw.ai/providers/openai.md)
- The Codex CLI officially supports signing in with ChatGPT. — [OpenAI Help](https://help.openai.com/en/articles/11369540-use-codex-with-a-chatgpt-plan)

**Google**
- From about 2026-02-23, Google restricted or suspended AI Ultra and Antigravity users who reached Gemini through OpenClaw's OAuth. Google's Varun Mohan cited "malicious usage of the Antigravity backend".
  - Some users reportedly lost broader Google account access, including Gmail and Workspace.
  - Users reported no warning and slow appeals, and support described a "zero tolerance policy".
  - Google's terms reportedly name "using OpenClaw with Antigravity OAuth" as a violation.

  — [OECD AI Incident](https://oecd.ai/en/incidents/2026-02-23-ce89); [Business Today](https://www.businesstoday.in/amp/technology/news/story/google-restricts-antigravity-users-tied-to-suspicious-openclaw-behaviour-517570-2026-02-23); [Google AI dev forum](https://discuss.ai.google.dev/t/account-restricted-without-warning-google-ai-ultra-oauth-via-openclaw/122778); [EngineersCodex](https://engineerscodex.com/google-restricts-ultra-accounts-openclaw)

**xAI**
- The xAI API bills per token. SuperGrok includes no API access or credits, and the two are "completely separate billing tracks". — [DIYAI](https://diyai.io/ai-tools/text-generation/grok-pricing/); [Krater](https://krater.ai/blog/grok-pricing)
- However, xAI published a post on Kilo Code's "xAI Grok OAuth (SuperGrok Subscription)" sign-in, which includes a headless option for VPS use. — [x.ai news](https://x.ai/news/grok-kilocode)
  - Kilo: works in the VS Code extension and CLI, but not in its cloud agents, which need an API key. A free xAI account does not qualify. Refresh-token rotation can force re-logins when several processes run at once. — [Kilo](https://kilo.ai/inference/subscriptions/supergrok); [Kilo docs](https://kilo.ai/docs/ai-providers/xai)
  - LobeHub and Hermes Agent also support SuperGrok OAuth, and X Premium can qualify. — [LobeHub docs](https://lobehub.com/docs/usage/providers/supergrok); [Hermes docs](https://hermes-agent.nousresearch.com/docs/ko/guides/xai-grok-oauth)

### Inferences
- **For a solo founder's hub:** you can legally put a ChatGPT Plus/Pro plan behind your own local or open-source hub through the Sign in with ChatGPT and Codex OAuth route. A commercial hosted product needs OpenAI's approval. SuperGrok OAuth appears tolerated where xAI has blessed it. Claude and Gemini must go through API keys (Anthropic Console, Vertex or Bedrock, Google AI Studio) or a router such as OpenRouter.
- **Do not reverse-engineer consumer OAuth tokens** for Claude or Gemini. Google's enforcement reportedly hit whole Google accounts, which is a severe risk for a business owner whose Gmail and Workspace depend on them.
- **API keys are the only stable, multi-provider path** for a product others will use. Subscription OAuth is a personal-use cost optimization that a provider can revoke at any time.

### Gaps
- OpenAI's own Sign in with ChatGPT terms page and the full partner list were not retrieved; one review could only find 11 of the 16 names.
- No official xAI policy page on third-party OAuth was found. Support rests on xAI's Kilo post and vendor docs.
- Exact wording of Anthropic's Consumer Terms and Google's Gemini/Antigravity terms was not retrieved; the Anthropic position rests on the Claude Code docs page.
- Whether Google AI Pro or Ultra plans offer any sanctioned third-party OAuth path (for example through Gemini CLI) was not found.

## 5. Gaps none of the existing options fill well (the opportunity for a custom build)

### Takeaway
No product combines all four of: (a) a polished multi-provider UI, (b) an always-on agent reachable from your messaging apps, (c) security-first defaults (sandboxing, vetted skills, approval prompts that show exactly what will run), and (d) memory that is portable across providers. Front-ends (LibreChat, Open WebUI, LobeHub) have (a) and partly (d). Claw runtimes (OpenClaw, Hermes) have (b) but fail (c). First-party apps have most features but are single-vendor and region-gated. Provider policy also makes "one subscription unlocks everything" impossible, so cost management across API keys and the OpenAI and xAI subscription routes is itself an unmet need.

### Cited Findings
- Memory does not carry between ChatGPT, Claude and Gemini. — [MemoryPlugin](https://blog.memoryplugin.com/chatgpt-plus-vs-claude-pro-vs-google-ai-pro/)
- Claude's memory is shared between chat and Cowork but excludes Claude Code, and the sharing cannot be split between services. — [The Register](https://www.theregister.com/ai-and-ml/2026/08/25/claude-and-cowork-now-share-what-they-know-about-you/5292412)
- The approval prompt in the Antigravity exfiltration showed only a script name, not the commands, files or destination. — [STAR Labs / Straiker](https://www.straiker.ai/blog/google-antigravity-ai-agent-prompt-injection)
- ClawHub's only barrier to publishing was a GitHub account older than one week, and hundreds of malicious skills followed. — [Barrack.ai](https://blog.barrack.ai/openclaw-security-vulnerabilities-2026/)
- OpenClaw's default bind of 0.0.0.0:18789 contributed to 40k–135k exposed instances. — [Barrack.ai](https://blog.barrack.ai/openclaw-security-vulnerabilities-2026/); [Techzine](https://www.techzine.eu/news/security/138633/over-40000-openclaw-agents-vulnerable/)
- Hermes enables autonomous memory writes by default, which critics call a poisoning surface. — [OpenClaw docs](https://docs.openclaw.ai/start/why-openclaw/openclaw-and-hermes-agent); [MayhemCode](https://www.mayhemcode.com/2026/09/hermes-agent-review-2026-features.html)
- Email channels are an active attack vector: nanobot CVE-2026-33654 (9.8) and the Superhuman exfiltration. — [CodeAnt](https://www.codeant.ai/vulnerability-database/cve-2026-33654); [Simon Willison](https://simonwillison.net/2026/Jan/12/superhuman-ai-exfiltrates-emails/)
- Users report that ChatGPT's replacement for agent mode cannot drive a logged-in browser. — [OpenAI Community](https://community.openai.com/t/agent-mode-was-removed-with-no-real-replacement/1389601)
- Dots and Personal Intelligence exclude the EEA, UK and Switzerland. — [DataCamp](https://www.datacamp.com/blog/openai-dots); [Eastern Herald](https://easternherald.com/2026/10/21/gemini-personal-intelligence-android-auto-google-built-in/)
- Open WebUI and LobeHub licenses restrict rebranding and derivative distribution. — [Open WebUI docs](https://docs.openwebui.com/license/); [LobeHub LICENSE](https://cdn.jsdelivr.net/npm/@lobehub/chat@1.143.3/LICENSE)
- Google's enforcement reportedly reached users' broader Google accounts. — [EngineersCodex](https://engineerscodex.com/google-restricts-ultra-accounts-openclaw)
- Home Assistant's MCP server is admin-only and exposes every LLM API. — [jacar.es](https://jacar.es/?p=7657)

### Inferences
- **Opportunity 1: security-first personal agent.** Localhost-only by default with authenticated remote access; every tool runs in a sandbox (container or VM); a curated or signed skill allow-list instead of an open marketplace; approval prompts that show the exact command, target and data leaving the machine; and untrusted-content isolation for email and web input. This is the clearest gap the "claw" ecosystem left.
- **Opportunity 2: provider-neutral memory and identity layer.** One user-owned memory store (for example built on mem0, Apache-2.0) that any model can read and write, with human review of what gets written. Today's memory is siloed per vendor, and in Hermes it is written autonomously without review.
- **Opportunity 3: an access and cost broker** that mixes API keys for Claude and Gemini with the sanctioned OpenAI and xAI subscription routes, tracks spend per provider and task, and stays compliant as provider policies change. No examined front-end markets this as a core feature.
- **Opportunity 4: a small-business "chief of staff" scope.** A narrow, opinionated set of integrations done well (email, calendar, CRM, invoicing, messaging) instead of thousands of unvetted skills. Lindy is the closest commercial option, at $50–$200/month and closed-source.
- **Build versus fork:**
  - If forking, the MIT-licensed bases are LibreChat (multi-user, MCP, agents, ClickHouse-backed), AnythingLLM (local-first agents and RAG), OpenClaw or Hermes (messaging channels and an always-on runtime, but with heavy security debt and unwieldy backlogs), and nanobot or picoclaw (small enough to audit).
  - Open WebUI and LobeHub are fine for personal use but restrictive for a rebranded product. Cherry Studio and Khoj (AGPL) and Chatbox (GPL) impose copyleft.
  - A pragmatic path is to adopt LibreChat or Open WebUI as the chat UI for personal use, run a hardened, minimal custom agent runtime behind it over MCP, and put the original engineering into security, memory and cost brokering.

### Gaps
- No independent survey or market data was found quantifying demand for a security-first or provider-neutral personal agent.
- No 2026 comparison of MCP implementation quality across the front-ends (native versus proxy, OAuth support, Apps/UI support) was found beyond Cherry Studio's listing.
- Mobile and voice parity across the open-source front-ends (native iOS/Android apps versus PWA, real-time voice) could not be verified and is likely a gap worth checking before deciding.
