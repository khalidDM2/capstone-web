import { convertToModelMessages, streamText, type UIMessage } from "ai";
import { AI_CONFIG } from "@/lib/ai-config";

// Allow up to 30s for longer streaming responses on Vercel
export const maxDuration = 30;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { messages?: UIMessage[] };

    if (!Array.isArray(body.messages)) {
      return Response.json(
        { error: "Invalid request payload: 'messages' array is required." },
        { status: 400 }
      );
    }

    // Trim conversation history to the latest 20 messages to control latency and token cost
    const recentMessages = body.messages.slice(-20);

    const result = streamText({
      model: AI_CONFIG.model,
      system: AI_CONFIG.systemPrompt,
      messages: await convertToModelMessages(recentMessages),
      maxOutputTokens: AI_CONFIG.maxOutputTokens,
      temperature: AI_CONFIG.temperature,
      // Propagate client abort signal when user clicks Stop or disconnects
      abortSignal: request.signal,
    });

    return result.toUIMessageStreamResponse({
      onError: (err) => {
        console.error("[/api/chat] Anthropic stream error:", err);
        return err instanceof Error ? err.message : String(err);
      },
    });
  } catch (error) {
    console.error("[/api/chat] Streaming error:", error);
    return Response.json(
      { error: "Unable to stream response right now. Please try again." },
      { status: 500 }
    );
  }
}