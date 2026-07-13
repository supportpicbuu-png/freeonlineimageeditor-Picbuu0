import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer role="contentinfo">
      <svg className="doodle" width="34" height="34" viewBox="0 0 34 34" fill="none" style={{ position: 'relative', display: 'inline-block', color: 'var(--yellow)', marginBottom: '6px' }} aria-hidden="true">
        <path className="wiggle" d="M17 2 L20 13 L31 17 L20 21 L17 32 L14 21 L3 17 L14 13 Z" stroke="currentColor" strokeWidth="2.2" fill="none"/>
      </svg>
      <svg className="squiggle" width="140" height="20" viewBox="0 0 140 20" fill="none" style={{ display: 'block', margin: '0 auto' }} aria-hidden="true">
        <path className="wiggle" d="M2 14 C 20 2, 38 22, 56 10 S 92 2, 110 12 S 130 18, 138 8" stroke="currentColor" strokeWidth="2.4" fill="none"/>
      </svg>
      <p>made with ✦ love, zero uploads, and a little too much coffee</p>
    </footer>
  );
};

export default Footer;
