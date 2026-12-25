import { marked } from "marked";

export type PerspectiveKind = "official" | "investigative" | "field" | "social";

export interface SocialPost {
  handle: string;
  role?: string;
  text: string;
  initials: string;
}

export interface ParsedPerspective {
  id: string;
  label: string;
  shortLabel: string;
  icon: string;
  kind: PerspectiveKind;
  subtitle?: string;
  html?: string;
  posts?: SocialPost[];
  hashtags?: string[];
}

interface PerspectiveMeta {
  id: string;
  label: string;
  shortLabel: string;
  icon: string;
  kind: PerspectiveKind;
}

function classifyHeading(rawHeading: string): {
  meta: PerspectiveMeta;
  subtitle?: string;
} | null {
  const cleaned = rawHeading.trim();
  const parenMatch = cleaned.match(/\(([^)]+)\)\s*$/);
  const subtitle = parenMatch ? parenMatch[1].trim() : undefined;
  const baseTitle = parenMatch
    ? cleaned.slice(0, parenMatch.index).trim()
    : cleaned;
  const lower = baseTitle.toLowerCase();

  if (
    lower.includes("siaran pers diskominfo") ||
    lower.includes("rilis resmi") ||
    lower.includes("pemkot")
  ) {
    return {
      meta: {
        id: "pemkot",
        label: "Siaran Pers Diskominfo",
        shortLabel: "Diskominfo",
        icon: "landmark",
        kind: "official",
      },
      subtitle,
    };
  }

  if (lower.includes("the segara post")) {
    return {
      meta: {
        id: "segara-post",
        label: "The Segara Post",
        shortLabel: "Segara Post",
        icon: "newspaper",
        kind: "investigative",
      },
      subtitle,
    };
  }

  if (lower.includes("radar segara")) {
    return {
      meta: {
        id: "radar-segara",
        label: "Radar Segara",
        shortLabel: "Radar Segara",
        icon: "map-pin",
        kind: "field",
      },
      subtitle,
    };
  }

  if (
    lower.includes("linimasa warga") ||
    lower.includes("gaduh di media sosial")
  ) {
    return {
      meta: {
        id: "warga",
        label: "Linimasa Warga",
        shortLabel: "Warga",
        icon: "message-square",
        kind: "social",
      },
      subtitle,
    };
  }

  return null;
}

function makeInitials(handle: string): string {
  const stripped = handle.replace(/^@/, "").replace(/[_\-.]+/g, " ").trim();
  const parts = stripped.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return stripped.slice(0, 2).toUpperCase() || "WG";
}

function parseSocialPosts(markdownSlice: string): SocialPost[] {
  const lines = markdownSlice
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.startsWith("- ") || line.startsWith("* "));

  const posts: SocialPost[] = [];

  for (const line of lines) {
    const content = line.replace(/^[-*]\s+/, "").trim();
    // Matches: **@handle** (optional role): "quote" or **@handle:** _"quote"_
    const match = content.match(
      /^\*\*(@?[^*:]+?):?\*\*\s*(?:\(([^)]+)\))?\s*:?\s*(.+)$/,
    );
    if (!match) continue;

    const rawHandle = match[1].replace(/:$/, "").trim();
    const handle = rawHandle.startsWith("@") ? rawHandle : `@${rawHandle}`;
    const role = match[2]?.trim();
    let text = match[3].trim();

    // Strip wrapping underscores/asterisks and straight/curly quotes
    text = text.replace(/^[_*]+|[_*]+$/g, "").trim();
    text = text.replace(/^["""']+|["""']+$/g, "").trim();

    posts.push({
      handle,
      role,
      text,
      initials: makeInitials(handle),
    });
  }

  return posts;
}

export function parseNewsPerspectives(rawBody: string): ParsedPerspective[] {
  if (!rawBody) return [];

  // Strip HTML comments (Cities: Skylines mechanics notes)
  const withoutComments = rawBody.replace(/<!--[\s\S]*?-->/g, "").trim();
  if (!withoutComments) return [];

  const headingRegex = /^##\s+(.+)$/gm;
  const matches = [...withoutComments.matchAll(headingRegex)];
  if (matches.length === 0) return [];

  const sections: ParsedPerspective[] = [];

  for (let i = 0; i < matches.length; i++) {
    const match = matches[i];
    const headingText = match[1];
    const classified = classifyHeading(headingText);
    if (!classified) continue;

    const start = (match.index ?? 0) + match[0].length;
    const end = i + 1 < matches.length ? matches[i + 1].index : withoutComments.length;
    const rawSlice = withoutComments
      .slice(start, end)
      .replace(/^\s*---\s*$/gm, "")
      .trim();

    if (classified.meta.kind === "social") {
      const hashtags = classified.subtitle
        ? classified.subtitle.match(/#[\p{L}\p{N}_]+/gu) ?? undefined
        : undefined;
      const posts = parseSocialPosts(rawSlice);
      if (posts.length > 0) {
        sections.push({
          ...classified.meta,
          subtitle: hashtags ? undefined : classified.subtitle,
          hashtags,
          posts,
        });
      }
      continue;
    }

    const html = marked.parse(rawSlice, { async: false });
    sections.push({
      ...classified.meta,
      subtitle: classified.subtitle,
      html,
    });
  }

  return sections;
}
