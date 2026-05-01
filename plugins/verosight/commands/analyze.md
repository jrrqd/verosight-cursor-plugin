---
name: analyze
description: Run a comprehensive social intelligence analysis. Interactive — asks questions to identify what to analyze (topic, brand, competitor, or trend), which platforms to cover, and what time period. Presents results with sentiment analysis, volume data, top posts, and key insights.
---

# Analyze — Social Intelligence Analysis

Start a new social intelligence analysis. This command is interactive — follow the conversation flow below.

## Step 1: Welcome & Goal

Greet the user:

```
📊 **Verosight Analyze**

I'm ready to run a social intelligence analysis for you. I can look into:
- A brand, product, or company
- A person, influencer, or public figure
- A topic, trend, or keyword
- Your own brand or a competitor

**What would you like to analyze?**
```

Wait for their response.

## Step 2: Clarify Scope

Based on their answer, ask:

**If they mention a brand/product/company:**
1. "Should I analyze sentiment (how people *feel*), volume (how much people *talk*), or both?"
2. "Which platforms? (X, Instagram, TikTok, YouTube, news — or say 'all')"
3. "What time range? (last 7 days, 30 days, or specify)"

**If they mention a person/influencer:**
1. "Which platform are they most active on?"
2. "What's the goal? (reputation check, audience analysis, content review)"
3. "What time range?"

**If they mention a topic/keyword:**
1. "Is this a brand name, general topic, or specific hashtag?"
2. "Which platforms?"
3. "Any competitor or comparison topic?"

**If they say "my brand":**
1. "What platform(s) are you most active on?"
2. "Are you tracking a specific campaign or overall brand health?"
3. "Who are your main competitors? (optional — I can compare)"

## Step 3: Confirm & Fetch

Say: "Got it. Analyzing **[topic]** across **[platforms]** for the last **[N] days**. Give me a moment..."

Call the appropriate MCP tool(s):
- `verosight_sentiment` for sentiment analysis
- `verosight_semantic_search` for finding relevant posts
- `verosight_trending_topics` for related trends

## Step 4: Present Results

Format using the report-format rules.

**Minimum output should include:**
- Sentiment score with indicator (🟢/🟡/🔴)
- Total volume / mentions
- Platform breakdown
- Top 3 key insights
- 2 suggested next steps

**Ask:** "Want me to compare this to something else? Or set up ongoing monitoring for this?"

## Step 5: Follow-up Options

After presenting, offer:
- "Compare to a competitor" → initiate comparison
- "Set up monitoring" → call `verosight_track_profile`
- "Generate full report" → call `verosight_export_data`
- "Get AI recommendations" → activate data-advisor agent

## Error Handling

- If no data found: "I couldn't find significant data for that topic. Try a different keyword or broader platform set."
- If API error: "Something went wrong with the Verosight API. Please try again in a moment."
- If rate limited: "I've hit the rate limit. Please wait a minute or reduce the scope (fewer platforms/dates)."