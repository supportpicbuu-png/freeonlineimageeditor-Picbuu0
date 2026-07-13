import React from 'react';
import Accordion from './shared/Accordion';
import FAQ_DATA from '../data/faqData';
import type { FAQItem } from '../data/faqData';

interface FAQSectionProps {
  faqs?: FAQItem[];
}

const FAQSection: React.FC<FAQSectionProps> = ({ faqs = FAQ_DATA }) => {
  return (
    <section className="full-bleed" style={{ background: '#fbfaff', padding: '100px 20px', marginBottom: '100px', position: 'relative', overflow: 'hidden', borderTop: '2px solid var(--line)', borderBottom: '2px solid var(--line)' }}>
      {/* Watermarks */}
      <div style={{ position: 'absolute', top: '10%', left: '5%', opacity: 0.03, transform: 'rotate(-10deg)', pointerEvents: 'none' }}>
        <span style={{ fontSize: '300px', fontWeight: 900, color: 'var(--ink)' }}>?</span>
      </div>
      <div style={{ position: 'absolute', bottom: '10%', right: '5%', opacity: 0.03, transform: 'rotate(10deg)', pointerEvents: 'none' }}>
        <span style={{ fontSize: '300px', fontWeight: 900, color: 'var(--ink)' }}>?</span>
      </div>
      
      <div className="wrap" style={{ maxWidth: '800px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <span className="step-marker" style={{ fontSize: '46px', color: 'var(--yellow)' }}>got questions?</span>
          <h2 style={{ fontSize: '42px', margin: '0' }}>Frequently Asked Questions</h2>
        </div>
        <div style={{ width: '100%' }}>
          <Accordion items={faqs.map(f => ({ title: f.question, content: <p style={{ margin: 0, fontSize: '16px', lineHeight: 1.6, color: 'var(--ink-soft)' }}>{f.answer}</p> }))} />
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
