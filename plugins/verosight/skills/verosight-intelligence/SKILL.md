---
name: verosight-intelligence
description: Master skill for Verosight social intelligence. Use this when the user wants to query social data, monitor profiles, analyze sentiment, track campaigns, or get AI-driven insights from Verosight. Supports X, Instagram, TikTok, YouTube, Threads, and news portals.
---

# Verosight Intelligence

## Overview

Verosight is an AI-first social intelligence API. This skill provides a complete interface to Verosight's data from within Cursor. It is conversational and interactive — ask questions, explore data, and get actionable insights.

## Available Capabilities

### 1. Sentiment Analysis
Analyze sentiment for any topic, brand, person, or keyword.

**How to use:**
1. Ask the user what topic/brand/person they want to analyze
2. Ask which platforms to cover (X, Instagram, TikTok, YouTube, news, all)
3. Ask what time range (last 7 days, 30 days, 90 days)
4. Call `verosight_sentiment` with the query, sources, and days
5. Present the result with sentiment indicator (🟢/🟡/🔴), score, breakdown by platform, and key themes

**Follow-up questions to ask:**
- "Do you want to compare this to a competitor?"
- "Should I break this down by platform?"
- "Want to see the underlying posts driving this sentiment?"

### 2. Profile Monitoring
Track public profiles across platforms. Auto-collects posts, comments, and interactions.

**How to use:**
1. Ask the user for the profile they want to track (handle, name, or description)
2. Offer pre-defined categories:
   - 🐦 X influencer (verified, high-follower accounts)
   - 📸 Instagram brand (business/consumer brands)
   - 🎵 TikTok creator (content creators)
   - ▶️ YouTube channel (channels with regular uploads)
   - 📰 News portal (media outlets, journalists)
   - 🔍 Custom (user describes in their own words)
3. For custom, use `verosight_semantic_search` to find matching profiles
4. Call `verosight_track_profile` to set up monitoring
5. Present overview: follower count, posting frequency, engagement rate, recent posts summary

**Pre-defined profile templates:**
- X influencer: 10K+ followers, verified, active in last 30 days
- Instagram brand: 1K+ followers, business account, regular content
- TikTok creator: 5K+ followers, consistent posting schedule
- YouTube channel: 1K+ subscribers, active uploads
- News portal: established media outlet or journalist

### 3. Campaign Analytics
Measure social campaign performance.

**How to use:**
1. Ask the user to describe their campaign (product launch, event, brand awareness, competitor response)
2. Ask for the campaign name/hashtag/keywords
3. Ask which platforms to analyze
4. Call `verosight_post_analytics` to get engagement metrics
5. Present: reach, impressions, engagement rate, top posts, sentiment during campaign window

**Campaign types:**
- Product launch — track hashtag performance, brand mentions, sentiment lift
- Event — track mentions before/during/after, sentiment by phase
- Brand awareness — track profile growth, engagement rate trends
- Competitor response — track share of voice, sentiment comparison

### 4. Trending Topics
Discover what's gaining traction.

**How to use:**
1. Ask the user what category or platform they're interested in
2. Call `verosight_trending_topics` with the category
3. Present top 10 trending topics with volume, velocity, and sentiment

**Categories:** technology, politics, entertainment, sports, business, crypto, ai, lifestyle, all

### 5. Semantic Search
Find posts and profiles by meaning, not just keywords. Powered by vector search.

**How to use:**
1. Ask the user what they're looking for in natural language
2. Call `verosight_semantic_search` with the query
3. Present matching posts/profiles with relevance scores, platform, and date

### 6. AI Recommendations
Get AI-generated suggestions on what to build based on social data.

**How to use:**
1. Ask the user about their goal: "What do you want to build or improve?"
2. Based on the goal, gather relevant context (target audience, platform, budget)
3. Call `verosight_suggest_campaign` with the context
4. Present: content ideas, posting strategy, platform recommendations, expected engagement

**Goal types:**
- Build audience — "How do I grow my following on X?"
- Launch product — "How do I create buzz for my new product?"
- Monitor brand — "How do I track my brand's reputation online?"
- Competitor analysis — "What is my competitor doing that I should do too?"
- Content strategy — "What content should I create this week?"

### 7. Report Generation
Generate structured intelligence reports.

**How to use:**
1. Ask the user what scope they want: quick summary, full report, or comparison
2. Gather the relevant data using the tools above
3. Call `verosight_export_data` or compile manually
4. Use report-builder skill to format the output

**Report types:**
- Quick summary: 1 paragraph + key metrics + top 3 insights
- Full report: all data sections + charts (as markdown tables) + recommendations
- Comparison: side-by-side metrics for 2+ profiles/campaigns

## Interactive Flow

This skill is conversational. Follow this flow:

```
Step 1: Greet and identify goal
  → "Hi! I'm connected to Verosight — I can help you track social profiles, 
     analyze sentiment, monitor campaigns, or discover trends. What would 
     you like to explore?"

Step 2: Ask clarifying questions
  → Based on the goal, ask 2-3 questions to narrow scope
  → Platform, timeframe, specific profiles/campaigns

Step 3: Fetch data
  → Call the appropriate MCP tool(s)

Step 4: Present results
  → Format using report-format rules
  → Include key insights + next step suggestions

Step 5: Offer follow-ups
  → "Would you like to compare this to something else?"
  → "Should I set up monitoring for this profile?"
  → "Want me to generate a full report?"
```

## Error Handling

- If `VEROSIGHT_API_KEY` is not set, prompt the user to provide their API key
- If API returns rate limit (429), inform the user and suggest waiting or reducing scope
- If profile is not found, suggest semantic search to find similar profiles
- If data is incomplete, present what's available and note limitations

## Data Freshness

- X (Twitter): data up to 7 days old
- Instagram: data up to 48 hours old
- TikTok: data up to 24 hours old
- YouTube: data up to 12 hours old
- News portals: real-time

Always note data freshness in outputs.