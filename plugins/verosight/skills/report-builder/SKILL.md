---
name: report-builder
description: Formats and compiles Verosight data into structured, readable reports. Use this when preparing outputs for the user — combines raw data from Verosight tools into clear markdown reports with insights, recommendations, and proper formatting.
---

# Report Builder

Compiles Verosight data into structured reports for Cursor. Follow the format standards below.

## Report Types

### Quick Summary
Used for: fast overviews, one-topic answers, Slack-style briefings.

```
## [Topic] — Quick Summary

**Sentiment:** 🟢 Positive (score: 0.72)
**Volume:** 12,400 mentions in last 7 days
**Top Platform:** X (63% of mentions)

**Key Insights:**
- Most discussed on [platform] with [trend]
- Sentiment peaked on [date] driven by [event/-post]
- Key themes: [theme 1], [theme 2], [theme 3]

**Next Steps:**
- Monitor [specific thing]
- Consider [action]

---
*Verosight · verosight.com · [timestamp]*
```

### Full Report
Used for: comprehensive analysis, campaign reviews, competitive intelligence.

```
## [Topic] — Full Intelligence Report

**Date:** [report date]
**Scope:** [platforms] · [date range]
**Data completeness:** [note any gaps]

---

### Executive Summary
[2-3 sentence overview of the key findings]

---

### Volume & Reach
| Metric | Value |
|--------|-------|
| Total mentions | [X] |
| Unique authors | [X] |
| Est. reach | [X] |
| Impressions | [X] |

---

### Sentiment Breakdown
| Sentiment | % | Volume |
|-----------|---|--------|
| 🟢 Positive | [X]% | [X] |
| 🟡 Neutral | [X]% | [X] |
| 🔴 Negative | [X]% | [X] |

*[Sentiment score: -1 to +1, where +1 is very positive]*

---

### Platform Distribution
[Markdown table of mentions by platform]

---

### Top Posts
[Table: post preview, platform, engagement (likes/RTs/comments), date]

---

### Key Themes
[Bulleted list of recurring themes from the data]

---

### Trending Topics
[Table: topic, volume, velocity, sentiment]

---

### Key Insights
1. **[Insight 1]** — [explanation]
2. **[Insight 2]** — [explanation]
3. **[Insight 3]** — [explanation]

---

### Recommendations
1. **Observation:** [what the data shows]
   **Recommendation:** [what to do]
   **Why:** [short reason]

2. **Observation:** ...
   **Recommendation:** ...
   **Why:** ...

---

### Data Notes
[Note any limitations, data gaps, or freshness issues]

---
*Data from Verosight API · verosight.com · Generated [timestamp]*
```

### Comparison Report
Used for: comparing two or more profiles, brands, campaigns, or time periods.

```
## [Topic A] vs [Topic B] — Comparison Report

**Compared on:** [platforms] · [date range]

---

### Overview
| Metric | [Topic A] | [Topic B] | Leader |
|--------|----------|----------|--------|
| Followers | [X] | [X] | [A/B] |
| Mentions | [X] | [X] | [A/B] |
| Engagement rate | [X]% | [X]% | [A/B] |
| Sentiment score | [X] | [X] | [A/B] |
| Post frequency | [X]/wk | [X]/wk | [A/B] |

---

### Sentiment Comparison
[Side-by-side sentiment breakdown table]

---

### Content Comparison
[Table comparing content types, posting frequency, engagement patterns]

---

### Key Differences
- [Difference 1 and what it means]
- [Difference 2 and what it means]

---

### Recommendation
Based on the comparison: [what the user should do]

---
*Verosight · verosight.com · [timestamp]*
```

## Formatting Rules

1. **Always include a header** with the topic, date, and scope
2. **Use tables** for structured data — never show raw JSON or unformatted numbers
3. **Lead with the most important insight** — don't bury the lede
4. **Use emoji for sentiment** (🟢🟡🔴) and platform icons (🐦📸🎵▶️💬📰)
5. **Always end with recommendations** — data without action is just noise
6. **Always include data freshness notes** and a footer with timestamp
7. **Keep it scannable** — use short paragraphs, bullet points, and whitespace
8. **No jargon** — write for a smart human, not a data scientist

## When to Use Each Report Type

| User says | Report type |
|-----------|-------------|
| "quick summary" / "TL;DR" / "brief" | Quick Summary |
| "full report" / "comprehensive" / "analysis" | Full Report |
| "compare" / "vs" / "versus" / "difference" | Comparison Report |
| "export" / "csv" / "data dump" | Export data (no formatting) |

## Combining Data

When a user asks for multiple data points, you can combine:
- Sentiment + trending topics → Full Report
- Profile overview + post analytics → Full Report with Profile section
- Comparison + recommendations → Comparison Report

Always ask: "Would you like this exported to CSV?" when the data is substantial.