# Social Platform APIs for a Personal AI Hub: What a Solo Founder Can and Cannot Do (as of October 2026)

> Method note for the report writer: WebFetch could not resolve any host in this session, so the notes below come from web-search result summaries. Snippets cannot always be traced to one URL, so where a fact was summarized across several results, the most likely source is cited and the attribution is flagged. Official docs (developers.facebook.com, learn.microsoft.com, docs.x.com, developers.google.com, support.google.com, developers.tiktok.com, core.telegram.org, support.discord.com) are cited wherever they surfaced. Vendor blogs are labeled as such. Several of the vendor blogs (Blotato, Ayrshare, Zernio, OpenTweet, Postproxy, Upload-Post, Bundle.social, Postiz) sell competing products.

---

## Overall: per-platform capability picture for a solo founder's AI hub

### Takeaway
On every major network, official API access is built for **business and professional surfaces**: Company Pages, Facebook Pages, Instagram professional accounts, YouTube channels, business messaging, and bots. It is not built for automating a personal account's private feed, inbox, or social graph. The safe pattern is to **post and schedule through official APIs, either directly or through an aggregator, and to read and reply only where an official messaging or comment API exists**. Scraping or browser-automating personal accounts (LinkedIn, personal WhatsApp, Discord user accounts) breaks the platforms' terms and risks bans.

### Cited Findings
- LinkedIn: members can post to their own profile through the `w_member_social` scope. Reading your own posts (`r_member_social`) is limited to select developers. Page management through the Community Management API is open only to registered legal organizations with commercial use cases. — [OpenTweet (vendor)](https://opentweet.io/answers/is-the-linkedin-api-free); [LinkedIn/Microsoft Learn: Community Management overview](https://learn.microsoft.com/en-us/linkedin/marketing/community-management/community-management-overview?view=li-lms-2026-04)
- Instagram: only Business and Creator (professional) accounts can publish through the API. The Instagram API with Instagram Login removes the requirement for a linked Facebook Page. — [Meta: Instagram content publishing](https://developers.facebook.com/documentation/instagram-platform/content-publishing); [Meta blog, Sept 4 2024](https://developers.facebook.com/blog/post/2024/09/04/update-on-instagram-basic-display-api)
- X: pay-per-use (prepaid credits) became the default in February 2026. The free tier is effectively gone except for "for-good public utility" apps. — [X Developers announcement](https://devcommunity.x.com/t/announcing-the-launch-of-x-api-pay-per-use-pricing/256476); [@XDevelopers post](https://x.com/XDevelopers/status/2019881225587167406)
- WhatsApp Business Platform terms have barred general-purpose AI assistants since January 15, 2026. Customer-service AI is still allowed. — [respond.io](https://respond.io/blog/whatsapp-general-purpose-chatbots-ban); [Yahoo Tech](https://tech.yahoo.com/ai/meta-ai/articles/whatssapp-changes-terms-bar-general-141214399.html)
- Telegram Business lets a bot read and reply in a user's **personal** chats with the user's consent, through the Business Connections API (Bot API 7.2). — [Telegram Bot API](https://core.telegram.org/Bots/api); [grammY docs](https://grammy.dev/advanced/business)
- Discord forbids automating normal user accounts ("self-bots"). Only bot accounts created through the developer portal are allowed. — [Discord Support](https://support.discord.com/hc/articles/115002192352)

### Inferences
Summary matrix. "Official" means through the platform's own API. Risk ratings are mine, based on the cited sections below.

| Platform | Post / schedule | Read own feed or timeline | Comments | DMs | Analytics | Gate / cost | Unofficial-automation risk |
|---|---|---|---|---|---|---|---|
| LinkedIn personal | Yes, self-serve `w_member_social` (text, images, video, articles) | No (r_member_social is restricted) | Can comment and like as the member (w_member_social). Reading is restricted | **No API** | Very limited | Free, self-serve. Tokens need manual re-auth (about 60 days) | **High**: User Agreement 8.2 bans bots, scrapers, and extensions. Restrictions are common |
| LinkedIn Company Page | Yes, Community Management API | Page posts, yes | Yes (read and reply) | No (Page messaging not in the API) | Yes (page and post stats) | Must be a legal organization; Dev tier, then Standard tier review with a screencast | n/a |
| Instagram (professional) | Yes, 100 posts per 24h (docs conflict: 50) | Own media, yes | Yes (read, reply, hide) | Yes, inside a 24h window (7 days with the human-agent tag) | Yes (insights) | Meta App Review plus Business Verification for production | Personal accounts: **no API** since Dec 4 2024 |
| Facebook Page | Yes (`pages_manage_posts`) | Page feed, yes | Yes | Messenger, 24h window | Yes | App Review plus Business Verification for Advanced Access | Personal profile automation: not available (see Gaps) |
| X | Yes, about $0.015/post ($0.20 with a link) | Yes, about $0.005/post read | Yes (replies are posts) | Yes, paid per call | Yes | Prepaid credits; no free tier | Scraping/automation outside the API violates the terms |
| Threads | Yes, 250 posts and 1,000 replies per 24h | Yes | Yes (reply management, approvals) | Not found | Yes (insights, follower demographics) | Meta app; free | Low on the official API |
| YouTube | Yes (uploads) | Own channel, yes | Yes | n/a | Yes (Analytics API) | Free, 10,000 units/day. **Audit needed or uploads stay private** | n/a |
| TikTok | Yes (Content Posting API) | Limited (Display API) | Via Business API / partners | Business Messaging API (no EEA/CH/UK; user must start the chat) | Yes | **Audit needed or posts are SELF_ONLY**; max 5 users/24h unaudited | n/a |
| WhatsApp | Templates (paid per message) | n/a | n/a | Yes, Cloud API; free-form inside a 24h window | n/a | Per-message pricing since July 1 2025; **general-purpose AI bots banned** | Personal-number automation (Baileys, whatsapp-web.js): **high ban risk** |
| Telegram | Bot posts to channels and groups | Bot sees chats it is in | n/a | Bots, plus Business-connected bots on the personal account | Limited | Free; 30 msg/s broadcast | MTProto user-bots: see Gaps |
| Discord | Bot posts | Bot sees servers it is in | n/a | Bot DMs | Limited | Free | **Self-bots banned** |
| Gmail | Send via `gmail.send` (sensitive scope, no CASA) | Read needs a restricted scope plus CASA if data hits your servers | n/a | n/a | n/a | 500/day consumer, 2,000/day Workspace | Bulk-sender rules (SPF, DKIM, DMARC, one-click unsubscribe, spam rate under 0.3%) |

- **Personal use shortcut:** a solo founder building a hub **only for their own accounts** can usually stay in "development/standard access" modes, because they are both developer and user. This applies to Meta (as an app admin or tester), Google (an unverified "Testing" app with yourself as test user, or an "Internal" app on Workspace), and LinkedIn self-serve. The exceptions are TikTok and YouTube, where unaudited apps can only publish private posts. An aggregator such as Ayrshare, Zernio, Buffer, or Postiz-cloud sidesteps that problem because it has already passed those audits.

### Gaps
- No primary docs could be fetched directly, so the numbers come from search summaries. Exact rate cards (X credits, WhatsApp per-country prices) should be re-checked in each platform's console.
- A Facebook personal-profile publishing ban (the `publish_actions` removal in 2018) and the Facebook Groups API deprecation (2024) are widely known but were **not verified** in this session's sources.

---

## LinkedIn: personal profile vs Company Page, readable data, and the risk of unofficial tools

### Takeaway
LinkedIn's official API lets an individual **post, comment, and like as themselves** through the self-serve "Share on LinkedIn" / `w_member_social` scope. It does **not** let them read their feed, messages, or connections. Company Page management needs the Community Management API, which is restricted to registered organizations and has a two-tier review. Unofficial tools (cookie-session APIs such as Unipile, browser-extension or cloud outreach tools) violate User Agreement section 8.2 and carry a real but poorly quantified restriction risk. In March 2026 LinkedIn moved against HeyReach.

### Cited Findings
**Personal profile (self-serve)**
- `w_member_social` lets an app "post, comment and like posts on behalf of an authenticated member." — [Microsoft Learn: network update social actions](https://learn.microsoft.com/en-us/linkedin/marketing/community-management/shares/network-update-social-actions?view=li-lms-2025-04)
- `w_member_social` is self-serve: add it in the Developer Portal, no review. `r_member_social` (reading a member's posts) is "granted to select developers only," so a personal app can usually write posts but not fetch post history. — [OpenTweet (vendor), Sept 2026](https://opentweet.io/answers/is-the-linkedin-api-free)
- **Conflict:** a 2026 DEV.to guide says `w_member_social` needs partner verification. It appears generic or outdated next to the self-serve claim above. — [DEV Community](https://dev.to/preecha/how-to-use-linkedin-api-complete-professional-network-integration-guide-2026-4oek)
- Programmatic refresh tokens are "only for a limited set of approved partners," so self-serve apps generally make the member sign in again when the token expires. — [OpenTweet (vendor)](https://opentweet.io/answers/is-the-linkedin-api-free)
- Versioning: a self-serve app posted successfully with API version `202608` in September 2026, and version `202510` was sunset on October 15, 2026. — [OpenTweet (vendor)](https://opentweet.io/answers/linkedin-api-403-on-rest-posts). New versions ship monthly and each is supported for at least one year. — [outx.ai](https://www.outx.ai/blog/linkedin-api-guide)
- Connections: LinkedIn's 2015 change closed most endpoints to non-partners. The old v1 Connections API needed `r_1st_connections`. Community wrappers list connections retrieval, people search, and group posting as unavailable to non-partners. These sources are from about 2015–2016. — [LinkedIn v1 Connections API doc](https://developer.linkedin.com/docs/v1/people/connections-api); [Rlinkedin (GitHub)](https://github.com/sjcctv/Rlinkedin)

**EU/EEA data portability route (DMA)**
- The Member Data Portability APIs are available only to members whose profile location is in the EU/EEA or Switzerland. Others get errors. There are two variants: a "Member" product for your own app, and a "3rd Party" product that needs member consent. Creating the app requires a LinkedIn Company Page. — [LinkedIn Help: Member portability APIs](https://www.linkedin.com/help/linkedin/answer/a6214075); [Microsoft Learn: Member Data Portability (Member)](https://learn.microsoft.com/en-us/linkedin/dma/member-data-portability/member-data-portability-member)
- The Member Snapshot API returns a point-in-time snapshot across about 17 domains: profile, positions, education, skills, and others. The changelog API only covers events from the past 28 days. — [Nicolas de Ville notes](https://notes.nicolasdeville.com/api/linkedin-dma-api/); [Microsoft Learn: DMA](https://learn.microsoft.com/en-us/linkedin/dma)
- Messages are covered by a separate Compliance Events API for **regulated** members, which archives activity for up to 30 days. This is not the DMA product. — [Discourse integrations forum](https://integrations.discourse.group/t/getting-started-with-linkedin-member-data-portablity-apis/641)

**Company Page (Community Management API)**
- "Our Community Management APIs are only available to registered legal organizations for commercial use cases only." The Development-tier review checks the use case, business email, organization identity, website and domain, and whether the app is verified by the organization's LinkedIn Page. — [Microsoft Learn: Community Management overview](https://learn.microsoft.com/en-us/linkedin/marketing/community-management/community-management-overview?view=li-lms-2026-04)
- Development-tier limits: 500 calls per app and 100 per member per 24h; BATCH_GET blocked; social-action webhooks disabled. You must reach Standard tier within 12 months or access is removed. — [Microsoft Learn: Community Management App Review](https://learn.microsoft.com/en-us/linkedin/marketing/community-management-app-review?view=li-lms-2026-03); [Microsoft Learn: Increasing Access](https://learn.microsoft.com/en-us/linkedin/marketing/increasing-access?view=li-lms-2026-10)
- Standard tier requires an access form, a high-resolution downloadable screencast (the full OAuth flow, a user posting, how comments and reactions are displayed), and test credentials. The Community Management API must be the **only** product on its developer app. A rejected app cannot reapply; you create a new one. — [Microsoft Learn: Community Management App Review](https://learn.microsoft.com/en-us/linkedin/marketing/community-management-app-review?view=li-lms-2026-03)
- A developer on Microsoft Q&A reported an access request sitting at "Review in progress" for a month. — [Microsoft Q&A](https://learn.microsoft.com/en-us/answers/questions/5896383/my-demand-still-is-on-review-in-progress-since-a-m)

**Terms of service and unofficial tools**
- LinkedIn Help: LinkedIn "doesn't allow the use of any third-party software, including crawlers, bots, browser plug-ins, or browser extensions that scrape, modify the appearance of, or automate activity on LinkedIn's website," citing User Agreement section 8.2. Those prohibitions cover scraping, bots or unauthorized automated methods, overlays, and circumventing access controls. — [LinkedIn Help: Prohibited software and extensions](https://www.linkedin.com/help/linkedin/answer/a1341387)
- One analysis argues that section 8.2 targets specific mechanisms (scraping, circumventing access controls, "bots or other unauthorized automated methods") rather than the word "automation." — [contentin.io (vendor), July 2026](https://contentin.io/blog/linkedin-mcp-terms-of-service/)
- Detection: per court filings in hiQ v. LinkedIn, LinkedIn runs "Quicksand," which detects non-human activity, and "Sentinel," which throttles or blocks suspicious IPs. — [hiQ v. LinkedIn, 9th Cir. 2019 (PDF)](https://www.fr.com/uploads/4878-hiq-labs-inc-v-linkedin-corp-ninth-circuit-september-9-2019.pdf)
- HeyReach: LinkedIn removed HeyReach's company page on March 25, 2026 and restricted the personal profiles of its CEO, CTO, CRO and CMO without notice. HeyReach's CEO said there was "zero impact on customer automations." — [Overloop](https://overloop.com/blog/heyreach-review); [Valley](https://joinvalley.co/blog/linkedin-automation-safety-2026). LinkedIn gave no public reason, and some coverage traces back to competitor analysis rather than an official LinkedIn statement. — [SocialPilot](https://www.socialpilot.co/de/linkedin-automation-tools)
- A "40% of accounts using flagged tools restricted in Q1 2026" statistic circulates in vendor blogs. PhantomBuster notes "no primary source or methodology has been published" for it. — [PhantomBuster (vendor)](https://phantombuster.com/blog/tools/heyreach-alternative-linkedin-automation/)
- Practitioner guidance rates cloud tools with dedicated IPs (Expandi, Dripify, Waalaxy, Linked Helper), used within limits, as low-to-medium risk, and extensions doing high-volume outreach as high risk. It suggests about 100 connection requests per week as a ceiling. — [SocialPilot](https://www.socialpilot.co/de/linkedin-automation-tools)
- Unipile describes itself as "an independent technical intermediary," **not a LinkedIn partner**. It connects accounts by credential login, which creates a new session visible in LinkedIn's "Active sessions," or by sharing browser cookies (`li_at`, `li_a`), with an extension sending cookies, user agent, and IP to a backend at intervals. — [Unipile docs: link accounts](https://developer.unipile.com/v2.0/docs/linkedin-link-accounts); [Unipile: LinkedIn API documentation](https://www.unipile.com/linkedin-api-documentation-integration-with-unipile/)
- A competitor (GetSales) claims multi-session access "triggers up to 70%" of restrictions, citing unnamed "industry reports." This is unverified. — [GetSales (vendor)](https://getsales.io/blog/single-session-protection-for-linkedin-accounts-explained/)
- MCP: as of September 2026, LinkedIn publishes no MCP server and no official connector for Claude. Third-party LinkedIn MCP servers mostly rely on unofficial access. — [contentin.io](https://contentin.io/blog/best-linkedin-mcp-server/); [usecarly](https://www.usecarly.com/blog/linkedin-mcp/); [The Ad Spend (no official LinkedIn Ads MCP, July 2026)](https://theadspend.com/blog/linkedin-ads-mcp)

### Inferences
- For a "Jarvis" hub, the official LinkedIn integration amounts to **draft, approve, then publish posts as me (and comment or like)**, plus Company Page posting and engagement once Community Management access is granted. Any hub feature that reads the LinkedIn inbox, connections, or feed for a personal account (outside the EU/EEA DMA route) has to be unofficial. That puts the founder's most valuable professional asset at risk.
- An incorporated solo founder can apply for Community Management API access for their own Page. Expect weeks of review, a mandatory screencast, and a separate developer app used only for that product. An aggregator that already holds the access (Ayrshare, Zernio, Buffer) is usually faster for Page posting.
- Unipile-style APIs are technically "unofficial sessions" of the member's account. The ToS risk falls on the member's account, not on the vendor.

### Gaps
- No primary LinkedIn source on the current status of a Messaging API for third parties; my understanding is that it is partner-only or closed.
- No independent data on Unipile restriction rates.
- One vendor-affiliated blog claimed LinkedIn removed Apollo, Seamless.ai, Evaboot, LGM and HeyReach within a 12-month window. The exact source page could not be pinned down, so treat it as unverified.
- The exact current text of section 8.2 could not be fetched. Secondary sources paraphrase it differently.

---

## Instagram and Facebook (Meta Graph API / Instagram API with Instagram Login)

### Takeaway
Only Instagram **professional** (Business or Creator) accounts can be automated through official APIs, now without needing a Facebook Page. They can publish (up to 100 API posts per rolling 24h according to the current docs page; another reference page still says 50), manage comments, and handle DMs inside the 24-hour messaging window. Personal Instagram accounts lost all API access when the Basic Display API shut down on December 4, 2024. Facebook automation is limited to Pages. Publishing to Pages you don't manage needs Advanced Access through App Review plus Business Verification.

### Cited Findings
- Meta: Instagram accounts are limited to **100 API-published posts within a 24-hour moving period**. Carousels count as one post. Usage can be checked at `GET /<IG_ID>/content_publishing_limit`. — [Meta: Content publishing](https://developers.facebook.com/documentation/instagram-platform/content-publishing)
- **Conflict:** Meta's `content_publishing_limit` reference still shows `quota_total: 50`, `quota_duration: 86400`. Older guides cite 25 per 24h, which looks outdated. — [Meta reference: content_publishing_limit](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/content_publishing_limit); [Ayrshare (25/day, older)](https://www.ayrshare.com/solutions/instagram-graph-api-error-9-the-25-post-daily-limit-how-to-fix-it/)
- A separate Graph API call-rate budget can throttle requests even when publishing quota remains. — [Bundle.social (vendor), Aug 2026](https://bundle.social/blog/instagram-api-rate-limits)
- Only Business and Creator accounts can publish through the API, and "Instagram API with Instagram Login" removes the Facebook Page requirement. — [Meta: content publishing](https://developers.facebook.com/documentation/instagram-platform/content-publishing); [Meta developer blog, Sept 4 2024](https://developers.facebook.com/blog/post/2024/09/04/update-on-instagram-basic-display-api)
- The Basic Display API (the only API for personal accounts) returns errors for all requests from **December 4, 2024**. Meta "discontinued API support for non-Business/Creator accounts." — [Meta developer blog](https://developers.facebook.com/blog/post/2024/09/04/update-on-instagram-basic-display-api); [Zapier Help](https://help.zapier.com/hc/en-us/articles/32429170578317-Instagram-app-deprecation-on-Dec-4-2024). Conflict: a vendor (Smash Balloon) says the new API supports personal accounts. Meta's own blog points to professional accounts only. — [Smash Balloon](https://smashballoon.com/instagram-is-shutting-down-basic-display-api-continue-displaying-instagram-feeds-on-your-site/)
- Messaging: apps may reply within the 24-hour window after a user's message. The **Human Agent** tag allows a manual human reply within **7 days**. Apps using the Instagram Messaging APIs must provide an escalation path to a human agent. — [Meta: IG Messaging API (Instagram Login)](https://developers.facebook.com/docs/instagram-platform/instagram-api-with-instagram-login/messaging-api); [Meta: Messenger send messages](https://developers.facebook.com/docs/messenger-platform/send-messages); [Meta: Messenger Platform and IG Messaging policy](https://developers.facebook.com/documentation/business-messaging/messenger-platform/policy)
- The message tags `CONFIRMED_EVENT_UPDATE`, `ACCOUNT_UPDATE`, and `POST_PURCHASE_UPDATE` are no longer available as of **February 10, 2026**. — [Meta: Instagram Messaging overview](https://developers.facebook.com/documentation/business-messaging/instagram-messaging/overview); a third party says Meta has rejected update tags since April 27, 2026 (unconfirmed). — [Inro glossary](https://www.inro.social/glossary/24-hour-messaging-window)
- Permission for DMs under Instagram Login: `instagram_business_manage_messages` ("receive and respond to direct messages"). The older Facebook-Login flow uses `instagram_manage_messages`. — [Chatwoot app-review guide](https://developers.chatwoot.com/self-hosted/instagram-app-review); [Meta: IG Messaging overview](https://developers.facebook.com/docs/instagram-messaging/overview)
- Facebook Pages: `pages_manage_posts` needs **Advanced Access** to publish to Pages the developer doesn't own or manage. Standard Access works while you test with Pages your own test users administer. Advanced Access requires a verified business, mandatory since February 2023. Dependencies are `pages_show_list` and `pages_read_engagement`. Reviewers want a screencast of the real publish flow. Multi-permission reviews can take 6–8 weeks. — [Bundle.social (vendor), Aug 2026](https://bundle.social/blog/facebook-api-permissions); [Postproxy](https://postproxy.dev/blog/facebook-graph-api-posting-guide/)
- Meta's Access Verification doc lists `pages_manage_posts` among permissions needing Tech Provider verification when *other businesses* use the app. This is separate from App Review. — [Meta: Access verification](https://developers.facebook.com/documentation/development/release/access-verification.md)
- Page Public Content Access requires business verification. — [Meta: Page Public Content Access](https://developers.facebook.com/documentation/development/features-reference/page-public-content-access)
- MCP: Meta shipped an official **Ads** MCP server (hosted at `mcp.facebook.com/ads`, 29 tools) on April 29, 2026. Every write is created paused until a human activates it. No official Meta MCP for organic Facebook or Instagram posting was found. — [AdMake MCP matrix (vendor)](https://admakeai.com/connect)

### Inferences
- A founder who switches their Instagram to a Creator or Business account (free, a few taps) can have the hub publish reels, carousels, and stories, reply to comments, and handle DMs inside the 24h/7-day window. A hub used only by the founder (who is the app admin) can usually stay in Standard/Development access without full App Review. App Review and Business Verification become necessary when other people's accounts are connected.
- Proactive DM outreach (cold DMs) to people who haven't messaged first is **not** possible through the official API because of the 24-hour window.

### Gaps
- Could not confirm whether the 100-post figure has replaced the 50 shown on the reference page. Check the live `content_publishing_limit` response.
- Facebook personal-profile posting (no API since 2018) and the Groups API deprecation (2024) were not confirmed from this session's sources.
- Instagram Graph API hourly call limits (for example "200 calls/hour" vendor claims) were not confirmed officially.

---

## X (Twitter) API: tiers and pricing in 2026

### Takeaway
Since February 2026, X's default is **pay-per-use with prepaid credits**. There is no general free tier; free access remains only for "for-good public utility" apps. Legacy Basic ($200/mo) and Pro ($5,000/mo) subscribers were moved to pay-per-use during 2026. Indicative rates: about **$0.015 per post created** (about $0.20 for a post containing a URL, after an April 2026 change), **$0.005 per post read**, and **$0.010 per user or profile lookup**. X also launched an official MCP server, XMCP, in mid-2026.

### Cited Findings
- February 2026: X launched pay-per-use pricing. Free API access continues only for "for-good Public Utility apps." Recently active legacy Free users moved to pay-per-use with a one-time **$10 voucher**. — [@XDevelopers](https://x.com/XDevelopers/status/2019881225587167406); [X Developers: launch announcement](https://devcommunity.x.com/t/announcing-the-launch-of-x-api-pay-per-use-pricing/256476); [MediaNama, Feb 2026](https://www.medianama.com/2026/02/223-x-developer-api-pricing-pay-per-use-model/); [Roboin](https://roboin.io/article/en/2026/02/08/x-transitions-api-to-pay-per-use-model-ending-free-plan/)
- The docs.x.com introduction describes "pay-per-usage pricing" with no subscriptions. — [docs.x.com: X API introduction](https://docs.x.com/x-api/introduction)
- Legacy **Basic** plans (monthly and annual) are deprecated, with automatic migration to pay-per-use: $200 initial credit, auto-recharge of $200 when the balance drops below $10, and a $400 spend cap per billing cycle. Legacy **Pro**: $5,000 initial credit, auto-recharge below $250, and a $10,000 cap. The notices give cutover dates of June 1 and September 1, 2026. — [X Developers: Basic → PPU](https://devcommunity.x.com/t/important-update-legacy-x-api-basic-plans-are-moving-to-pay-per-use-ppu/266305); [X Developers: Pro → PPU](https://devcommunity.x.com/t/important-update-legacy-x-api-pro-plans-are-moving-to-pay-per-use-ppu/273255)
- **Conflict:** a docs.x.com changelog entry (undated in the results) says Basic and Pro "remain available" with an opt-in to PPU. This conflicts with the deprecation notices. — [docs.x.com changelog](https://docs.x.com/changelog)
- Pilot-era rates: $0.005 per post fetched, $0.01 per user fetched, $0.01 per request for creating posts or media. — [X Developers: PPU pilot](https://devcommunity.x.com/t/announcing-the-x-api-pay-per-use-pricing-pilot/250253)
- Current rates as reported by most third parties: **$0.015 per post**, **$0.20 per post with a link**, **$0.005 per read**, **$0.010 per user or profile lookup**. — [Outstand](https://www.outstand.so/blog/x-api-pricing); [Postproxy](https://postproxy.dev/blog/x-api-pricing-2026/); [Upload-Post (April 2026 change: plain post $0.01 → $0.015; post with URL $0.01 → $0.20)](https://www.upload-post.com/x-api-pricing/). Outlier: Zernio lists post creation at about $0.010. — [Zernio](https://zernio.com/blog/twitter-api-pricing)
- The monthly read cap is disputed: 2M vs 3M post reads per month. — [SocialCrawl](https://www.socialcrawl.dev/blog/x-twitter-api-2026); [Postproxy](https://postproxy.dev/blog/x-api-pricing-2026/)
- Reading user profiles, DMs, or follow relationships is reported at $0.010 per resource. No confirmed per-message price was found for **sending** DMs. — [Upload-Post](https://www.upload-post.com/x-api-pricing/); [Elfsight](https://elfsight.com/blog/how-to-get-x-twitter-api-key-in-2026)
- A single source reports one-time starter credits since October 2026: $20 for saving a first card, plus a match of the first auto-recharge up to $50. This is unconfirmed. — [Outstand](https://www.outstand.so/blog/x-api-pricing)
- Third-party resellers (for example GetXAPI) sell per-call access at about $0.001–$0.002. These are **not** official X rates. — [GetXAPI](https://www.getxapi.com/pay-per-use-pricing)
- **XMCP:** X released its official MCP server on June 30, 2026, hosted at `api.x.com/mcp`. It covers posts, search, and users, and excludes the Ads API. — [OpenTweet (vendor)](https://opentweet.io/blog/xmcp-x-official-mcp-server-guide); [AdMake (vendor)](https://admakeai.com/connect); [NoobClaw](https://noobclaw.com/blog/x-mcp-server-what-it-does/)

### Inferences
- For a solo founder posting about 3 times a day without links (about 90 posts/month, roughly $1.35) and reading a few thousand posts and mentions a month (3,000 reads, about $15), X API cost is modest. Link posts at $0.20 each make link-heavy scheduling noticeably more expensive. A common workaround is putting links in a reply, but whether replies count as posts at the same rate is unverified.
- XMCP gives a ToS-compliant agent connector, billed against the same pay-per-use credits (assumed, unverified).

### Gaps
- Could not view the live Developer Console rate card. Confirm the post, link-post, DM-send, and read-cap figures there.
- Whether reply posts and quote posts are billed the same as original posts is unconfirmed.

---

## Threads API

### Takeaway
Threads has a free, official Meta API for publishing (250 posts and 1,000 replies per rolling 24h per profile), reply management (including reply approvals since February 2026), keyword and tag search, mention and reply webhooks, and insights. It is one of the most permissive mainstream APIs for a personal brand. No DM API was found.

### Cited Findings
- Limits: **250 API-published posts per rolling 24h** per profile (carousels count as one). **1,000 replies per 24h**. Usage is visible at `GET /{threads-user-id}/threads_publishing_limit`, which needs `threads_basic`, `threads_content_publish`, and `threads_manage_replies`. — [Meta: Threads overview](https://developers.facebook.com/documentation/threads/overview)
- Vendor-reported additional caps: 100 deletions and 500 location searches per 24h. Unverified. — [Blotato](https://www.blotato.com/blog/threads-api-pricing)
- 2026 changelog: Jan 20 keyword/tag search filter by author; Jan 26 reply and mention webhooks return `is_verified` and `profile_picture_url`; Jan 30 profiles without a linked Instagram get `followers_count` and `follower_demographics`; Feb 2026 reply approvals, pending-reply management, and GIF publishing; Mar 25 cross-share to an Instagram Story (`threads_share_to_instagram`); Apr 21 Threads ads with page-backed accounts; Aug 12 `token_type` added to the short-lived token response. — [Meta: Threads changelog](https://developers.facebook.com/documentation/threads/changelog); [Meta blog: What's new in the Threads API, Apr 14 2026](https://developers.facebook.com/blog/post/2026/04/14/whats-new-in-the-threads-api/)

### Inferences
- Threads works for a personal profile (it is not restricted to business accounts the way Instagram is). This is an inference: no professional-account requirement appeared in the sources.

### Gaps
- No information on a Threads DM API. Treat it as unavailable until confirmed.

---

## YouTube Data API (quota units and audit)

### Takeaway
YouTube's API is free with a **default 10,000 units/day per project** (reset at midnight Pacific). Sources conflict on the cost of a video upload: 1,600 units historically, reportedly cut to about 100 units on December 4, 2025. The bigger gate is that **uploads from unverified API projects created after July 28, 2020 are locked to private** until the project passes a compliance audit.

### Cited Findings
- Default quota: 10,000 units/day. Google's quota page lists `videos.insert` as the most expensive method at **1,600 units**. — [Google: determine quota cost](https://developers.google.com/youtube/v3/determine_quota_cost)
- **Conflict:** Several 2026 guides cite a Google revision-history entry (December 4, 2025) that cut `videos.insert` from about 1,600 to about 100 units, raising free uploads to about 100/day. One search summary also reports the Google `videos.insert` doc listing 100 units. — [Blotato](https://www.blotato.com/blog/youtube-api-pricing); [Phyllo](https://www.getphyllo.com/post/is-the-youtube-api-free-in-2026-quota-limits-costs-when-to-pay); [Google: videos.insert (developers.google.cn mirror)](https://developers.google.cn/youtube/v3/docs/videos/insert). Others still list 1,600. — [OutlierKit](https://outlierkit.com/resources/youtube-api-quota/)
- Quota resets at midnight Pacific Time. — [OutlierKit](https://outlierkit.com/resources/youtube-api-quota/)
- "All videos uploaded via the videos.insert endpoint from unverified API projects created after 28 July 2020 will be restricted to private viewing mode." Lifting this requires an audit for ToS compliance. — [Google: videos.insert](https://developers.google.cn/youtube/v3/docs/videos/insert)
- Vendor notes: the audit takes a few weeks; an app left in OAuth "Testing" has refresh tokens that expire after 7 days and is limited to 100 test users. — [RapidDev](https://rapidevelopers.com/api-automations/how-to-automate-youtube-video-uploads-using-the-api); [Ayrshare (vendor)](https://www.ayrshare.com/solutions/google-api-error-403-unverified-app-how-to-fix-the-audit-pipeline/)

### Inferences
- A solo founder can build their own uploader, but public uploads need the YouTube API audit. Otherwise they upload as private and flip visibility manually in Studio (an inference that a manual change works; unverified). Going through an audited aggregator avoids this.
- The 7-day refresh-token expiry for Testing-mode OAuth apps also affects Gmail and other Google integrations in a personal hub. Moving the OAuth app to "In production" (with verification as required) or using an Internal Workspace app avoids weekly re-auth.

### Gaps
- Quota costs for comments (`commentThreads.insert`) and other write methods were not verified this session.
- The 1,600 vs 100 unit conflict for `videos.insert` is unresolved. Check the live quota calculator.

---

## TikTok (Content Posting API, audit, comments and DMs)

### Takeaway
TikTok's Content Posting API lets apps upload drafts or post directly. **Unaudited clients can only post with SELF_ONLY (private) visibility, to at most 5 users per 24h**, and the API returns success even though posts are private. Lifting this requires a TikTok audit, which third parties report takes weeks with frequent rejections. DMs exist only through the Business Messaging API, which does not allow business-initiated chats and is unavailable in the EEA, Switzerland, and the UK.

### Cited Findings
- "All content posted by unaudited clients will be restricted to private viewing mode." Unaudited clients posting to non-private accounts get the error `unaudited_client_can_only_post_to_private_accounts`. The doc was last updated August 4, 2026. — [TikTok: Direct Post API reference](https://developers.tiktok.com/docs/en/content-posting-api-reference-direct-post)
- Content Sharing Guidelines: unaudited clients are capped at **5 users posting per 24h** and SELF_ONLY visibility only. Audited and unaudited clients both have per-creator and per-account daily posting caps. — [TikTok: Content Sharing Guidelines](https://developers.tiktok.com/docs/en/content-sharing-guidelines)
- In the unaudited state, the integration "returns success on every call," but posts are visible only to the creator. — [Bundle.social (vendor), Aug 2026](https://bundle.social/blog/tiktok-api-approval)
- Audit timing of about 2–4 weeks with frequent rejections, per secondary sources only. — [Vorp Labs](https://vorplabs.com/agent-tools/tiktok-content-posting-api)
- TikTok API for Business includes a **Business Messaging API** (send and receive DMs, automated replies). — [TikTok Ads Help: About API for Business](https://ads.tiktok.com/help/article?aid=11971). It needs a TikTok Business account and the Messaging API product enabled. — [MyAlice](https://docs.myalice.ai/release-log/tiktok-channel-integration)
- The Business Messaging API does **not** permit business-initiated conversations. Comment-to-DM triggers exist only in a limited rollout (reportedly Vietnam, Thailand, Indonesia). EEA, Swiss, and UK accounts reportedly cannot use the DM API. — [CreatorFlow (vendor), Sept 2026](https://creatorflow.so/blog/tiktok-comment-to-dm/); [InstantDM (vendor), Aug 2026](https://instantdm.com/blog/tiktok-comment-to-dm)
- Comment management through the TikTok API is offered by aggregators such as Ayrshare (since 2023). — [Ayrshare](https://www.ayrshare.com/blog/introducing-tiktok-direct-publishing-analytics-and-commenting/)

### Inferences
- For a solo founder, TikTok is the strongest case for **using an audited aggregator** rather than a self-built app. Passing the audit for a single-user app is effortful and often rejected.

### Gaps
- No official TikTok documentation was retrieved for comment endpoints or their scopes, or for the current audit timeline.

---

## WhatsApp Business Platform (pricing, templates, AI policy, unofficial automation)

### Takeaway
The official WhatsApp Cloud API charges **per delivered template message** (Marketing, Utility, Authentication; rates by recipient country) since July 1, 2025. Non-template replies inside a user-opened 24-hour customer-service window are free. Since **January 15, 2026, Meta's terms bar general-purpose AI assistants** from the Business API; customer-service and business-task bots are still allowed. "Coexistence" (since May 2025) lets one number run both the WhatsApp Business app and the API. Automating a **personal** WhatsApp number with reverse-engineered libraries (Baileys, whatsapp-web.js) breaks the ToS and risks bans.

### Cited Findings
- Meta moved from conversation-based to **per-message** pricing on **July 1, 2025**. Charges apply when a template message is delivered. "All non-template messages are free" but can only be sent inside an open customer-service window. Rates vary by template category and recipient country code. Utility templates sent inside an open service window are free. Messages, including templates, are free for 72 hours inside a free entry-point window (for example, click-to-WhatsApp ads). — [Meta: WhatsApp pricing](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing); [Meta: pricing (docs path)](https://developers.facebook.com/docs/whatsapp/pricing)
- The latest official page shows rate cards effective **April 1, 2026**; older versions cited October 1, 2025. — [Meta: WhatsApp pricing](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing)
- Example India rates from a reseller: Marketing ₹0.86, Utility and Authentication ₹0.13 per message, Service free. These may be outdated. — [MyOperator](https://support.myoperator.com/portal/en/kb/articles/whatsapp-has-shifted-to-per-message-pricing-effective-july-1-2025-based-on-message-categories-and-your-recipient-s-country-in-india-there-are-three-paid-categories)
- **AI chatbot policy:** the Business API terms prohibit AI model providers from distributing general-purpose assistants on WhatsApp. This applied to new users from October 15, 2025 and to existing users from **January 15, 2026**. Meta says businesses using AI for customer service (retailers, travel agents) are not affected, and Meta reserves the right to decide what counts as a "primary use case." — [respond.io](https://respond.io/blog/whatsapp-general-purpose-chatbots-ban); [Gulf News](https://gulfnews.com/technology/no-more-chatgpt-and-perplexity-on-whatsapp-meta-bans-major-ai-chatbots-from-2026-1.500316016); [Yahoo Tech](https://tech.yahoo.com/ai/meta-ai/articles/whatssapp-changes-terms-bar-general-141214399.html); [Dataslayer](https://www.dataslayer.ai/blog/meta-bans-general-purpose-ai-chatbots-on-whatsapp-business)
- **Coexistence:** the WhatsApp Business app and Cloud API can share one number. Launched May 6, 2025, it needs app version 2.24.17 or newer. — [Cliengo guide (ES)](https://guiawabusiness.cliengo.com/coexistence); [WATI](https://www.wati.io/en/blog/use-whatsapp-business-app-and-api-together/); [Telnyx release notes](https://telnyx.com/release-notes/whatsapp-coexistence)
- **Unofficial clients:** Baileys reverse-engineers the WhatsApp Web protocol and "could break at any time." The WAeys port warns that use "may violate WhatsApp's Terms of Service and lead to account bans." — [WAeys (GitHub)](https://github.com/toZyn/WAeys); [Zen van Riel](https://zenvanriel.com/ai-engineer-blog/openclaw-whatsapp-risks-engineers-guide/)
- Supply-chain risk: an "anti-ban" npm package, `lotusbail`, was confirmed to exfiltrate WhatsApp session credentials and messages. — [baileys-antiban README](https://github.com/kobie3717/baileys-antiban)
- OpenWA (built on whatsapp-web.js and Baileys) points regulated deployments to the official Cloud API. — [OpenWA release notes](https://newreleases.io/project/github/rmyndharis/OpenWA/release/v0.10.2)

### Inferences
- A founder's hub **can** use the official Cloud API for business messaging: customer replies inside the 24h window (free) and paid templates for notifications and marketing to opted-in contacts. It **cannot** officially automate the founder's personal WhatsApp chats. The Business API's AI policy also means a "general assistant you chat with over WhatsApp" is a policy risk if the AI assistant is the primary use case. A founder using the API to talk to their own hub sits in a grey zone. This is an inference: the policy targets AI providers distributing assistants, and enforcement on single-user internal use is undocumented.
- For "talk to my AI hub from my phone," Telegram (or a dedicated app) is the policy-safe alternative.

### Gaps
- Two unconfirmed vendor claims surfaced in coexistence-related results without a pinned source: coexistence throughput is lower (about 20 msg/s vs 80 on a standalone API number) and is unavailable in the EU and UK; and service messages inside the 24h window might become billable from October 1, 2026. Another vendor (ChatDaddy) says service replies stay free in 2026. — [ChatDaddy](https://chatdaddy.tech/blog/whatsapp-api-integration-guide). **Verify against Meta's live pricing page.**
- No data on how Meta has enforced the general-purpose AI ban since January 2026.

---

## Telegram Bot API

### Takeaway
Telegram is the most automation-friendly messaging platform. The Bot API is free. A bot can run channels and groups, and through **Telegram Business "connected bots"** it can read and reply in the user's **personal** chats with explicit consent. Bot API 7.2 added this, and it is reported as no longer requiring Premium from May 2026. Broadcast limits are about 30 messages/second (1/second per chat, 20/minute per group). Paid broadcasts go up to 1,000/second.

### Cited Findings
- Bot limits: avoid more than one message per second in a single chat; no more than **20 messages per minute in a group**; about **30 messages/second** for bulk sends. **Paid broadcasts** raise this to **1,000 msg/s**, charged at 0.1 Stars per message above the free 30/s, only for successfully delivered messages. — [Telegram Bots FAQ](https://core.telegram.org/bots/faq); [Telegram Bot API](https://core.telegram.org/bots/api)
- **Conflict:** paid-broadcast eligibility is 100,000 Stars balance plus 100,000 MAU per the FAQ and Developer ToS, but 10,000 Stars per the newer Bot API docs. — [Bots FAQ](https://core.telegram.org/bots/faq); [Bot Developer ToS](https://telegram.org/tos/bot-developers); [Bot API](https://core.telegram.org/bots/api)
- The Developer ToS bars using increased limits to spam or harass users. — [Telegram Bot Developer ToS](https://telegram.org/tos/bot-developers)
- Bot API 7.2 added "Integration with Business Accounts; Working on Behalf of Business Accounts." — [Telegram Bot API](https://core.telegram.org/Bots/api)
- Setup: enable Business Mode in BotFather, then add the bot under Settings > Telegram Business > ChatBots. The user can limit which chats it can access. The bot can only reply on the user's behalf in chats active in the last 24 hours. — [SendPulse](https://sendpulse.com/knowledge-base/chatbot/telegram/telegram-business); [grammY: Business](https://grammy.dev/advanced/business)
- From **May 8, 2026**, connecting business bots to personal accounts reportedly no longer requires Telegram Premium. This is per a vendor, unconfirmed by Telegram. — [SendPulse](https://sendpulse.com/en/knowledge-base/chatbot/telegram/telegram-business)
- 2026 reporting describes "Secretary Mode," which lets developers connect their own agents to users' personal accounts using the Business Connections API. — [Pasquale Pillitteri (ES)](https://pasqualepillitteri.it/es/news/3227/telegram-secretary-mode-bots-responden-usuario-2026)
- Telegram documents AI features for bots. — [Telegram: AI features for bots](https://core.telegram.org/api/bots/ai)

### Inferences
- Telegram is the best fit for a Jarvis-style hub's **mobile command channel**: chat with your own bot, plus a business-connected bot triaging your personal Telegram DMs. All of it is official and free.

### Gaps
- No source this session covered the ToS status of MTProto "userbots" (Telethon/Pyrogram logged in as a user account) or their ban risk.

---

## Discord bots

### Takeaway
Discord fully supports **bot accounts** through its official API: posting, reading messages in servers the bot is in, DMs, and slash commands. **Self-bots** (automating your own user account) are forbidden and can lead to account termination.

### Cited Findings
- "Automating normal user accounts (generally called 'self-bots') outside of the OAuth2/bot API is forbidden, and can result in an account termination if found." — [Discord Support: self-bots](https://support.discord.com/hc/articles/115002192352)
- Self-bots "are and have always been a violation of our API Terms of Use," and Discord has detection methods. — [Discord Support: scraping](https://support.discord.com/hc/en-us/articles/360039598252)

### Inferences
- A hub can run a bot in the founder's own server or community for posting announcements, moderating, and answering. It cannot read the founder's personal DMs or other servers through their user account.

### Gaps
- Nothing found this session on Discord "user-installable apps" (apps a user installs to their account and uses across DMs and servers), or on Discord API rate-limit specifics.

---

## Unified social-media APIs and schedulers (Ayrshare, Zernio/Late, Buffer, Hootsuite, Postiz, Mixpost)

### Takeaway
Unified posting APIs are the practical shortcut for a solo founder. They hold the audited and approved apps for TikTok, YouTube, Meta, and LinkedIn Pages, so you don't have to pass each review yourself. The main options in 2026 are Ayrshare (mature, $149+/month), Zernio (formerly Late/getlate.dev; free for 1–2 accounts, cheap per account), Buffer (a new public API plus MCP server in May 2026, with a free tier), and self-hostable open-source Postiz and Mixpost. Self-hosting means **you** must register your own developer apps on each platform and pass the audits.

### Cited Findings
- **Ayrshare:** Premium $149/month (1 profile), Launch $299/month (10), Business $599/month (30), custom Enterprise. Extra Business-plan profiles cost $8.99/month each. Billed per social profile, with a 1-month free trial. It is credited with a history API, a validation API, and maturity. — [Ayrshare vs Zernio (Ayrshare page)](https://www.ayrshare.com/compare/ayrshare-vs-zernio/); [Blotato (vendor)](https://www.blotato.com/blog/ayrshare-alternatives); [Postiz comparison](https://postiz.com/compare/ayrshare/zernio)
- **Zernio (formerly Late):** getlate.dev permanently redirects to zernio.com (as of September 2026). API routes, parameters, schemas, keys, and pricing were reportedly unchanged, and the old SDK and CLI keep working for at least 6 months. It covers 15–16 networks (counts differ). — [EveryDev](https://www.everydev.ai/tools/zernio); [Ryan Doser review](https://ryandoser.com/zernio-review/); [OpenTweet vs Zernio](https://opentweet.io/vs/zernio)
- Zernio pricing: free for 1–2 accounts, then graduated per-account pricing ($6 each for accounts 3–10, $3 for 11–100, $1 for 101–2,000). X API calls carry pass-through charges. A different source describes a $19/month "Build" plan, so the sources conflict. A Trustpilot reviewer complained of "drastically altered pricing" after the rebrand. — [Ayrshare vs Zernio](https://www.ayrshare.com/compare/ayrshare-vs-zernio/); [Blotato](https://www.blotato.com/blog/zernio-vs-ayrshare); [Trustpilot](https://dk.trustpilot.com/review/zernio.com)
- **Buffer:** launched a public API, an MCP server, and a CLI on about May 26–27, 2026, on every plan including Free, and is listed in Claude's connector directory. — [Socialync blog](https://www.socialync.io/blog/best-social-media-mcp-servers-2026). The free plan connects up to 3 channels, with API access of 1 key and 3,000 requests/month. Paid plans have 3/5 keys and 7,500/15,000 requests/month. — [Toolradar](https://toolradar.com/tools/buffer-mcp/pricing); [Visualping Buffer pricing tracker](https://visualping.io/pages/buffer-pricing-alerts-4896317). **Conflict:** a Socialync page also says "As of 2026, Buffer has no native MCP server," contradicting its own blog. — [Socialync: Buffer MCP](https://www.socialync.io/mcp-server/buffer)
- **Postiz:** open source and self-hostable, with a public API, webhooks, and MCP. Self-hosting includes "every platform, the API, MCP, AI generation." Reportedly AGPL-licensed (mentioned only in a Blotato headline). — [Postiz vs Mixpost (Postiz page)](https://postiz.com/compare/postiz/mixpost); [Blotato: Mixpost vs Postiz](https://www.blotato.com/blog/mixpost-vs-postiz)
- **Mixpost:** one-time licensing. Lite is free (MIT, limited destinations). Pro is $299 one-time (all platforms, API, MCP, AI assistant, approvals, white label). Enterprise is $1,199. — [Blotato: Mixpost vs Postiz](https://www.blotato.com/blog/mixpost-vs-postiz); [Postiz comparison](https://postiz.com/compare/postiz/mixpost)
- Other API-first options named in 2026 comparisons: Postproxy, Upload-Post, PostPeer, Bundle.social, Blotato. These comparisons are written by competing vendors. — [Postproxy comparison](https://postproxy.dev/blog/best-social-media-scheduling-apis-compared/); [Upload-Post comparison, July 2026](https://www.upload-post.com/best-social-media-apis)

### Inferences
- These aggregators use the platforms' **official** APIs. That is why their limits mirror the platforms' (TikTok audits, Instagram 24h caps, LinkedIn personal posting only through `w_member_social`), and why none of them can read LinkedIn DMs. Vendors offering LinkedIn inbox access (Unipile and similar) do so through unofficial sessions.
- Suggested picks for a solo founder: **Buffer** (free tier plus an official MCP for Claude, low cost) or **Zernio** (free for 1–2 accounts, API-first) for quick wins. **Postiz self-hosted** for full control, which means doing the platform app registrations and audits yourself. **Ayrshare** is mature but priced for agencies and SaaS builders.

### Gaps
- No Hootsuite developer-API access requirements or pricing were found.
- Buffer's API scope (which networks, whether comments and analytics are included) was not verified from Buffer's own docs.
- Postiz's cloud pricing and official license were not confirmed from the project's own site.

---

## Official MCP servers and connectors

### Takeaway
As of October 2026, official first-party MCP servers exist for **X (XMCP, June 2026)**, **Meta Ads (April 2026; ads only, not organic posting)**, and **Buffer (May 2026)**. Google's `google/mcp` repo includes open-source, self-hosted Workspace (Gmail, Calendar, Docs) servers. Google-managed remote endpoints cover Cloud products, not Gmail. LinkedIn has **no** official MCP. Postiz and Mixpost Pro ship MCP for self-hosters.

### Cited Findings
- **X XMCP:** released June 30, 2026, at `api.x.com/mcp`. Covers posts, search, and users; excludes the Ads API. — [OpenTweet](https://opentweet.io/blog/xmcp-x-official-mcp-server-guide); [AdMake](https://admakeai.com/connect); [NoobClaw](https://noobclaw.com/blog/x-mcp-server-what-it-does/)
- **Meta Ads MCP:** shipped April 29, 2026, hosted at `mcp.facebook.com/ads` with 29 tools and read/write access. Writes are created paused. No official Meta MCP for organic Facebook or Instagram was found. — [AdMake](https://admakeai.com/connect)
- **Buffer MCP:** launched alongside its public API in May 2026, on all plans, and listed in Claude's connector directory. — [Socialync](https://www.socialync.io/blog/best-social-media-mcp-servers-2026)
- **LinkedIn:** "publishes no MCP server of its own and no official connector for Claude or ChatGPT" (as of September 2026). Third-party LinkedIn MCPs carry ToS risk. — [contentin.io](https://contentin.io/blog/best-linkedin-mcp-server/); [Sprites.ai](https://www.sprites.ai/blog/linkedin-mcp); [usecarly](https://www.usecarly.com/blog/linkedin-mcp/)
- **Google:** the `google/mcp` repository lists Google-managed **remote** MCP servers for Cloud products (BigQuery, Firestore, Spanner, GKE, and others) and lists Google Workspace (Docs, Sheets, Slides, Calendar, Gmail) under **open-source** servers that you run locally or deploy yourself. — [mcpservers.org mirror of google/mcp](https://mcpservers.org/servers/google/mcp)
- **Postiz / Mixpost:** both include MCP (Mixpost in the Pro edition). — [Blotato: Mixpost vs Postiz](https://www.blotato.com/blog/mixpost-vs-postiz)

### Inferences
- A Claude-based hub can get compliant social posting today through Buffer's MCP (multi-network) and XMCP (X), plus a self-hosted Postiz MCP. LinkedIn personal posting would go through Buffer or Postiz (both use `w_member_social`) rather than a LinkedIn-native MCP.

### Gaps
- None of the MCP launch dates were confirmed from first-party pages (X, Meta, Buffer). All came from vendor blogs.
- Nothing was found on official MCP servers from TikTok, YouTube, Telegram, Discord, or WhatsApp.

---

## Gmail / Google Workspace for email outreach (OAuth verification, CASA, sending limits, bulk-sender rules)

### Takeaway
To **send** email from a hub, use the `gmail.send` scope. It is "sensitive," so it needs standard OAuth app verification (about 10 business days) but **no** third-party security assessment. **Reading** mail (`gmail.readonly`, `gmail.modify`, full `mail.google.com`) uses restricted scopes. If that data is stored on or passes through your servers, you need an annual **CASA** assessment, which costs from about $500–$1,000/year on self-serve labs up to $15k–$75k on legacy tracks and takes about 6 weeks. Sending caps are about 500 recipients/day for consumer Gmail and 2,000 messages/day for Workspace. Bulk senders (5,000+ per day to Gmail, Yahoo, or Outlook consumer addresses) must authenticate with SPF, DKIM, and DMARC, offer one-click unsubscribe, and keep spam complaints under 0.3% (target 0.1%). Microsoft has enforced this since May 5, 2025.

### Cited Findings
**OAuth scopes and verification**
- `gmail.send` is a **sensitive** scope. Projects requesting only sensitive scopes do not need a third-party security assessment. Sensitive scope verification is listed at about 10 business days. — [Google: Choose Gmail API scopes](https://developers.google.com/workspace/gmail/api/auth/scopes); [Google Cloud FAQ](https://support.google.com/cloud/answer/13463817?hl=en)
- `gmail.readonly` (and other read or modify scopes) are **restricted**: "If you store or transmit restricted scope data on servers, then you need to complete a security assessment." Apps accessing restricted data from or through a third-party server must undergo an **annual** security assessment by a Google-approved assessor. Google estimates about 6 weeks for restricted scope verification. — [Google: Restricted scope verification](https://developers.google.com/identity/protocols/oauth2/production-readiness/restricted-scope-verification); [Google Cloud FAQ](https://support.google.com/cloud/answer/13463817?hl=en)
- Minimum-scope policy: if the app only needs to compose and send, `gmail.send` is sufficient. Using the broad `https://mail.google.com/` scope only for SMTP sending violates the minimum scope policy. — [Google Cloud: Requesting minimum scopes](https://support.google.com/cloud/answer/13807380?hl=en)
- CASA costs as reported: about $500/year; about $540–$1k/year through self-serve labs vs $15k–$75k on the legacy track; one developer reported $540 and 1 month for Tier 2. Timeline 2–8 weeks. Recertification at least every 12 months. — [Unipile (vendor)](https://www.unipile.com/integrating-google-oauth-2-0-user-authentication-into-your-app/); [Indie Hackers (MailNotes)](https://www.indiehackers.com/product/mailnotes); [Nylas](https://developer.nylas.com/docs/cookbook/use-cases/build/google-oauth-scopes/); [Truto](https://www.truto.one/google/)
- Shared, pre-verified OAuth apps from vendors avoid your own CASA, but if Google suspends the shared app, every customer loses access. — [Truto](https://www.truto.one/google/)

**Sending limits**
- Google Workspace: **2,000 messages/day** per user (rolling 24h), 1,500 for mail merge, 500 for trial accounts. 10,000 total recipients/day, 3,000 external recipients/day, 2,000 external unique recipients. Gmail API messages are capped at **500 recipients per message**. Cc and Bcc count. After a limit is hit, users can't send for up to 24h. SMTP relay allows up to 10,000/day per user. "Limits can change without notice." — [Google Workspace Admin Help: Gmail sending limits](https://support.google.com/a/answer/166852?hl=en)
- Consumer Gmail: about **500 per day** (third-party sources). Blocks can occur well below the caps for new domains or high bounce and complaint rates. — [Reply.io](https://reply.io/blog/gmail-sending-limits/); [Woodpecker](https://woodpecker.co/blog/email-sending-limits/)

**Bulk sender rules**
- Google and Yahoo, from **February 1, 2024**: bulk senders (more than 5,000 messages a day to a provider's consumer addresses) must have SPF, DKIM, and DMARC, offer one-click unsubscribe with removal within 2 days, and keep the spam complaint rate below **0.3%** (Google's target is 0.1%). Yahoo doesn't precisely define "bulk." — [Google: Email sender guidelines](https://support.google.com/mail/answer/81126?hl=en); [Google: Sender guidelines FAQ](https://support.google.com/a/answer/14229414); [Sender.net](https://www.sender.net/blog/new-google-rules-for-bulk-email-senders/); [Courier](https://www.courier.com/blog/email-sender-requirements)
- Microsoft: from **May 5, 2025**, bulk-sender requirements are enforced for consumer Outlook.com, Hotmail, and Live addresses. Non-compliant mail is rejected with `550 5.7.515`. Microsoft publishes no spam-rate ceiling. — [Warmy](https://www.warmy.io/guides/google-yahoo-sender-requirements/); [Mailrelay](https://mailrelay.com/en/?p=84886) (vendor guides; attribution among them approximate)
- Gmail now returns permanent `5.7.x` SMTP errors for non-compliant bulk mail. One vendor dates a switch to 550 rejections to November 2025 (single source). — [PowerDMARC (NL)](https://powerdmarc.com/nl/bulk-email-sender-requirements/)

### Inferences
- For a solo founder's own hub (single user), the simplest compliant setup is a Google Cloud OAuth app used only by the founder. On Workspace, mark it "Internal," which skips verification and CASA for internal users (inference: the Internal user type is commonly exempt, but this was not verified this session). Use `gmail.send` for outreach and read scopes only if the hub runs locally or is internal.
- Cold outreach from a personal Gmail or Workspace mailbox should stay far below 500/2,000 per day and use a separate, warmed outreach domain with SPF, DKIM, and DMARC. At outreach volumes, deliverability rules (complaint rate) bind well before Google's hard caps.

### Gaps
- The Gmail API's own per-user quota units were not retrieved.
- Whether "Internal" Workspace apps and personal "Testing" apps are exempt from CASA was not confirmed from Google docs this session.
- Microsoft's own announcement of the May 5, 2025 enforcement was not retrieved directly; the date is cited from vendor guides.
