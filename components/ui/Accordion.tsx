"use client";

import { useId, useState } from "react";
import Link from "next/link";

export type AccordionItem = { q: string; a: string; link?: { href: string; label: string } };

/**
 * FAQ list; one item open at a time, smooth height animation.
 * Every answer is always in the HTML (closed ones are collapsed with CSS), so search engines
 * can read the answers and they match the FAQ structured data.
 */
export function Accordion({ items }: { items: AccordionItem[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const base = useId();

  return (
    <div className="divide-y divide-border rounded-2xl border border-border bg-surface/80 backdrop-blur-sm">
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `${base}-panel-${i}`;
        return (
          <div key={item.q}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left font-medium transition-colors hover:text-moon"
              >
                {item.q}
                <span
                  aria-hidden
                  className={`relative h-4 w-4 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                >
                  <span className="absolute left-0 top-1/2 h-px w-4 bg-current" />
                  <span className="absolute left-1/2 top-0 h-4 w-px bg-current" />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              inert={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-6 pb-6 text-muted leading-relaxed">
                  {item.a}
                  {item.link && (
                    <>
                      {" "}
                      <Link href={item.link.href} className="text-accent underline underline-offset-4 hover:no-underline">
                        {item.link.label}
                      </Link>
                    </>
                  )}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
