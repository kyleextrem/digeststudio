'use client';

import { useId, useState, type ReactNode, type KeyboardEvent } from 'react';
import { Minus, Plus } from 'lucide-react';

/**
 * Accessible accordion: answers stay in the SSR/DOM HTML for crawlers,
 * while collapsed panels use the native `hidden` attribute so assistive
 * technology does not announce them until expanded.
 */
export function FaqAccordionItem({
  question,
  children,
  defaultOpen = false,
}: {
  question: string;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();
  const buttonId = useId();

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setOpen((value) => !value);
    }
  };

  return (
    <div className="border-b border-[#ececec]">
      <h3 className="m-0">
        <button
          type="button"
          id={buttonId}
          onClick={() => setOpen((value) => !value)}
          onKeyDown={onKeyDown}
          className="flex w-full items-center justify-between gap-6 py-6 text-left md:py-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2"
          aria-expanded={open}
          aria-controls={panelId}
        >
          <span className="font-heading text-lg font-bold tracking-tight text-accent md:text-xl">
            {question}
          </span>
          {open ? (
            <Minus className="h-5 w-5 shrink-0 text-primary md:h-6 md:w-6" aria-hidden />
          ) : (
            <Plus className="h-5 w-5 shrink-0 text-accent/30 md:h-6 md:w-6" aria-hidden />
          )}
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        hidden={!open}
        className="pb-6 pr-10 text-[15px] leading-relaxed text-accent/55 md:pb-7 md:text-base [&_a]:font-medium [&_a]:text-accent [&_a]:underline [&_a]:underline-offset-4 [&_a]:hover:text-primary"
      >
        {children}
      </div>
    </div>
  );
}

export function OfferFaqItem({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonId = useId();

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setOpen((value) => !value);
    }
  };

  return (
    <div className="border-b border-[#ececec]">
      <h3 className="m-0">
        <button
          type="button"
          id={buttonId}
          onClick={() => setOpen((value) => !value)}
          onKeyDown={onKeyDown}
          className="flex w-full items-center justify-between gap-4 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2"
          aria-expanded={open}
          aria-controls={panelId}
        >
          <span className="font-heading text-base font-semibold tracking-tight text-accent md:text-lg">
            {question}
          </span>
          {open ? (
            <Minus className="h-5 w-5 shrink-0 text-primary" aria-hidden />
          ) : (
            <Plus className="h-5 w-5 shrink-0 text-accent/30" aria-hidden />
          )}
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        hidden={!open}
        className="pb-5 pr-8 text-[15px] leading-relaxed text-accent/55"
      >
        <p>{answer}</p>
      </div>
    </div>
  );
}
