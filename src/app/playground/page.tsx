"use client";

import React, { useState } from "react";
import { ModalDialog } from "./components/ModalDialog";
import { Tabs } from "./components/Tabs";
import { Disclosure } from "./components/Disclosure";

export default function PlaygroundPage() {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  return (
    <main className="mx-auto max-w-2xl space-y-8 bg-slate-50 p-8 text-slate-900">
      <header>
        <h1 className="text-2xl font-bold">ARIA Playground (Hand-Rolled)</h1>
        <p className="mt-1 text-sm text-slate-600">
          Test every control using only Tab, Shift+Tab, Enter, Space, Arrow keys, and Escape.
        </p>
      </header>

      {/* 1. Modal Dialog */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">1. Modal Dialog</h2>
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:outline-2 focus:outline-blue-600"
        >
          Open Verification Modal
        </button>

        <ModalDialog
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Deployment Health Check"
        >
          <p className="text-sm text-slate-700">
            Production endpoint <code>/health</code> returned 200 OK. Press Tab to cycle focus inside this dialog, or Escape to close and return focus.
          </p>
          <div className="mt-4 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="rounded border border-slate-300 px-3 py-1.5 text-sm font-medium hover:bg-slate-100 focus:outline-2 focus:outline-blue-600"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700 focus:outline-2 focus:outline-blue-600"
            >
              Confirm
            </button>
          </div>
        </ModalDialog>
      </section>

      {/* 2. Tabs */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">2. W3C ARIA Tabs</h2>
        <Tabs
          ariaLabel="Project Architecture Views"
          items={[
            {
              id: "overview",
              label: "Overview",
              content: "Use Left and Right Arrow keys, Home, or End to switch tabs.",
            },
            {
              id: "stack",
              label: "Tech Stack",
              content: "Next.js App Router, strict TypeScript, and Tailwind CSS.",
            },
            {
              id: "proof",
              label: "Live Proof",
              content: "Verified with automated build checks and keyboard-only audits.",
            },
          ]}
        />
      </section>

      {/* 3. Disclosure */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">3. Disclosure</h2>
        <Disclosure summary="Why build ARIA patterns by hand before installing a UI library?">
          Because reading generated wrapper code only makes sense once you understand focus traps,
          roving tabindex, and ARIA state attributes firsthand.
        </Disclosure>
      </section>
    </main>
  );
}