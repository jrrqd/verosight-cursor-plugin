---
name: campaign-check
description: Analyze the performance of a social media campaign. Interactive — asks for campaign name, hashtag, or description; which platforms were used; and the campaign timeframe. Presents engagement metrics, sentiment analysis, top performing content, and comparison to similar campaigns.
---

# Campaign Check — Performance Analysis

Analyze the performance of a social media or marketing campaign using Verosight intelligence.

## Step 1: Campaign Identification

Greet and identify the campaign:

```
📈 **Campaign Performance Check**

I can analyze how your campaign performed across social media. I support:
- Product launches
- Brand awareness campaigns
- Event promotions
- Influencer collaborations
- Hashtag campaigns
- Competitive response campaigns

**What campaign would you like to analyze?**
```

Wait for response.

## Step 2: Campaign Details

Ask clarifying questions:

**Basic info:**
1. "What was the campaign name or main hashtag?"
2. "Which platform(s) did it run on?"
3. "When did it run? (dates or approximate timeframe)"

**Optional context (helps me give better recommendations):**
- "What's the campaign goal? (brand awareness, sales, sign-ups, engagement)"
- "Is this a product launch, event, or ongoing campaign?"
- "Who's your target audience? (age, location, interests)"

**Competitive context:**
- "Is there a competitor campaign you want to compare against?"
- "Or should I benchmark against similar campaigns in your category?"

## Step 3: Data Collection

Confirm: "Analyzing **[campaign]** on **[platforms]** from **[start]** to **[end]**. Looking at **[goal]** performance. Give me a moment..."

Collect data using:
- `verosight_sentiment` — campaign sentiment during the window
- `verosight_semantic_search` — posts mentioning the campaign hashtag/keyword
- `verosight_post_analytics` — engagement metrics for campaign posts
- `verosight_trending_topics` — whether campaign aligned with trends

## Step 4: Performance Report

Present results using the Full Report format:

```
## [Campaign Name] — Performance Report

**Platform:** [X / Instagram / TikTok / YouTube / All]
**Period:** [dates]
**Goal:** [awareness / engagement / conversion]

---

### Performance Summary
| Metric | Value | vs Benchmark |
|--------|-------|-------------|
| Total mentions | [X] | [vs expected] |
| Engagement rate | [X]% | [vs avg] |
| Reach | [X] | [vs expected] |
| Sentiment | 🟢/🟡/🔴 [score] | [vs pre-campaign] |

---

### What Worked Well
1. **[Insight]** — [data supporting this]
2. **[Insight]** — [data supporting this]

---

### What Could Be Improved
1. **[Insight]** — [data supporting this]
2. **[Insight]** — [data supporting this]

---

### Top Performing Content
[Table: post, platform, engagement, date]

---

### Sentiment Timeline
[Show how sentiment evolved across the campaign period]

---

### Benchmark Comparison (if available)
[Side-by-side vs competitor or category average]

---

### Recommendations for Next Time
1. **Recommendation** — [why based on this data]
2. **Recommendation** — [why based on this data]
```

## Step 5: AI Recommendations

After presenting data, offer:

"Based on this campaign's performance, I can give you specific recommendations for your next campaign. Want me to?"

If yes → activate data-advisor with campaign context.

## Step 6: Follow-up Options

- "Compare this to [competitor campaign]"
- "Analyze content from top-performing posts"
- "Export the full data to CSV"
- "Set up monitoring for post-campaign sentiment"
- "Generate a shareable report"

## Edge Cases

**No campaign data found:**
"I'm not finding significant data for that campaign. Check the hashtag/spelling, or try a broader date range."

**Partial data:**
"I have X data but not enough from [platform]. Here's what's available — [present partial data]."

**No benchmark available:**
"Not enough comparable campaigns in this category to benchmark against. I can still show absolute performance."