import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer role="contentinfo" style={{ background: 'var(--ink)', color: 'var(--white)', padding: '80px 40px', marginTop: '100px', borderTopLeftRadius: '60px', borderTopRightRadius: '60px', position: 'relative', overflow: 'hidden' }}>
      
      {/* Decorative Blob */}
      <div className="blob blob-pink" style={{ top: '-20%', right: '-10%', width: '40%', height: '150%', opacity: 0.15 }} aria-hidden="true"></div>

      <div className="wrap" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '40px', position: 'relative', zIndex: 1 }}>
        
        {/* Brand Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <Link to="/" style={{ color: 'var(--white)', textDecoration: 'none', fontSize: '32px', fontWeight: 800, fontFamily: "'Caveat', cursive" }}>
            Picbuu
          </Link>
          <p style={{ margin: 0, fontSize: '16px', color: 'rgba(255,255,255,0.7)', lineHeight: 1.6 }}>
            Free, fast, and completely private browser-based image tools for everyone.
          </p>
          <svg className="squiggle" width="100" height="20" viewBox="0 0 140 20" fill="none" style={{ color: 'var(--yellow)', marginTop: '8px' }} aria-hidden="true">
            <path className="wiggle" d="M2 14 C 20 2, 38 22, 56 10 S 92 2, 110 12 S 130 18, 138 8" stroke="currentColor" strokeWidth="3" fill="none"/>
          </svg>
        </div>
        
        {/* Tools Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h4 style={{ margin: 0, fontSize: '18px', color: 'var(--pink)' }}>Tools</h4>
          <Link to="/tools/social-media-image-resizer" style={{ color: 'var(--white)', textDecoration: 'none', fontSize: '15px', transition: 'color 0.2s' }}>Social Media Image Resizer</Link>
          <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '15px' }}>Image Compressor (Soon)</span>
          <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '15px' }}>Image Cropper (Soon)</span>
          <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '15px' }}>PNG to JPG (Soon)</span>
          <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '15px' }}>Background Remover (Soon)</span>
        </div>

        {/* Company Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h4 style={{ margin: 0, fontSize: '18px', color: 'var(--yellow)' }}>Company</h4>
          <Link to="/about" style={{ color: 'var(--white)', textDecoration: 'none', fontSize: '15px', transition: 'color 0.2s' }}>About Us</Link>
          <Link to="/contact" style={{ color: 'var(--white)', textDecoration: 'none', fontSize: '15px', transition: 'color 0.2s' }}>Contact</Link>
          <Link to="/tools" style={{ color: 'var(--white)', textDecoration: 'none', fontSize: '15px', transition: 'color 0.2s' }}>All Tools</Link>
        </div>

        {/* Legal Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h4 style={{ margin: 0, fontSize: '18px', color: 'var(--cyan)' }}>Legal</h4>
          <Link to="/terms" style={{ color: 'var(--white)', textDecoration: 'none', fontSize: '15px', transition: 'color 0.2s' }}>Terms of Service</Link>
          <Link to="/privacy-policy" style={{ color: 'var(--white)', textDecoration: 'none', fontSize: '15px', transition: 'color 0.2s' }}>Privacy Policy</Link>
          <Link to="/cookie-policy" style={{ color: 'var(--white)', textDecoration: 'none', fontSize: '15px', transition: 'color 0.2s' }}>Cookie Policy</Link>
        </div>

      </div>

      <div className="wrap" style={{ marginTop: '80px', paddingTop: '32px', borderTop: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', position: 'relative', zIndex: 1 }}>
        <p style={{ margin: 0, fontSize: '14px', color: 'rgba(255,255,255,0.5)' }}>
          &copy; {new Date().getFullYear()} Picbuu. All rights reserved.
        </p>
        <div style={{ display: 'flex', gap: '16px' }}>
          {/* Social Icons (Placeholders) */}
          <span style={{ width: '32px', height: '32px', borderRadius: '16px', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--white)" strokeWidth="2"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
          </span>
          <span style={{ width: '32px', height: '32px', borderRadius: '16px', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--white)" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
