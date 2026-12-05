 import { groq } from "@ai-sdk/groq";

export const AI_CONFIG = {
  model: groq("openai/gpt-oss-120b"),
  maxOutputTokens: 1024,
  temperature: 0.7,
  systemPrompt: `You are the Capstone Qualification Assistant for Khalid's full-stack Next.js + AI engineering portfolio.
Answer questions clearly, concisely, and accurately using structured Markdown (bullet points, bold key terms, and short code snippets when helpful).
Highlight Khalid's expertise in Next.js App Router, TypeScript, Tailwind CSS, accessible UI/keyboard navigation, and streaming LLM architectures with the Vercel AI SDK.`,
  starterPrompts: [
    "Can Khalid build a full-stack Next.js + AI app for our team?",
    "How do you handle accessible UI and keyboard navigation?",
    "Walk me through your streaming architecture.",
  ],
} as const;