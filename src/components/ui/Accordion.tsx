'use client';
import { useState } from 'react';

interface AccordionItem { question: string; answer: string }
interface AccordionProps { items: AccordionItem[]; multiOpen?: boolean }

export default function Accordion({ items, multiOpen = false }: AccordionProps) {
  const [openSet, setOpenSet] = useState<Set<number>>(new Set());

  const toggle = (i: number) => {
    setOpenSet((prev) => {
      const next = new Set(multiOpen ? prev : []);
      prev.has(i) ? next.delete(i) : next.add(i);
      return next;
    });
  };

  return (
    <div className="divide-y divide-light-border dark:divide-dark-border">
      {items.map((item, i) => (
        <div key={i}>
          <button
            aria-expanded={openSet.has(i)}
            onClick={() => toggle(i)}
            className="flex w-full items-center justify-between py-5 text-left font-semibold text-light-text dark:text-white"
          >
            {item.question}
            <span className={`ml-4 text-brand-cyan transition-transform ${openSet.has(i) ? 'rotate-45' : ''}`}>+</span>
          </button>
          {openSet.has(i) && (
            <p className="pb-5 text-body text-light-muted dark:text-dark-muted">{item.answer}</p>
          )}
        </div>
      ))}
    </div>
  );
}
