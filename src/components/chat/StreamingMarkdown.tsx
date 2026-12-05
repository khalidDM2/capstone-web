"use client";

import React from "react";

interface StreamingMarkdownProps {
  content: string;
  isStreaming?: boolean;
}

/**
 * Buffers and safely renders markdown during live token streaming.
 * Automatically closes dangling triple-backtick code fences so half-streamed
 * code blocks never corrupt surrounding message layout.
 */
export function StreamingMarkdown({ content, isStreaming = false }: StreamingMarkdownProps) {
  // Count triple-backtick fences; if odd while streaming, append a temporary closing fence
  const fenceMatches = content.match(/```/g);
  const hasUnclosedFence = fenceMatches !== null && fenceMatches.length % 2 !== 0;
  const normalized = hasUnclosedFence ? `${content}\n\`\`\`` : content;

  // Split by fenced code blocks first
  const segments = normalized.split(/(```[\s\S]*?```)/g);

  return (
    <div className="space-y-2.5 text-sm leading-relaxed break-words">
      {segments.map((segment, idx) => {
        if (!segment) return null;

        // Fenced code block
        if (segment.startsWith("```") && segment.endsWith("```")) {
          const lines = segment.slice(3, -3).split("\n");
          const lang = lines[0]?.trim() || "code";
          const codeBody = lines.slice(1).join("\n");

          return (
            <div
              key={idx}
              className="overflow-hidden rounded-lg border border-slate-700 bg-slate-900 text-slate-100"
            >
              <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950 px-3 py-1.5 text-[11px] font-mono text-slate-400">
                <span>{lang}</span>
                {isStreaming && idx === segments.length - 1 && (
                  <span className="text-blue-400">streaming…</span>
                )}
              </div>
              <pre className="overflow-x-auto p-3 font-mono text-xs leading-relaxed">
                <code>{codeBody}</code>
              </pre>
            </div>
          );
        }

        // Standard prose & bullet blocks
        const paragraphs = segment.trim().split(/\n{2,}/);
        return paragraphs.map((block, pIdx) => {
          const lines = block.split("\n");
          const isBulletList = lines.every((l) => /^(\s*[-*]|\s*\d+\.)\s+/.test(l));

          if (isBulletList) {
            return (
              <ul key={`${idx}-${pIdx}`} className="list-disc space-y-1 pl-5">
                {lines.map((line, lIdx) => (
                  <li key={lIdx}>{renderInlineFormatting(line.replace(/^(\s*[-*]|\s*\d+\.)\s+/, ""))}</li>
                ))}
              </ul>
            );
          }

          return (
            <p key={`${idx}-${pIdx}`} className="whitespace-pre-wrap">
              {renderInlineFormatting(block)}
            </p>
          );
        });
      })}
    </div>
  );
}

function renderInlineFormatting(text: string): React.ReactNode[] {
  // Split inline `code` and **bold** safely without breaking on unclosed asterisks
  const tokens = text.split(/(`[^`\n]+`|\*\*[^*\n]+\*\*)/g);
  return tokens.map((token, i) => {
    if (token.startsWith("`") && token.endsWith("`") && token.length > 2) {
      return (
        <code
          key={i}
          className="rounded bg-slate-200/80 px-1.5 py-0.5 font-mono text-xs text-slate-900"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    if (token.startsWith("**") && token.endsWith("**") && token.length > 4) {
      return (
        <strong key={i} className="font-semibold">
          {token.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={i}>{token}</React.Fragment>;
  });
}