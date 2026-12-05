"use client";

import React, { useRef, useState } from "react";

export interface TabItem {
  id: string;
  label: string;
  content: React.ReactNode;
}

interface TabsProps {
  items: TabItem[];
  ariaLabel: string;
}

export function Tabs({ items, ariaLabel }: TabsProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const focusAndSelect = (nextIndex: number) => {
    setActiveIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const lastIndex = items.length - 1;

    switch (e.key) {
      case "ArrowRight": {
        e.preventDefault();
        const next = index === lastIndex ? 0 : index + 1;
        focusAndSelect(next);
        break;
      }
      case "ArrowLeft": {
        e.preventDefault();
        const prev = index === 0 ? lastIndex : index - 1;
        focusAndSelect(prev);
        break;
      }
      case "Home": {
        e.preventDefault();
        focusAndSelect(0);
        break;
      }
      case "End": {
        e.preventDefault();
        focusAndSelect(lastIndex);
        break;
      }
    }
  };

  return (
    <div className="w-full rounded-lg border border-slate-200 bg-white p-4">
      <div role="tablist" aria-label={ariaLabel} className="flex gap-2 border-b border-slate-200 pb-2">
        {items.map((item, idx) => {
          const isSelected = idx === activeIndex;
          const tabId = `tab-${item.id}`;
          const panelId = `panel-${item.id}`;

          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              id={tabId}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={panelId}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveIndex(idx)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`rounded-md px-3 py-1.5 text-sm font-medium focus:outline-2 focus:outline-blue-600 ${
                isSelected
                  ? "bg-blue-600 text-white"
                  : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {items.map((item, idx) => {
        const isSelected = idx === activeIndex;
        return (
          <div
            key={item.id}
            id={`panel-${item.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${item.id}`}
            hidden={!isSelected}
            tabIndex={0}
            className="pt-4 text-sm text-slate-800 focus:outline-2 focus:outline-blue-600"
          >
            {item.content}
          </div>
        );
      })}
    </div>
  );
}