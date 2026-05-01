import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  Tool,
} from "@modelcontextprotocol/sdk/types.js";

// ─── Types ───────────────────────────────────────────────────────────────────

interface VerosightConfig {
  apiKey: string;
  baseUrl: string;
}

interface SentimentParams {
  query: string;
  sources?: string;
  days?: number;
}

interface SearchParams {
  query: string;
  sources?: string;
  limit?: number;
}

interface ProfileParams {
  platform: string;
  identifier: string;
}

interface AnalyticsParams {
  query: string;
  sources?: string;
  days?: number;
}

interface TrendingParams {
  category?: string;
  sources?: string;
}

interface SuggestParams {
  goal: string;
  target_audience?: string;
  platforms?: string;
}

// ─── Config ───────────────────────────────────────────────────────────────────

function getConfig(): VerosightConfig {
  const apiKey = process.env.VEROSIGHT_API_KEY;
  if (!apiKey) {
    throw new Error(
      "VEROSIGHT_API_KEY is not set. Please set it in your environment before running this server."
    );
  }
  return {
    apiKey,
    baseUrl: "https://api.verosight.com/v1",
  };
}

// ─── Auth helper ──────────────────────────────────────────────────────────────

async function getAuthToken(apiKey: string): Promise<string> {
  const response = await fetch("https://api.verosight.com/v1/auth/token", {
    method: "POST",
    headers: {
      "X-API-Key": apiKey,
      "Content-Type": "application/json",
    },
  });
  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Auth failed: ${response.status} — ${error}`);
  }
  const data = (await response.json()) as { token: string };
  return data.token;
}

// ─── API call helper ──────────────────────────────────────────────────────────

async function verosightRequest(
  token: string,
  endpoint: string,
  params?: Record<string, string | number | undefined>
): Promise<unknown> {
  const url = new URL(`${getConfig().baseUrl}${endpoint}`);
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        url.searchParams.set(key, String(value));
      }
    });
  }

  const response = await fetch(url.toString(), {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`API request failed: ${response.status} — ${error}`);
  }

  return response.json();
}

// ─── Tool Definitions ─────────────────────────────────────────────────────────

const tools: Tool[] = [
  {
    name: "verosight_sentiment",
    description:
      "Analyze sentiment for a topic, brand, person, or keyword across social platforms. Returns sentiment score (-1 to +1), volume of mentions, and breakdown by platform. Best for: understanding how the internet feels about something, brand reputation checks, event reaction analysis.",
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description:
            "The topic, brand, person, or keyword to analyze (e.g., 'OpenAI', 'Indonesian tech startups', '@verosight')",
        },
        sources: {
          type: "string",
          description:
            "Comma-separated list of platforms: x, instagram, tiktok, youtube, threads, news. Default: all sources.",
          default: "x,instagram,tiktok,youtube,news",
        },
        days: {
          type: "number",
          description:
            "Number of days to analyze. Options: 7, 30, 90. Default: 7",
          default: 7,
        },
      },
      required: ["query"],
    },
  },
  {
    name: "verosight_semantic_search",
    description:
      "Search for posts and profiles by natural language meaning — not just keywords. Uses vector search across millions of social data points. Best for: finding posts about a concept, discovering profiles by description, researching topics in depth.",
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description:
            "Natural language search query (e.g., 'Indonesian AI startups building consumer products', 'crypto influencers discussing regulation')",
        },
        sources: {
          type: "string",
          description:
            "Comma-separated list of platforms to search. Default: x,instagram,tiktok,youtube,news",
          default: "x,instagram,tiktok,youtube,news",
        },
        limit: {
          type: "number",
          description: "Maximum number of results to return. Default: 10, max: 50",
          default: 10,
        },
      },
      required: ["query"],
    },
  },
  {
    name: "verosight_track_profile",
    description:
      "Set up monitoring for a public social media profile. Returns profile overview including follower count, engagement metrics, recent posts, and account health score. Best for: tracking a competitor, monitoring an influencer, brand reputation tracking.",
    inputSchema: {
      type: "object",
      properties: {
        platform: {
          type: "string",
          description:
            "Social platform: x, instagram, tiktok, youtube, threads. Use 'all' for cross-platform lookup.",
        },
        identifier: {
          type: "string",
          description:
            "Profile handle, username, or URL (e.g., '@hanifproduktif', 'verosight', 'https://instagram.com/username')",
        },
      },
      required: ["platform", "identifier"],
    },
  },
  {
    name: "verosight_account_overview",
    description:
      "Get detailed metrics and health score for a social media account. Includes follower trends, engagement rate over time, posting frequency, top posts, and audience demographics if available. Best for: comprehensive profile analysis, audience research, competitive benchmarking.",
    inputSchema: {
      type: "object",
      properties: {
        platform: {
          type: "string",
          description:
            "Social platform: x, instagram, tiktok, youtube, threads",
        },
        identifier: {
          type: "string",
          description: "Profile handle, username, or URL",
        },
        days: {
          type: "number",
          description: "Number of days of history to analyze. Default: 30",
          default: 30,
        },
      },
      required: ["platform", "identifier"],
    },
  },
  {
    name: "verosight_post_analytics",
    description:
      "Get engagement analytics for posts matching a query or hashtag. Returns metrics: likes, comments, shares, views, engagement rate. Best for: campaign performance analysis, content performance review, identifying top-performing posts.",
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description:
            "Post search query — hashtag, keyword, campaign name, or @handle (e.g., '#verosight', 'product launch', '@username')",
        },
        sources: {
          type: "string",
          description: "Platforms to analyze. Default: all",
          default: "x,instagram,tiktok,youtube,news",
        },
        days: {
          type: "number",
          description: "Days to analyze. Default: 7",
          default: 7,
        },
      },
      required: ["query"],
    },
  },
  {
    name: "verosight_trending_topics",
    description:
      "Discover trending topics across platforms. Returns topics sorted by volume and velocity (how fast they're growing). Categories: technology, politics, entertainment, sports, business, crypto, ai, lifestyle, all. Best for: content ideas, news monitoring, timely campaign opportunities.",
    inputSchema: {
      type: "object",
      properties: {
        category: {
          type: "string",
          description:
            "Topic category: technology, politics, entertainment, sports, business, crypto, ai, lifestyle, all. Default: all",
          default: "all",
        },
        sources: {
          type: "string",
          description: "Platforms to check. Default: x,instagram,tiktok,youtube,news",
          default: "x,instagram,tiktok,youtube,news",
        },
      },
    },
  },
  {
    name: "verosight_suggest_campaign",
    description:
      "Get AI-powered campaign recommendations based on a goal and target audience. Uses real social intelligence to suggest content ideas, platform strategy, posting schedules, and expected engagement. Best for: planning a new campaign, content calendar building, product launch strategy.",
    inputSchema: {
      type: "object",
      properties: {
        goal: {
          type: "string",
          description:
            "Campaign or content goal in plain language (e.g., 'grow my X following by 20%', 'launch a fintech app in Indonesia', 'increase engagement on Instagram')",
        },
        target_audience: {
          type: "string",
          description:
            "Description of target audience (e.g., 'Indonesian Gen Z entrepreneurs', 'crypto traders aged 25-40', 'B2B SaaS buyers')",
        },
        platforms: {
          type: "string",
          description:
            "Target platforms: x, instagram, tiktok, youtube, threads, all. Default: all",
          default: "all",
        },
      },
      required: ["goal"],
    },
  },
  {
    name: "verosight_export_data",
    description:
      "Export Verosight data as CSV for use in spreadsheets, reports, or external analysis. Specify the data type and parameters, get back a CSV formatted dataset. Best for: creating weekly reports, importing into Google Sheets, data backup.",
    inputSchema: {
      type: "object",
      properties: {
        data_type: {
          type: "string",
          description:
            "Type of data to export: sentiment, posts, profile, trending, campaign",
        },
        query: {
          type: "string",
          description: "Topic, profile, or keyword for the export",
        },
        sources: {
          type: "string",
          description: "Platforms to include. Default: all",
          default: "all",
        },
        days: {
          type: "number",
          description: "Days of data to export. Default: 7",
          default: 7,
        },
      },
      required: ["data_type", "query"],
    },
  },
  {
    name: "verosight_health_check",
    description:
      "Check API connectivity and account status. Returns account credits remaining, API rate limit status, and current authentication validity. Use this to verify the plugin is properly configured before running analysis.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
];

// ─── Tool Handlers ────────────────────────────────────────────────────────────

async function handleSentiment(params: SentimentParams, token: string) {
  const data = await verosightRequest(token, "/analytics/sentiment", {
    query: params.query,
    sources: params.sources || "x,instagram,tiktok,youtube,news",
    days: params.days || 7,
  });
  return data;
}

async function handleSemanticSearch(params: SearchParams, token: string) {
  const data = await verosightRequest(token, "/posts/search", {
    query: params.query,
    sources: params.sources || "x,instagram,tiktok,youtube,news",
    limit: params.limit || 10,
  });
  return data;
}

async function handleTrackProfile(params: ProfileParams, token: string) {
  const data = await verosightRequest(token, "/profiles/track", {
    platform: params.platform,
    identifier: params.identifier,
  });
  return data;
}

async function handleAccountOverview(
  params: { platform: string; identifier: string; days?: number },
  token: string
) {
  const data = await verosightRequest(token, "/profiles/overview", {
    platform: params.platform,
    identifier: params.identifier,
    days: params.days || 30,
  });
  return data;
}

async function handlePostAnalytics(params: AnalyticsParams, token: string) {
  const data = await verosightRequest(token, "/analytics/posts", {
    query: params.query,
    sources: params.sources || "x,instagram,tiktok,youtube,news",
    days: params.days || 7,
  });
  return data;
}

async function handleTrendingTopics(params: TrendingParams, token: string) {
  const data = await verosightRequest(token, "/topics/trending", {
    category: params.category || "all",
    sources: params.sources || "x,instagram,tiktok,youtube,news",
  });
  return data;
}

async function handleSuggestCampaign(params: SuggestParams, token: string) {
  const data = await verosightRequest(token, "/ai/suggest", {
    goal: params.goal,
    target_audience: params.target_audience,
    platforms: params.platforms || "all",
  });
  return data;
}

async function handleExportData(
  params: { data_type: string; query: string; sources?: string; days?: number },
  token: string
) {
  // Export via the appropriate endpoint based on data_type
  const endpoints: Record<string, string> = {
    sentiment: "/analytics/sentiment",
    posts: "/posts/search",
    profile: "/profiles/overview",
    trending: "/topics/trending",
    campaign: "/analytics/posts",
  };
  const endpoint = endpoints[params.data_type] || endpoints.sentiment;
  const data = await verosightRequest(token, endpoint, {
    query: params.query,
    sources: params.sources || "all",
    days: params.days || 7,
    format: "csv",
  });
  return data;
}

async function handleHealthCheck(token: string) {
  const [balance, account] = await Promise.all([
    verosightRequest(token, "/account/balance"),
    verosightRequest(token, "/account/status"),
  ]);
  return { balance, account, status: "connected" };
}

// ─── Server Bootstrap ─────────────────────────────────────────────────────────

const server = new Server(
  {
    name: "verosight-mcp-server",
    version: "0.1.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// Register tool list handler
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return { tools };
});

// Register tool call handler
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    // Get config (throws if API key not set)
    const config = getConfig();
    const token = await getAuthToken(config.apiKey);

    let result: unknown;

    switch (name) {
      case "verosight_sentiment":
        result = await handleSentiment(args as SentimentParams, token);
        break;
      case "verosight_semantic_search":
        result = await handleSemanticSearch(args as SearchParams, token);
        break;
      case "verosight_track_profile":
        result = await handleTrackProfile(args as ProfileParams, token);
        break;
      case "verosight_account_overview":
        result = await handleAccountOverview(
          args as { platform: string; identifier: string; days?: number },
          token
        );
        break;
      case "verosight_post_analytics":
        result = await handlePostAnalytics(args as AnalyticsParams, token);
        break;
      case "verosight_trending_topics":
        result = await handleTrendingTopics(args as TrendingParams, token);
        break;
      case "verosight_suggest_campaign":
        result = await handleSuggestCampaign(args as SuggestParams, token);
        break;
      case "verosight_export_data":
        result = await handleExportData(
          args as {
            data_type: string;
            query: string;
            sources?: string;
            days?: number;
          },
          token
        );
        break;
      case "verosight_health_check":
        result = await handleHealthCheck(token);
        break;
      default:
        throw new Error(`Unknown tool: ${name}`);
    }

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(result, null, 2),
        },
      ],
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return {
      content: [
        {
          type: "text",
          text: `Error: ${message}`,
        },
      ],
      isError: true,
    };
  }
});

// ─── Start server ─────────────────────────────────────────────────────────────

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Verosight MCP Server started."); // stderr so it doesn't pollute stdout
}

main().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});