import { tool } from 'ai';
import { z } from 'zod';

export const analyzeMetaTool = tool({
  description:
    'Fetch and audit a webpage URL for SEO meta tags (title, description, Open Graph image) and return a structured readiness score.',
  inputSchema: z.object({
    url: z
      .string()
      .url()
      .describe('The full public https:// URL to inspect, e.g. https://capstone-web-f8o7.vercel.app'),
  }),
  execute: async ({ url }) => {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'CapstoneMetaAuditor/1.0' },
      signal: AbortSignal.timeout(8000),
    });

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}: Could not fetch ${url}`);
    }

    const html = await res.text();
    const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
    const descMatch = html.match(
      /<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i
    );
    const ogImageMatch = html.match(
      /<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i
    );

    const title = titleMatch?.[1]?.trim() ?? null;
    const description = descMatch?.[1]?.trim() ?? null;
    const hasOgImage = Boolean(ogImageMatch?.[1]);

    // Calculate honest score out of 100
    let score = 0;
    if (title) score += 40;
    if (description) score += 40;
    if (hasOgImage) score += 20;

    return {
      url,
      score,
      title,
      description,
      hasOgImage,
      status: score >= 80 ? 'Ready to Share' : 'Needs Meta Tags',
    };
  },
});