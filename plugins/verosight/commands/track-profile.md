---
name: track-profile
description: Set up social profile monitoring. Interactive — asks the user to select a profile type (pre-defined template or custom), then configures ongoing tracking. Presents profile overview, engagement metrics, and sets up monitoring with configurable alerts.
---

# Track Profile — Social Monitoring Setup

Set up ongoing monitoring for any social profile across platforms.

## Step 1: Greeting & Profile Type Selection

Greet the user and offer profile type options:

```
 monitoring **Profile Tracker**

I can set up monitoring for any public profile on:
- 🐦 X (Twitter)
- 📸 Instagram
- 🎵 TikTok
- ▶️ YouTube
- 💬 Threads

**How would you like to find the profile?**

| Option | What it does |
|--------|-------------|
| 🔍 Search by handle | You know the exact @username or URL |
| 🎯 Use a template | Choose from common profile types |
| ✏️ Describe it | Tell me what you're looking for — I'll search |

**Which option works for you?**
```

Wait for response.

## Step 2: Handle or Description

**If user selects "search by handle":**
1. Ask: "What's the handle or profile URL?"
2. Validate format (@username, Instagram URL, etc.)
3. Call `verosight_track_profile` with the handle
4. Present profile overview

**If user selects "use a template":**
1. Present the templates:

```
🎯 **Profile Templates**

| Template | Description | Best for |
|----------|-------------|----------|
| 🐦 X Influencer | Verified, 10K+ followers, active in last 30 days | Tracking thought leaders |
| 📸 Instagram Brand | Business accounts, regular content | Monitoring competitors |
| 🎵 TikTok Creator | Active creators, 5K+ followers | Content inspiration |
| ▶️ YouTube Channel | Regular uploaders, 1K+ subscribers | Video strategy research |
| 📰 News Portal | Media outlets, journalists | Reputation tracking |
| 🔬 Researcher | Academic/expert accounts | Industry intelligence |

**Which template matches your goal?**
```

2. Ask: "Do you have specific accounts in mind, or should I search for top profiles in this category?"

**If user selects "describe it":**
1. Ask: "Describe the profile you're looking for — be as detailed as you like."
   Examples: "Indonesian tech entrepreneurs on X", "Crypto influencers with >50K followers", "Sustainability brands on Instagram"
2. Call `verosight_semantic_search` with their description
3. Present top 3-5 matching profiles as options
4. Ask them to confirm which profile to track: "Which of these would you like to track? (pick number or describe more)"

## Step 3: Configure Monitoring

Once a profile is identified, ask:

```
**Configure Monitoring for @[handle]**

📊 **Metrics to track:**
- Follower count changes
- Engagement rate trends
- Posting frequency
- Top posts (last 7 days)

🔔 **Alerts (optional):**
- Sudden follower spike (>20% in 24h)
- Sentiment shift (sudden increase in negative mentions)
- New viral post (>1000 engagements in 1h)

⏰ **Frequency:**
- Daily digest (recommended)
- Weekly summary
- Real-time (for high-priority profiles)

**Leave as defaults or customize?**
```

Default: daily digest with follower + engagement tracking.

## Step 4: Confirm & Present Overview

Call `verosight_track_profile` and `verosight_account_overview`.

Present:
```
## ✅ Monitoring Set Up

**@handle** — [Platform] · [Category]

**Overview:**
- Followers: [X] · Engagement: [X]%
- Posts analyzed: [X] · Last active: [date]

**Top Recent Posts:**
| Post Preview | Engagement | Date |
|---|---|---|
| [text snippet...] | ❤️ [X] 💬 [X] | [date] |

**Monitoring active:**
- Daily digest enabled
- Alert on follower spike enabled
- Sentiment tracking enabled

---
*Edit monitoring anytime with /track-profile*
```

## Step 5: Offer Extensions

- "Want to analyze the content strategy of this profile?"
- "Should I compare this to a competitor profile?"
- "Set up campaign tracking for their next post?"
- "Export all data to CSV?"