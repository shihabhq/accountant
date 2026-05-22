"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

type FaqItem = {
  question: string;
  answer: string;
};

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="flex flex-col gap-0">
      {items.map((item, i) => (
        <div
          key={i}
          className="border-b"
          style={{ borderColor: "var(--color-border)" }}
        >
          <button
            className="w-full flex items-center justify-between py-5 text-left"
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
          >
            <span
              className="font-medium pr-4"
              style={{ color: "var(--color-ink)" }}
            >
              {item.question}
            </span>
            <ChevronDown
              size={18}
              className="shrink-0 transition-transform duration-[220ms]"
              style={{
                color: "var(--color-ink-muted)",
                transform: open === i ? "rotate(180deg)" : "rotate(0deg)",
              }}
            />
          </button>

          <div
            className="overflow-hidden transition-all duration-[220ms]"
            style={{ maxHeight: open === i ? "400px" : "0px" }}
          >
            <p
              className="pb-5 leading-relaxed"
              style={{ color: "var(--color-ink-muted)" }}
            >
              {item.answer}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
