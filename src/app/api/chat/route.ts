import { createGroq } from '@ai-sdk/groq';
import { convertToModelMessages, stepCountIs, streamText, UIMessage } from 'ai';
import { analyzeMetaTool } from '@/lib/tools/analyzeMeta';

const groq = createGroq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  const result = streamText({
    model: groq('openai/gpt-oss-120b'),
    system:
      'You are a helpful portfolio assistant for Khalid. When a user asks you to audit, check, or inspect a URL, call the analyzeMeta tool and then briefly summarize the score.',
    messages: await convertToModelMessages(messages),
    tools: {
      analyzeMeta: analyzeMetaTool,
    },
    stopWhen: stepCountIs(3),
  });

  return result.toUIMessageStreamResponse();
}