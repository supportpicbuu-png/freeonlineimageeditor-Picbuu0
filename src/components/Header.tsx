import React from 'react';

const Header: React.FC = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="reveal" role="banner">
      <div className="logo">
        <span className="dot" aria-hidden="true"></span>
        Rezixy
      </div>
      <nav role="navigation" aria-label="Main navigation">
        <a href="#platforms" onClick={(e) => { e.preventDefault(); scrollTo('platforms'); }} tabIndex={0}>
          Platforms
        </a>
        <a href="#workspace" onClick={(e) => { e.preventDefault(); scrollTo('workspace'); }} tabIndex={0}>
          How it works
        </a>
        <a href="#faq" onClick={(e) => { e.preventDefault(); scrollTo('faq'); }} tabIndex={0}>
          FAQ
        </a>
        <a className="nav-cta" href="#upload" onClick={(e) => { e.preventDefault(); scrollTo('upload'); }} tabIndex={0} style={{ display: 'flex', gap: '8px', alignItems: 'center', background: 'transparent', padding: 0, color: 'var(--white)', fontFamily: "'Caveat', cursive", fontSize: '28px' }}>
          <span style={{ position: 'relative' }}>
            try free
            <svg className="doodle" width="100%" height="8" viewBox="0 0 100 8" style={{ bottom: '-4px', left: 0, color: 'var(--pink)' }} preserveAspectRatio="none" aria-hidden="true">
              <path className="wiggle" d="M0 4 C 30 6, 70 2, 100 4" stroke="currentColor" strokeWidth="3" fill="none" />
            </svg>
          </span>
          <span style={{ position: 'relative' }}>
            no signup
            <svg className="doodle" width="100%" height="8" viewBox="0 0 100 8" style={{ bottom: '-4px', left: 0, color: 'var(--yellow)' }} preserveAspectRatio="none" aria-hidden="true">
              <path className="wiggle" d="M0 4 C 30 2, 60 6, 100 4" stroke="currentColor" strokeWidth="3" fill="none" />
            </svg>
          </span>
        </a>
      </nav>
    </header>
  );
};

export default Header;
