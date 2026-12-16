 import { tool } from 'ai';
import { z } from 'zod';

export interface MetaAuditResult {
  url: string;
  score: number;
  title: string | null;
  titleLength: number;
  description: string | null;
  descriptionLength: number;
  ogTitle: string | null;
  ogDescription: string | null;
  ogImage: string | null;
  canonical: string | null;
  h1Count: number;
  issues: string[];
}

// Guardrail: Block localhost, private IPs, and non-http(s) protocols (SSRF protection)
function validatePublicUrl(rawUrl: string): URL {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new Error('Invalid URL format. Please include http:// or https://.');
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error(`Blocked protocol "${parsed.protocol}". Only http and https are allowed.`);
  }

  const host = parsed.hostname.toLowerCase();
  if (
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host === '0.0.0.0' ||
    host === '::1' ||
    host.endsWith('.local') ||
    host.startsWith('10.') ||
    host.startsWith('192.168.') ||
    /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
  ) {
    throw new Error('Security guardrail: Localhost and private network addresses are blocked.');
  }

  return parsed;
}

function extractTag(html: string, regex: RegExp): string | null {
  const match = html.match(regex);
  return match?.[1]?.trim() || null;
}

async function auditSingleUrl(rawUrl: string): Promise<MetaAuditResult> {
  const validUrl = validatePublicUrl(rawUrl);

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);

  let html = '';
  try {
    const res = await fetch(validUrl.toString(), {
      signal: controller.signal,
      headers: {
        'User-Agent': 'PortfolioSEOScout/1.0 (+https://capstone-web-f8o7.vercel.app)',
      },
    });

    if (!res.ok) {
      throw new Error(`Target site returned HTTP ${res.status} (${res.statusText}).`);
    }

    const fullText = await res.text();
    // Cap parsing to first 250KB for safety and speed
    html = fullText.slice(0, 250_000);
  } catch (err: unknown) {
    if (err instanceof Error && err.name === 'AbortError') {
      throw new Error('Request timed out after 5 seconds.');
    }
    throw err instanceof Error ? err : new Error('Failed to fetch URL.');
  } finally {
    clearTimeout(timeout);
  }

  const title = extractTag(html, /<title[^>]*>([\s\S]*?)<\/title>/i);
  const description =
    extractTag(html, /<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i) ||
    extractTag(html, /<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["']/i);
  const ogTitle =
    extractTag(html, /<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']*)["']/i) ||
    extractTag(html, /<meta[^>]+content=["']([^"']*)["'][^>]+property=["']og:title["']/i);
  const ogDescription =
    extractTag(html, /<meta[^>]+property=["']og:description["'][^>]+content=["']([^"']*)["']/i) ||
    extractTag(html, /<meta[^>]+content=["']([^"']*)["'][^>]+property=["']og:description["']/i);
  const ogImage =
    extractTag(html, /<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']*)["']/i) ||
    extractTag(html, /<meta[^>]+content=["']([^"']*)["'][^>]+property=["']og:image["']/i);
  const canonical =
    extractTag(html, /<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']*)["']/i) ||
    extractTag(html, /<link[^>]+href=["']([^"']*)["'][^>]+rel=["']canonical["']/i);

  const h1Matches = html.match(/<h1\b[^>]*>/gi);
  const h1Count = h1Matches ? h1Matches.length : 0;

  let score = 0;
  const issues: string[] = [];

  if (title) {
    score += 35;
    if (title.length > 60) issues.push(`Title is ${title.length} chars (recommended: under 60).`);
  } else {
    issues.push('Missing <title> tag.');
  }

  if (description) {
    score += 35;
    if (description.length < 120 || description.length > 160) {
      issues.push(`Meta description is ${description.length} chars (ideal: 120–155).`);
    }
  } else {
    issues.push('Missing <meta name="description"> tag.');
  }

  if (ogImage) {
    score += 20;
  } else {
    issues.push('Missing Open Graph preview image (og:image).');
  }

  if (h1Count === 1) {
    score += 10;
  } else if (h1Count === 0) {
    issues.push('No <h1> heading found on page.');
  } else {
    issues.push(`Found ${h1Count} <h1> tags (recommended: exactly 1).`);
  }

  return {
    url: validUrl.toString(),
    score,
    title,
    titleLength: title?.length ?? 0,
    description,
    descriptionLength: description?.length ?? 0,
    ogTitle,
    ogDescription,
    ogImage,
    canonical,
    h1Count,
    issues,
  };
}

export const analyzeMeta = tool({
  description:
    'Fetch a public webpage and audit its SEO title, meta description, Open Graph tags, canonical link, and H1 structure.',
  inputSchema: z.object({
    url: z.string().describe('The full public http or https URL to audit'),
  }),
  execute: async ({ url }) => {
    return await auditSingleUrl(url);
  },
});

export const comparePages = tool({
  description:
    'Audit two public webpages side-by-side (target page vs. reference page) to find missing SEO and social meta tags.',
  inputSchema: z.object({
    targetUrl: z.string().describe('Your portfolio or target page URL'),
    referenceUrl: z.string().describe('The benchmark or comparison URL'),
  }),
  execute: async ({ targetUrl, referenceUrl }) => {
    const [target, reference] = await Promise.all([
      auditSingleUrl(targetUrl),
      auditSingleUrl(referenceUrl),
    ]);

    const gaps: string[] = [];
    if (!target.ogImage && reference.ogImage) {
      gaps.push('Reference site has an og:image preview card, while your target page is missing one.');
    }
    if (!target.description && reference.description) {
      gaps.push('Reference site has a meta description, while your target page does not.');
    }
    if (target.score < reference.score) {
      gaps.push(`Target score (${target.score}/100) trails reference score (${reference.score}/100).`);
    }

    return {
      target,
      reference,
      gaps,
    };
  },
});