import React from "react";
import { StreamingChat } from "@/components/chat/StreamingChat";

export const metadata = {
  title: "AI Qualification Chat | CapstoneApp",
  description: "Live streaming qualification and architecture assistant powered by Groq.",
};

export default function ChatPage() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-4 px-4 py-6 sm:px-6">
      <div>
        <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">
          AI Qualification & Architecture Chat
        </h1>
        <p className="mt-1 text-xs text-slate-600 sm:text-sm">
          Interactive streaming assistant built with Next.js App Router, Vercel AI SDK, and Groq.
        </p>
      </div>

      <StreamingChat />
    </main>
  );
}