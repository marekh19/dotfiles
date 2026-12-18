// Work links open in Chrome's Work profile, everything else in Zen.

// The profile's name as Chrome shows it (profile picture, top right).
const work = { name: "Google Chrome", profile: "Work" };

// Slack web links -> slack:// deep links, so they open in the Slack app.
// Based on https://github.com/johnste/finicky/wiki/Configuration-ideas#open-slack-link-in-slack-app
// Deep links need the workspace ID, not the subdomain. Links Slack can't
// deep-link (sign-in, OAuth, settings, Activity…) stay https and go to Chrome.
const slackTeams = {
  apify: "T0KRMEKK6",
};

// Slack IDs: channels/DMs/groups C/D/G, users U/W, files and canvases F, teams T/E.
const CHANNEL = "(?<id>[CDG][A-Z0-9]{6,})";
const USER = "(?<id>[UW][A-Z0-9]{6,})";
const FILE = "(?<id>F[A-Z0-9]{6,})";
const TEAM = "(?<team>[TE][A-Z0-9]{6,})";

const slackPatterns = {
  // apify.slack.com/…
  workspace: [
    ["channel", `^/(?:archives|messages)/${CHANNEL}(?:/(?<permalink>p\\d{16}))?/?$`],
    ["user", `^(?:/messages/\\w+)?/team/${USER}/?$`],
    ["file", `^/(?:messages/\\w+/)?files/\\w+/${FILE}(?:/[^/]*)?$`],
    ["file", `^/docs/${TEAM}/${FILE}/?$`],
  ],
  // app.slack.com/…
  app: [
    ["file", `^/client/${TEAM}/\\w+/files/${FILE}/?$`],
    ["user", `^/client/${TEAM}/\\w+/user_profile/${USER}/?$`],
    ["channel", `^/client/${TEAM}/${CHANNEL}(?:/thread/[CDG][A-Z0-9]+-(?<ts>\\d+\\.\\d+))?/?$`],
    ["file", `^/docs/${TEAM}/${FILE}/?$`],
  ],
};

const slackRewriter = {
  match: (url) => url.host.endsWith(".slack.com"),
  url: (url) => {
    const subdomain = url.host.slice(0, -".slack.com".length);
    const isApp = subdomain === "app";
    const team = isApp ? undefined : slackTeams[subdomain];
    if (!isApp && !team) return url;

    for (const [kind, source] of slackPatterns[isApp ? "app" : "workspace"]) {
      const match = new RegExp(source).exec(url.pathname);
      if (!match) continue;
      const g = match.groups;

      const params = new URLSearchParams({ team: team ?? g.team, id: g.id });
      // A reply's permalink carries ?thread_ts=<parent>. Slack deep links have no
      // thread parameter, so jump to the parent message, where the thread opens.
      // Permalink "p1791452551429939" -> timestamp "1791452551.429939".
      const ts =
        url.searchParams.get("thread_ts") ??
        g.ts ??
        (g.permalink && `${g.permalink.slice(1, 11)}.${g.permalink.slice(11)}`);
      if (kind === "channel" && ts) params.set("message", ts);

      return `slack://${kind}?${params}`;
    }

    return url;
  },
};

export default {
  defaultBrowser: "Zen",
  options: {
    // Without this, 4.2.2 can log opened URLs to ~/Library/Logs/Finicky/.
    logRequests: false,
  },

  rewrite: [
    {
      // Gmail wraps links in google.com/url?q=<target>; unwrap them so the
      // handlers below see the real destination.
      match: (url) =>
        /(^|\.)google\.[a-z.]+$/.test(url.hostname) &&
        url.pathname === "/url" &&
        (url.searchParams.has("q") || url.searchParams.has("url")),
      url: (url) =>
        new URL(url.searchParams.get("q") ?? url.searchParams.get("url")),
    },
    slackRewriter,
  ],

  handlers: [
    {
      match: (url) => url.protocol === "slack:",
      browser: "Slack",
    },
    {
      match: [
        // Work apps
        "github.com/*",
        "*.github.com/*",
        "mail.google.com/*",
        "calendar.google.com/*",
        "docs.google.com/*",
        "drive.google.com/*",
        "meet.google.com/*",
        "*.awsapps.com/*",
        "*.aws.amazon.com/*",
        "*.doppler.com/*",
        "*apify.com*",
        "*apify.dev*",
        "*notion.so/*",
        "*notion.com/*",
        "*sentry.io/*",
        "*grafana.net/*",
        "*mixpanel.com/*",
        "*zenhub.com/*",
        "*claude.ai/*",
        "*claude.com/*",

        // Slack links that couldn't become deep links (e.g. sign-in, OAuth)
        "slack.com/*",
        "*.slack.com/*",
      ],
      browser: work,
    },
  ],
};
