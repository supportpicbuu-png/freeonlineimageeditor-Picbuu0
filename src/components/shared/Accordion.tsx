import React, { useState } from 'react';

export interface AccordionItem {
  title: string;
  content: React.ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
}

const Accordion: React.FC<AccordionProps> = ({ items }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="apple-accordion">
      {items.map((item, i) => (
        <div key={i} className={`apple-accordion-item ${openIndex === i ? 'open' : ''}`}>
          <button 
            className="apple-accordion-header" 
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            aria-expanded={openIndex === i}
          >
            {item.title}
            <span className="apple-accordion-icon" aria-hidden="true">+</span>
          </button>
          <div className="apple-accordion-content">
            <div className="apple-accordion-content-inner">
              <div>
                {item.content}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Accordion;
