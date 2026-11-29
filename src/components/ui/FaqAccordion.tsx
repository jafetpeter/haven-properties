"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import type { FaqItem } from "@/types/property";

interface FaqAccordionProps {
  items: FaqItem[];
}

/**
 * Accessible hairline-divided FAQ accordion with explicit aria-expanded state.
 */
export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-hairline border-y border-hairline">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        const triggerId = `faq-trigger-${item.id}`;

        return (
          <div key={item.id}>
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-olive cursor-pointer"
              >
                <span className="font-serif text-[22px] font-normal leading-snug text-ink sm:text-[24px]">
                  {item.question}
                </span>
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-hairline bg-surface text-ink">
                  {isOpen ? (
                    <Minus className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  ) : (
                    <Plus className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  )}
                </span>
              </button>
            </h3>

            {isOpen ? (
              <div
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                className="pb-6 pr-12 text-[15px] leading-[1.75] text-ink-secondary"
              >
                {item.answer}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
