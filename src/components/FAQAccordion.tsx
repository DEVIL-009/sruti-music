import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export type FAQItem = { question: string; answer: string };

export function FAQAccordion({ items, idPrefix = 'faq' }: { items: FAQItem[]; idPrefix?: string }) {
  const [openItem, setOpenItem] = useState<number | null>(null);

  return (
    <div className="faq-list">
      {items.map((item, index) => {
        const isOpen = openItem === index;
        const answerId = `${idPrefix}-answer-${index}`;
        return (
          <article className={`faq-item${isOpen ? ' faq-item--open' : ''}`} key={item.question}>
            <h3>
              <button
                className="faq-question"
                type="button"
                aria-expanded={isOpen}
                aria-controls={answerId}
                onClick={() => setOpenItem(isOpen ? null : index)}
              >
                {item.question}
                <ChevronDown size={18} aria-hidden="true" />
              </button>
            </h3>
            <div
              className={`faq-answer${isOpen ? ' faq-answer--open' : ''}`}
              id={answerId}
              aria-hidden={!isOpen}
            >
              <div className="faq-answer-inner"><p>{item.answer}</p></div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
