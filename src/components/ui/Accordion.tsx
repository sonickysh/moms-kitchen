import type { ReactNode } from 'react';

export type AccordionEntry = { id: string; question: string; answer: ReactNode };

export default function Accordion({ entries }: { entries: AccordionEntry[] }) {
  return (
    <div className="space-y-3">
      {entries.map((e) => (
        <details
          key={e.id}
          className="group overflow-hidden rounded-2xl border border-ink/15 bg-white shadow-sm transition-shadow open:border-brand/40 open:shadow-md"
        >
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 font-bold marker:hidden [&::-webkit-details-marker]:hidden group-open:bg-calamansi/15">
            <span>{e.question}</span>
            <span
              aria-hidden
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand/10 text-xl font-bold leading-none text-brand group-open:bg-brand group-open:text-white"
            >
              <span className="group-open:hidden">+</span>
              <span className="hidden group-open:inline">−</span>
            </span>
          </summary>
          <div className="border-t border-ink/10 px-4 py-3 text-sm leading-relaxed text-ink/80">
            {e.answer}
          </div>
        </details>
      ))}
    </div>
  );
}