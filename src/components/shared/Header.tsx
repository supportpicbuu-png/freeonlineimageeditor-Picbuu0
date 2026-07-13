import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        headerRef.current && !headerRef.current.contains(event.target as Node) &&
        menuRef.current && !menuRef.current.contains(event.target as Node)
      ) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleMenu = (e: React.MouseEvent) => {
    // Prevent toggle if clicking on the logo specifically, let logo navigate
    if ((e.target as HTMLElement).closest('.logo')) return;
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div style={{ position: 'sticky', top: 0, zIndex: 9999 }}>
      {/* Header Bar */}
      <header 
        ref={headerRef}
        onClick={toggleMenu}
        className="reveal" 
        role="banner" 
        style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          position: 'relative',
          cursor: 'pointer',
          background: 'var(--ink)',
          padding: '12px 20px',
          borderBottom: isMenuOpen ? '1px solid rgba(255,255,255,0.1)' : 'none'
        }}
      >
        {/* Hamburger Menu (Left) */}
        <button 
          style={{ position: 'absolute', left: '20px', background: 'transparent', border: 'none', cursor: 'pointer', padding: '8px', display: 'flex', flexDirection: 'column', gap: '6px' }}
          aria-label="Toggle menu"
        >
          <span style={{ display: 'block', width: '28px', height: '3px', background: 'var(--white)', borderRadius: '3px', transition: 'transform 0.3s', transform: isMenuOpen ? 'translateY(9px) rotate(45deg)' : 'none' }}></span>
          <span style={{ display: 'block', width: '28px', height: '3px', background: 'var(--white)', borderRadius: '3px', transition: 'opacity 0.3s', opacity: isMenuOpen ? 0 : 1 }}></span>
          <span style={{ display: 'block', width: '28px', height: '3px', background: 'var(--white)', borderRadius: '3px', transition: 'transform 0.3s', transform: isMenuOpen ? 'translateY(-9px) rotate(-45deg)' : 'none' }}></span>
        </button>

        {/* Centered Text Logo */}
        <Link to="/" className="logo" style={{ textDecoration: 'none', fontSize: '28px', color: 'var(--white)', display: 'block', margin: '0 auto', cursor: 'pointer' }}>
          Picsbuu
        </Link>
      </header>

      {/* Banner Dropdown Menu */}
      <div 
        ref={menuRef}
        style={{ 
          position: 'absolute', 
          top: '100%', 
          left: 0, 
          width: '100%', 
          background: 'var(--ink)', 
          boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
          borderBottomLeftRadius: '24px',
          borderBottomRightRadius: '24px',
          overflow: 'hidden',
          transformOrigin: 'top',
          transform: isMenuOpen ? 'scaleY(1)' : 'scaleY(0)', 
          opacity: isMenuOpen ? 1 : 0,
          transition: 'transform 0.3s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.3s ease',
          display: 'flex',
          flexDirection: 'column',
          padding: isMenuOpen ? '32px 20px' : '0 20px',
          border: isMenuOpen ? '1px solid rgba(255,255,255,0.1)' : 'none',
          borderTop: 'none'
        }}
      >
        <nav className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'center' }}>
          <Link to="/" onClick={() => setIsMenuOpen(false)} style={{ fontSize: '24px', fontWeight: 700, textDecoration: 'none', color: 'var(--white)', transition: 'color 0.2s' }}>Home</Link>
          <Link to="/tools" onClick={() => setIsMenuOpen(false)} style={{ fontSize: '24px', fontWeight: 700, textDecoration: 'none', color: 'var(--white)', transition: 'color 0.2s' }}>All Tools</Link>
          <Link to="/tools/social-media-image-resizer" onClick={() => setIsMenuOpen(false)} style={{ fontSize: '24px', fontWeight: 700, textDecoration: 'none', color: 'var(--pink)', transition: 'color 0.2s' }}>Social Media Image Resizer</Link>
          <Link to="/about" onClick={() => setIsMenuOpen(false)} style={{ fontSize: '24px', fontWeight: 700, textDecoration: 'none', color: 'var(--white)', transition: 'color 0.2s' }}>About Us</Link>
          <Link to="/contact" onClick={() => setIsMenuOpen(false)} style={{ fontSize: '24px', fontWeight: 700, textDecoration: 'none', color: 'var(--white)', transition: 'color 0.2s' }}>Contact</Link>
        </nav>
      </div>
    </div>
  );
};

export default Header;
