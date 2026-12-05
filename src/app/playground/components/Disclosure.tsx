"use client";

import React, { useId, useState } from "react";

interface DisclosureProps {
  summary: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export function Disclosure({ summary, children, defaultOpen = false }: DisclosureProps) {
  const [isOpen, setIsOpen] = useState<boolean>(defaultOpen);
  const panelId = useId();

  return (
    <div className="rounded-lg border border-slate-200 bg-white">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-semibold text-slate-900 hover:bg-slate-50 focus:outline-2 focus:outline-blue-600"
      >
        <span>{summary}</span>
        <span aria-hidden="true" className="text-blue-600">
          {isOpen ? "−" : "+"}
        </span>
      </button>

      <div
        id={panelId}
        hidden={!isOpen}
        className="border-t border-slate-200 px-4 py-3 text-sm text-slate-700"
      >
        {children}
      </div>
    </div>
  );
}