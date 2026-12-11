 # CapstoneApp — AI Portfolio Assistant & Generative UI Meta Auditor

An interactive AI chat application built with **Next.js (App Router)**, **Vercel AI SDK**, and **Groq**. In addition to streaming markdown responses, the assistant uses Generative UI tool calling (`analyzeMeta`) to inspect live URLs and render interactive SEO & Social Meta Audit cards across all four tool lifecycle states.

---

## Features

- **Streaming AI Chat (`/chat`):** Real-time token streaming powered by `@ai-sdk/groq` (`openai/gpt-oss-120b`) and `@ai-sdk/react` (`useChat`).
- **Generative UI Tool Calling (`analyzeMeta`):** Automatically invokes a server-side URL metadata auditor when asked to inspect or audit a link.
- **4-State Tool Lifecycle UI (`MetaAuditCard`):** Handles `input-streaming`, `input-available`, `output-available`, and `output-error` states with dedicated visual feedback.
- **1-Click Starter Prompts:** Built-in prompt buttons on `/chat` to test both a valid live deployment and an unreachable URL error state.

---

## Project Structure

```text
src/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts          # Streaming POST handler with analyzeMeta tool & stepCountIs(3)
│   └── chat/
│       └── page.tsx              # Chat route page
├── components/
│   └── chat/
│       ├── MetaAuditCard.tsx     # 4-state Generative UI component for meta audits
│       ├── StreamingChat.tsx     # Main chat interface & tool part renderer
│       └── StreamingMarkdown.tsx # Markdown renderer for assistant responses
└── lib/
    └── tools/
        └── analyzeMeta.ts        # Zod-validated server-side URL meta tag analyzer