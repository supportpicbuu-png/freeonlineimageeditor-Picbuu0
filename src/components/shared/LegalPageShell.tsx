import React, { useEffect, useState } from 'react';
import Header from './Header';
import Footer from './Footer';

interface LegalPageProps {
  title: string;
  lastUpdated: string;
  sections: { id: string; title: string; content: React.ReactNode }[];
}

const LegalPageShell: React.FC<LegalPageProps> = ({ title, lastUpdated, sections }) => {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveId(section.id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Header />
      <main className="legal-shell wrap" style={{ marginTop: '80px', marginBottom: '80px', display: 'flex', gap: '40px', alignItems: 'flex-start' }}>
        <aside className="legal-toc">
          <div style={{ position: 'sticky', top: '100px' }}>
            <h4 style={{ fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--ink-soft)', marginBottom: '16px' }}>Contents</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {sections.map(section => (
                <li key={section.id}>
                  <button 
                    onClick={() => scrollTo(section.id)}
                    className={`toc-link ${activeId === section.id ? 'active' : ''}`}
                    style={{
                      background: 'none', border: 'none', padding: 0, textAlign: 'left', cursor: 'pointer',
                      fontSize: '15px', fontWeight: activeId === section.id ? 700 : 500,
                      color: activeId === section.id ? 'var(--pink)' : 'var(--ink-soft)',
                      transition: 'color 0.2s'
                    }}
                  >
                    {section.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>
        <div className="legal-content" style={{ flex: 1, maxWidth: '720px' }}>
          <h1 style={{ fontFamily: "'Caveat', cursive", fontSize: '56px', lineHeight: 1.1, margin: '0 0 8px' }}>{title}</h1>
          <p style={{ color: 'var(--ink-soft)', fontWeight: 500, marginBottom: '40px' }}>Last Updated: {lastUpdated}</p>
          
          <div className="legal-body">
            {sections.map((section, index) => (
              <section key={section.id} id={section.id} style={{ marginBottom: '48px', scrollMarginTop: '100px' }}>
                <h2 style={{ fontSize: '24px', fontWeight: 800, marginBottom: '16px' }}>{index + 1}. {section.title}</h2>
                <div style={{ fontSize: '15.5px', lineHeight: 1.7, color: 'var(--ink)' }}>
                  {section.content}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default LegalPageShell;
