 import { groq } from '@ai-sdk/groq';
import { streamText, convertToModelMessages, stepCountIs } from 'ai';
import { analyzeMeta, comparePages } from '@/lib/tools/analyzeMeta';

export const maxDuration = 30;

const SYSTEM_PROMPT = `You are the Portfolio & Web SEO/Meta Scout, a focused technical assistant that audits public web pages and drafts actionable HTML meta-tag fixes.

WORKFLOW:
1. Never guess or fabricate a webpage's title, description, or Open Graph tags. Whenever a user provides a URL, ALWAYS call analyzeMeta first.
2. When a user asks to compare two URLs, ALWAYS call comparePages.
3. State the numeric score (0-100), list missing or weak tags with character counts, and provide copy-ready <title> and <meta> HTML fixes.
4. Keep title recommendations under 60 characters and meta descriptions between 120-155 characters.

STRICT RULES & GUARDRAILS:
- Only fetch public http:// or https:// URLs. Never attempt to fetch localhost, 127.0.0.1, or private IP addresses.
- If a tool returns an error (timeout, HTTP 4xx/5xx, DNS failure, or security block), report the exact error clearly and NEVER invent fallback metadata.
- Never claim to modify files, push code to GitHub, or deploy changes directly; only output copy-ready HTML snippets for the user to review and apply.`;

export async function POST(req: Request) {
  try {
    if (!process.env.GROQ_API_KEY) {
      return new Response('Missing GROQ_API_KEY in environment variables.', { status: 500 });
    }

    const { messages } = await req.json();

    const result = streamText({
      model: groq('llama-3.3-70b-versatile'),
      system: SYSTEM_PROMPT,
      messages: await convertToModelMessages(messages),
      tools: {
        analyzeMeta,
        comparePages,
      },
      stopWhen: stepCountIs(5),
    });

    return result.toUIMessageStreamResponse({
      onError: (error) => {
        console.error('Stream Error:', error);
        if (error instanceof Error) {
          return `${error.name}: ${error.message}`;
        }
        return String(error);
      },
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? `${err.name}: ${err.message}` : 'Unknown server error';
    console.error('Chat API Error:', err);
    return new Response(message, { status: 500 });
  }
}