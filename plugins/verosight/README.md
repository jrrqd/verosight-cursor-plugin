# Verosight — Social Intelligence Plugin for Cursor

> AI-powered social intelligence, right inside your IDE.

**Verosight** connects Cursor to real-time social media data from X, Instagram, TikTok, YouTube, Threads, and news portals. Track profiles, analyze sentiment, monitor campaigns, discover trends, and get AI-driven recommendations — all through natural conversation.

---

## ✨ Features

### 🔍 Sentiment Analysis
Understand how the internet feels about any topic, brand, person, or event. Sentiment scores, volume breakdowns, and theme extraction — instantly.

### 📊 Profile Monitoring
Track any public profile across platforms. Follower trends, engagement rates, top posts, and account health scores — updated automatically.

### 📈 Campaign Analytics
Measure the real-world performance of your social campaigns. See engagement, reach, sentiment, and top-performing content — benchmarked against category averages.

### 🔥 Trending Topics
Discover what's gaining traction across platforms and categories. Powered by real-time vector search — not just hashtag counts.

### 💡 AI Recommendations
Not sure what to build? Tell Verosight your goal — we'll analyze the social landscape and give you specific, data-backed recommendations.

### 📋 Report Generation
Generate structured intelligence reports — quick summaries, full analyses, or comparison reports. Export to CSV or copy as markdown.

---

## 🚀 Quick Start

### 1. Install the Plugin

Download this repository and place it in Cursor's plugin directory, or submit it to the Cursor Marketplace for one-click installation.

### 2. Get Your Verosight API Key

Sign up at [verosight.com](https://verosight.com) to get your API key. The free tier includes limited daily requests.

### 3. Configure Your API Key

Set the `VEROSIGHT_API_KEY` environment variable in your Cursor settings:

```bash
export VEROSIGHT_API_KEY=your_api_key_here
```

Or pass it directly when starting Cursor:
```bash
VEROSIGHT_API_KEY=your_key cursor
```

### 4. Start Using

Invoke Verosight commands in Cursor:

```
/analyze         — Analyze a topic, brand, or competitor
/track-profile   — Set up ongoing profile monitoring
/campaign-check  — Measure campaign performance
/generate-report — Create a structured intelligence report
```

Or activate the concierge agent for guided, conversational exploration:
```
@verosight-concierge
```

---

## 📁 Plugin Structure

```
plugins/verosight/
├── .cursor-plugin/
│   └── plugin.json         ← Plugin manifest
├── rules/
│   ├── verosight-plugin.mdc   ← Always-active plugin context
│   └── report-format.mdc      ← Output formatting rules
├── skills/
│   ├── verosight-intelligence/  ← Core data fetching skill
│   └── report-builder/         ← Report formatting skill
├── agents/
│   ├── verosight-concierge.md  ← Conversational guide
│   └── data-advisor.md         ← Strategic recommendations
├── commands/
│   ├── analyze.md          ← Topic/brand analysis
│   ├── track-profile.md    ← Profile monitoring setup
│   ├── campaign-check.md   ← Campaign performance
│   └── generate-report.md  ← Report generation
├── mcp.json                ← MCP server configuration
├── hooks/
│   └── hooks.json          ← Event hooks
├── scripts/
│   ├── verosight-mcp-server/  ← Node.js MCP server
│   │   ├── src/index.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   └── onActivate.sh       ← Activation hook
└── assets/
    └── logo.jpg            ← Plugin marketplace icon
```

---

## 🛠️ MCP Tools

The plugin exposes these tools via the Verosight MCP server:

| Tool | Description |
|------|-------------|
| `verosight_sentiment` | Analyze sentiment for any topic/keyword |
| `verosight_semantic_search` | Natural language post/profile search |
| `verosight_track_profile` | Set up profile monitoring |
| `verosight_account_overview` | Get detailed account metrics |
| `verosight_post_analytics` | Campaign/content engagement data |
| `verosight_trending_topics` | Discover trending topics |
| `verosight_suggest_campaign` | AI-powered campaign recommendations |
| `verosight_export_data` | Export data as CSV |
| `verosight_health_check` | Verify API connectivity |

---

## 🧩 Interactive Workflow

The plugin is designed to be conversational:

1. **You invoke a command** (e.g., `/analyze`)
2. **The concierge agent asks questions** to understand your exact goal
3. **MCP tools fetch data** from the Verosight API
4. **Results are formatted** using the report-builder skill
5. **You get suggestions** on what to do next

Example:
```
You: /track-profile
Concierge: Which platform? And do you know the handle, or should I search?
You: Search for Indonesian tech influencers on X
Concierge: Found 3 matching profiles. Which one should I track?
You: The second one
Concierge: ✅ Monitoring set up for @username. I'll send you daily updates.
```

---

## 🔒 Privacy & Limits

- Only public profiles and posts are accessible
- Private accounts are flagged and skipped
- API rate limits apply (based on your Verosight plan)
- Your API key is stored locally and never shared

---

## 📦 Building the MCP Server

```bash
cd plugins/verosight/scripts/verosight-mcp-server
npm install
npm run build
```

The compiled output goes to `dist/`. Point `mcp.json` to `dist/index.js`.

---

## 🚢 Publishing to Cursor Marketplace

1. Fork this repository using the template
2. Update `.cursor-plugin/marketplace.json` with your details
3. Update `plugins/verosight/.cursor-plugin/plugin.json`
4. Run `node scripts/validate-template.mjs` to check for errors
5. Submit the repo URL to the Cursor team: `kniparko@anysphere.com`

---

## 📄 License

MIT — see LICENSE file.

---

**Verosight** — *Social intelligence for the curious builder.*
[verosight.com](https://verosight.com)