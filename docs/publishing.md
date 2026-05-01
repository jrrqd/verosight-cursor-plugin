# Publishing to the Cursor Marketplace

This guide walks you through the process of submitting the Verosight plugin to the Cursor Marketplace.

## Prerequisites

- A public GitHub repository with this plugin structure
- A valid Verosight account and API key (for testing)
- Node.js 18+ installed (for the validation script)

## Step 1: Update Plugin Metadata

Before publishing, make sure all metadata is correct:

### 1.1 Update Marketplace Manifest

Edit `.cursor-plugin/marketplace.json`:

```json
{
  "name": "your-marketplace-name",
  "owner": {
    "name": "Your Name or Org"
  },
  "plugins": [
    {
      "name": "verosight",
      "source": "./plugins/verosight",
      "description": "Your plugin description for the marketplace."
    }
  ]
}
```

- `name`: Your marketplace identifier (kebab-case)
- `owner.name`: Your name or company name
- `plugins[].name`: Must match `plugin.json` name exactly
- `plugins[].source`: Relative path from repo root to plugin folder
- `plugins[].description`: Short description shown in the marketplace

### 1.2 Update Plugin Manifest

Edit `plugins/verosight/.cursor-plugin/plugin.json`:

```json
{
  "name": "verosight",
  "displayName": "Verosight — Social Intelligence",
  "version": "0.1.0",
  "description": "Your detailed description here.",
  "author": {
    "name": "Your Name",
    "email": "your@email.com"
  },
  "license": "MIT",
  "keywords": ["relevant", "keywords", "here"],
  "logo": "assets/logo.svg"
}
```

### 1.3 Update Plugin README

Edit `plugins/verosight/README.md` with accurate, compelling description.

### 1.4 Add a LICENSE file

```bash
echo "MIT License" > LICENSE
echo "Copyright (c) 2026 Volantis Technology" >> LICENSE
echo "" >> LICENSE
echo "Permission is hereby granted, free of charge, to any person obtaining a copy..." >> LICENSE
```

## Step 2: Validate the Plugin

Run the validation script to catch any errors:

```bash
node scripts/validate-template.mjs
```

Fix any errors reported. The script checks:
- All required manifest files exist
- Plugin names are valid (kebab-case)
- Frontmatter is present and complete in all rules, skills, agents, and commands
- Referenced paths (logos, hooks, MCP servers) exist

## Step 3: Build the MCP Server

```bash
cd plugins/verosight/scripts/verosight-mcp-server
npm install
npm run build
```

Commit the built `dist/` folder so users don't need to rebuild.

## Step 4: Create a GitHub Repository

1. Create a new public GitHub repository
2. Push this plugin code to the repository
3. Make sure the repo is public and the structure is complete

Recommended repo name: `verosight-cursor-plugin`

## Step 5: Test the Plugin Locally

Before submitting, test that Cursor can load the plugin:

1. Open Cursor Settings → Plugins
2. Click "Install from folder" or equivalent
3. Point to the `plugins/verosight` directory
4. Verify the plugin loads without errors

Test the MCP server:
```bash
VEROSIGHT_API_KEY=your_key node plugins/verosight/scripts/verosight-mcp-server/dist/index.js
```

## Step 6: Submit to Cursor

Submit your repository to the Cursor team via email or Slack:

**Email:** `kniparko@anysphere.com`
**Slack:** Cursor's plugin channel (if you have access)

Email template:
```
Subject: Verosight — Social Intelligence Plugin for Cursor Marketplace

Hi,

I'd like to submit the Verosight plugin for the Cursor Marketplace.

Repository: https://github.com/[username]/[repo-name]
Plugin name: verosight
Description: AI-powered social intelligence for Cursor. Monitor profiles, analyze sentiment, track campaigns, and get AI-driven recommendations from X, Instagram, TikTok, YouTube, and more.

Key features:
- Sentiment analysis for any topic, brand, or person
- Profile monitoring across 5+ platforms
- Campaign performance analytics
- Trending topic discovery
- AI-powered campaign recommendations
- Interactive conversational interface

The plugin includes an MCP server, custom agents, skills, and commands.

Please let me know if you need any additional information.

Thanks!
```

## Step 7: Respond to Feedback

The Cursor team may request changes before approval. Common requests:
- Fix specific validation errors
- Update descriptions or screenshots
- Adjust behavior to match Cursor conventions

## Step 8: Get Published! 🎉

Once approved, your plugin appears in the Cursor Marketplace and users can install it with one click.

---

## Troubleshooting

### Validation fails with "missing frontmatter"
Make sure all `.md` and `.mdc` files in `rules/`, `agents/`, and `commands/` start with:
```yaml
---
name: your-component-name
description: Your component description
---
```

### MCP server not loading
- Verify `VEROSIGHT_API_KEY` is set in your environment
- Check that `dist/index.js` exists (run `npm run build`)
- Test manually: `node dist/index.js`

### Logo not showing in marketplace
- Logo must be a `.svg` file at `assets/logo.svg`
- Path in `plugin.json` must be relative: `assets/logo.svg`
- SVG must be valid and render properly in dark mode

---

Good luck with the submission! 🚀