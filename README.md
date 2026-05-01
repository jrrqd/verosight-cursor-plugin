![Verosight Logo](./plugins/verosight/assets/logo.jpg)

# Verosight Plugin for Cursor

**A Cursor Marketplace plugin providing AI-powered social intelligence directly in your IDE.**

> Built with ❤️ by [Volantis Technology](https://volantis.io) · [verosight.com](https://verosight.com)

---

## 🎯 What is this?

The Verosight plugin brings real-time social media intelligence to Cursor. Monitor profiles, analyze sentiment, track campaigns, discover trends, and get AI-powered recommendations — without leaving your IDE.

## ✨ Features

| Feature | Description |
|---------|-------------|
| **Sentiment Analysis** | Analyze how the internet feels about any topic, brand, or person |
| **Profile Monitoring** | Track any public profile across X, Instagram, TikTok, YouTube, Threads |
| **Campaign Analytics** | Measure engagement, reach, and impact of social campaigns |
| **Trending Discovery** | Find what's gaining traction by platform and category |
| **Semantic Search** | Find posts and profiles by meaning, not just keywords |
| **AI Recommendations** | Get actionable suggestions on what to build based on real data |
| **Report Generation** | Export structured intelligence reports in markdown or CSV |

## 🚀 Getting Started

### Prerequisites

- [Cursor](https://cursor.sh) (latest version)
- [Node.js](https://nodejs.org) 18+ (for the MCP server)
- A Verosight API key ([get one here](https://verosight.com))

### Installation

1. **Clone this repository:**
   ```bash
   git clone https://github.com/[your-username]/verosight-cursor-plugin.git
   ```

2. **Set your API key:**
   ```bash
   export VEROSIGHT_API_KEY=your_verosight_api_key
   ```

3. **Build the MCP server:**
   ```bash
   cd plugins/verosight/scripts/verosight-mcp-server
   npm install
   npm run build
   ```

4. **Load in Cursor:**
   - Open Cursor Settings → Plugins
   - Point to the `plugins/verosight` folder, or submit to the Cursor Marketplace

### Publishing to Cursor Marketplace

1. Use the template to create your own repository
2. Update marketplace and plugin manifests (see docs below)
3. Validate: `node scripts/validate-template.mjs`
4. Submit to Cursor team: `kniparko@anysphere.com`

---

## 📁 Repository Structure

```
├── .cursor-plugin/
│   └── marketplace.json    ← Marketplace registration
├── plugins/
│   └── verosight/
│       ├── .cursor-plugin/
│       │   └── plugin.json ← Plugin manifest
│       ├── rules/           ← Always-active rules
│       ├── skills/          ← Skill definitions
│       ├── agents/          ← AI agent personas
│       ├── commands/        ← User-invokable commands
│       ├── hooks/           ← Event hooks
│       ├── scripts/         ← MCP server & utilities
│       ├── assets/          ← Logo & media
│       └── README.md        ← Plugin README
├── docs/
│   ├── add-a-plugin.md      ← How to add plugins to this repo
│   └── publishing.md        ← Cursor Marketplace submission guide
├── scripts/
│   └── validate-template.mjs ← Validation script
└── README.md                ← This file
```

---

## 🧩 Components Overview

### Rules
Context files that are always active when the plugin is installed. Provide plugin awareness and output formatting standards.

- `verosight-plugin.mdc` — Plugin capabilities overview
- `report-format.mdc` — Markdown report formatting standards

### Skills
Specialized instruction sets that activate when relevant tasks are detected.

- `verosight-intelligence/` — Core social data fetching skill
- `report-builder/` — Report compilation and formatting skill

### Agents
AI personas that can be invoked for specific roles.

- `verosight-concierge.md` — Friendly guide for interactive exploration
- `data-advisor.md` — Strategic advisor for product/content recommendations

### Commands
User-invokable actions with step-by-step workflows.

- `analyze.md` — Topic/brand sentiment and volume analysis
- `track-profile.md` — Profile monitoring setup
- `campaign-check.md` — Campaign performance analysis
- `generate-report.md` — Structured intelligence report builder

### MCP Server
Node.js server that exposes Verosight API as callable tools.

---

## 📖 Documentation

- [Adding a Plugin](./docs/add-a-plugin.md) — How to add more plugins to this repo
- [Publishing Guide](./docs/publishing.md) — How to submit to the Cursor Marketplace

---

## 🔧 Development

### Validate Plugin Structure

```bash
node scripts/validate-template.mjs
```

### Build MCP Server

```bash
cd plugins/verosight/scripts/verosight-mcp-server
npm install
npm run build
```

### Test MCP Server

```bash
VEROSIGHT_API_KEY=your_key node dist/index.js
```

---

## 🤝 Contributing

Contributions are welcome! Please read the Cursor plugin documentation and ensure `validate-template.mjs` passes before submitting PRs.

---

## 📄 License

MIT

---

**Built with ❤️ by [Volantis Technology](https://volantis.io)**