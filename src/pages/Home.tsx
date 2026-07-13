import React from 'react';
import Header from '../components/shared/Header';
import Footer from '../components/shared/Footer';
import Button from '../components/shared/Button';
import FAQSection from '../components/FAQSection';

const Doodles: React.FC = () => {
  const doodleData = Array.from({ length: 32 }).map((_, i) => ({
    top: `${Math.random() * 95}%`,
    left: `${Math.random() * 95}%`,
    color: i % 2 === 0 ? 'var(--pink)' : 'var(--yellow)',
    type: i % 4,
    delay: Math.random() * 2,
    scale: 0.6 + Math.random() * 0.8,
  }));

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: -1 }}>
      {doodleData.map((d, i) => (
        <div key={i} style={{ 
          position: 'absolute', top: d.top, left: d.left, color: d.color, 
          transform: `scale(${d.scale})`, opacity: 0.6,
          animation: `float ${3 + d.delay}s ease-in-out infinite alternate`
        }}>
          {d.type === 0 && <svg width="30" height="30" viewBox="0 0 30 30" fill="none"><path className="wiggle" d="M15 2 L18 12 L28 15 L18 18 L15 28 L12 18 L2 15 L12 12 Z" stroke="currentColor" strokeWidth="2.5" /></svg>}
          {d.type === 1 && <svg width="40" height="20" viewBox="0 0 40 20" fill="none"><path className="wiggle" d="M2 10 Q 10 2, 20 10 T 38 10" stroke="currentColor" strokeWidth="3" /></svg>}
          {d.type === 2 && <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="3" strokeDasharray="4 4" /></svg>}
          {d.type === 3 && <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path className="wiggle" d="M2 2 L18 18 M18 2 L2 18" stroke="currentColor" strokeWidth="3" /></svg>}
        </div>
      ))}
    </div>
  );
};

const Home: React.FC = () => {

  return (
    <>
      <Header />
      <main className="wrap" style={{ marginTop: '80px', marginBottom: '100px', position: 'relative' }}>
        <Doodles />
        
        {/* HERO */}
        <section style={{ textAlign: 'center', marginBottom: '100px', position: 'relative' }} className="reveal">
          <svg className="extra-doodle wiggle" width="80" height="80" viewBox="0 0 80 80" style={{ left: '-20px', top: '100px', color: 'var(--yellow)' }}>
            <circle cx="40" cy="40" r="30" stroke="currentColor" strokeWidth="4" strokeDasharray="10 10" fill="none" />
          </svg>
          <span className="tag" style={{ display: 'inline-block', marginBottom: '16px', background: 'var(--white)', boxShadow: 'var(--shadow-soft)' }}>100% in your browser · no uploads, ever</span>
          <h1 style={{ fontFamily: "'Caveat', cursive", fontSize: '64px', lineHeight: 1.1, margin: '0 0 24px', position: 'relative', zIndex: 1 }}>
            Resize, Compress &amp; Convert Images Free<br/> <span className="highlighter">Right in Your Browser</span>
            <svg width="60" height="60" viewBox="0 0 60 60" style={{ position: 'absolute', right: '10%', top: '-20px', color: 'var(--yellow)' }} aria-hidden="true">
              <path className="wiggle" d="M30 10 L40 5 L35 15 Z M20 20 L25 10 L15 15 Z M45 30 L55 25 L45 35 Z" fill="currentColor" />
            </svg>
          </h1>
          <p style={{ fontSize: '20px', color: 'var(--ink-soft)', maxWidth: '650px', margin: '0 auto 40px', lineHeight: 1.6, position: 'relative', zIndex: 1 }}>
            Edit photos and graphics for social media, websites, and business — no software to install, no files uploaded to a server, no watermark on your download.
          </p>
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', position: 'relative', zIndex: 2 }}>
            <Button to="/tools/social-media-image-resizer" variant="primary" className="btn-premium" style={{ borderRadius: '40px', padding: '16px 40px', fontSize: '20px' }}>
              Start Editing — It's Free
            </Button>
            <svg width="80" height="60" viewBox="0 0 80 60" style={{ position: 'absolute', left: '10%', top: '30px', color: 'var(--pink)', filter: 'url(#chalkTexture)' }} aria-hidden="true">
              <path className="bounce-down" d="M10 10 Q 40 -10, 70 40 L 60 40 M 70 40 L 70 30" stroke="currentColor" strokeWidth="3" fill="none" />
            </svg>
          </div>
        </section>

        {/* WHAT IS PICBUU */}
        <section style={{ marginBottom: '100px', background: 'var(--white)', padding: '60px', borderRadius: '40px', border: '4px solid var(--yellow)', filter: 'url(#chalkTexture)', boxShadow: '0 12px 40px rgba(0,0,0,0.05)' }}>
          <h2 style={{ fontSize: '40px', marginBottom: '24px', fontFamily: "'Caveat', cursive", color: 'var(--ink)' }}>What Is Picbuu?</h2>
          <p style={{ fontSize: '18px', color: 'var(--ink-soft)', lineHeight: 1.8, marginBottom: '20px' }}>
            Picbuu is a free, browser-based image editor built for people who need a quick, reliable fix — not a full design program. Upload an image, resize it, compress it, convert it to another format, or clean it up, and download the result in seconds. Everything runs locally in your browser, so your files are never stored on a remote server. There's nothing to install, no account required to get started, and no watermark added to your exports.
          </p>
          <p style={{ fontSize: '18px', color: 'var(--ink-soft)', lineHeight: 1.8 }}>
            Whether you're a content creator prepping a thumbnail, a small business owner resizing a product photo, or a student turning in a project with strict file-size limits, Picbuu handles the fiddly parts of image editing so you can get back to the actual work.
          </p>
        </section>

        {/* EVERYTHING YOU NEED */}
        <section style={{ marginBottom: '100px' }}>
          <h2 style={{ fontSize: '40px', textAlign: 'center', marginBottom: '60px', fontFamily: "'Caveat', cursive", color: 'var(--ink)' }}>Everything You Need to Edit Images, in One Place</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
            
            <div className="premium-hover-card" style={{ padding: '32px', background: 'var(--white)', borderRadius: '32px', boxShadow: '0 8px 24px rgba(0,0,0,0.04)' }}>
              <div style={{ color: 'var(--pink)', marginBottom: '16px' }}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><path d="M21 9H3"></path><path d="M9 21V9"></path></svg>
              </div>
              <h3 style={{ fontSize: '24px', marginBottom: '12px' }}>Resize Images</h3>
              <p style={{ color: 'var(--ink-soft)', lineHeight: 1.6 }}>Change an image's width and height in pixels, or scale it to fit an exact aspect ratio, without stretching or distorting the original. Built-in presets cover common social media and web sizes, or you can enter custom dimensions.</p>
            </div>

            <div className="premium-hover-card" style={{ padding: '32px', background: 'var(--white)', borderRadius: '32px', boxShadow: '0 8px 24px rgba(0,0,0,0.04)' }}>
              <div style={{ color: 'var(--yellow)', marginBottom: '16px' }}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
              </div>
              <h3 style={{ fontSize: '24px', marginBottom: '12px' }}>Compress Images</h3>
              <p style={{ color: 'var(--ink-soft)', lineHeight: 1.6 }}>Reduce file size while keeping images sharp. Choose between lossless compression (no visible quality loss, smaller file-size reduction) and lossy compression (bigger size savings, adjustable quality slider) depending on whether the image is going on a website, in an email, or into a print file.</p>
            </div>

            <div className="premium-hover-card" style={{ padding: '32px', background: 'var(--white)', borderRadius: '32px', boxShadow: '0 8px 24px rgba(0,0,0,0.04)' }}>
              <div style={{ color: 'var(--cyan)', marginBottom: '16px' }}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
              </div>
              <h3 style={{ fontSize: '24px', marginBottom: '12px' }}>Convert Image Formats</h3>
              <p style={{ color: 'var(--ink-soft)', lineHeight: 1.6 }}>Convert between PNG, JPG, WEBP, GIF, BMP, and more in a couple of clicks. Useful when a platform only accepts one format, when you need transparency (PNG/WEBP) instead of a solid background (JPG), or when you want the smaller file sizes WEBP and AVIF offer over older formats.</p>
            </div>

            <div className="premium-hover-card" style={{ padding: '32px', background: 'var(--white)', borderRadius: '32px', boxShadow: '0 8px 24px rgba(0,0,0,0.04)' }}>
              <div style={{ color: 'var(--pink)', marginBottom: '16px' }}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12.5 22H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v9.5"></path><polyline points="14 2 14 8 20 8"></polyline><path d="M13.378 15.626a3 3 0 1 0-4.244-4.243l-5.657 5.657a3 3 0 0 0 4.244 4.243l5.657-5.657z"></path></svg>
              </div>
              <h3 style={{ fontSize: '24px', marginBottom: '12px' }}>Crop &amp; Edit Photos</h3>
              <p style={{ color: 'var(--ink-soft)', lineHeight: 1.6 }}>Crop to a fixed aspect ratio or freehand, straighten a tilted shot, rotate, flip, and adjust brightness, contrast, and saturation.</p>
            </div>

            <div className="premium-hover-card" style={{ padding: '32px', background: 'var(--white)', borderRadius: '32px', boxShadow: '0 8px 24px rgba(0,0,0,0.04)' }}>
              <div style={{ color: 'var(--yellow)', marginBottom: '16px' }}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
              </div>
              <h3 style={{ fontSize: '24px', marginBottom: '12px' }}>Enhance &amp; Upscale with AI</h3>
              <p style={{ color: 'var(--ink-soft)', lineHeight: 1.6 }}>Sharpen a blurry photo or enlarge a low-resolution image without the pixelation you'd get from a basic stretch.</p>
            </div>

            <div className="premium-hover-card" style={{ padding: '32px', background: 'var(--white)', borderRadius: '32px', boxShadow: '0 8px 24px rgba(0,0,0,0.04)' }}>
              <div style={{ color: 'var(--cyan)', marginBottom: '16px' }}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
              </div>
              <h3 style={{ fontSize: '24px', marginBottom: '12px' }}>Remove Backgrounds</h3>
              <p style={{ color: 'var(--ink-soft)', lineHeight: 1.6 }}>Strip the background from a product photo, headshot, or graphic in one click, and export with a transparent background or swap in a new one.</p>
            </div>

          </div>
        </section>

        {/* PERFECT IMAGE SIZES */}
        <section style={{ marginBottom: '100px', background: 'var(--pink-soft)', padding: '60px', borderRadius: '40px', border: '4px solid var(--pink)', filter: 'url(#chalkTexture)' }}>
          <h2 style={{ fontSize: '40px', marginBottom: '24px', fontFamily: "'Caveat', cursive", color: 'var(--ink)', textAlign: 'center' }}>Perfect Image Sizes for Every Platform</h2>
          <p style={{ fontSize: '18px', color: 'var(--ink)', lineHeight: 1.6, textAlign: 'center', maxWidth: '800px', margin: '0 auto 40px' }}>
            Every social network crops and compresses images differently, and getting the dimensions wrong is the single most common reason a post looks blurry, stretched, or awkwardly cropped. Picbuu's platform presets are kept current with each network's official specs, so you can pick "Instagram Story" or "YouTube Thumbnail" from a list instead of hunting down pixel dimensions yourself.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '32px' }}>
            <div style={{ background: 'var(--white)', padding: '24px', borderRadius: '24px' }}>
              <h3 style={{ fontSize: '20px', color: 'var(--pink)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                Instagram
              </h3>
              <ul style={{ margin: 0, paddingLeft: '20px', color: 'var(--ink-soft)', lineHeight: 1.6 }}>
                <li>Feed (square): 1080 × 1080 px</li>
                <li>Feed (portrait): 1080 × 1350 px</li>
                <li>Feed (landscape): 1080 × 566 px</li>
                <li>Story / Reel: 1080 × 1920 px</li>
                <li>Profile picture: 320 × 320 px</li>
              </ul>
            </div>
            
            <div style={{ background: 'var(--white)', padding: '24px', borderRadius: '24px' }}>
              <h3 style={{ fontSize: '20px', color: '#1877F2', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                Facebook
              </h3>
              <ul style={{ margin: 0, paddingLeft: '20px', color: 'var(--ink-soft)', lineHeight: 1.6 }}>
                <li>Shared/link image: 1200 × 630 px</li>
                <li>Cover photo: 820 × 312 px (desktop)</li>
                <li>Profile picture: 170 × 170 px min</li>
              </ul>
            </div>

            <div style={{ background: 'var(--white)', padding: '24px', borderRadius: '24px' }}>
              <h3 style={{ fontSize: '20px', color: '#FF0000', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
                YouTube
              </h3>
              <ul style={{ margin: 0, paddingLeft: '20px', color: 'var(--ink-soft)', lineHeight: 1.6 }}>
                <li>Thumbnail: 1280 × 720 px</li>
                <li>Channel banner: 2560 × 1440 px</li>
                <li>Profile picture: 800 × 800 px</li>
              </ul>
            </div>

            <div style={{ background: 'var(--white)', padding: '24px', borderRadius: '24px' }}>
              <h3 style={{ fontSize: '20px', color: '#0A66C2', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                LinkedIn
              </h3>
              <ul style={{ margin: 0, paddingLeft: '20px', color: 'var(--ink-soft)', lineHeight: 1.6 }}>
                <li>Personal cover banner: 1584 × 396 px</li>
                <li>Company page cover: 1128 × 191 px</li>
                <li>Post image: 1200 × 1200 px (feed)</li>
                <li>Profile picture: 400 × 400 px</li>
              </ul>
            </div>

            <div style={{ background: 'var(--white)', padding: '24px', borderRadius: '24px' }}>
              <h3 style={{ fontSize: '20px', color: 'var(--ink)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                X (Twitter)
              </h3>
              <ul style={{ margin: 0, paddingLeft: '20px', color: 'var(--ink-soft)', lineHeight: 1.6 }}>
                <li>Header/banner: 1500 × 500 px</li>
                <li>In-feed image: 1600 × 900 px</li>
                <li>Profile picture: 400 × 400 px</li>
              </ul>
            </div>

            <div style={{ background: 'var(--white)', padding: '24px', borderRadius: '24px' }}>
              <h3 style={{ fontSize: '20px', color: '#E60023', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                Pinterest & TikTok
              </h3>
              <ul style={{ margin: 0, paddingLeft: '20px', color: 'var(--ink-soft)', lineHeight: 1.6 }}>
                <li>Pinterest Pin: 1000 × 1500 px (2:3)</li>
                <li>TikTok Photo/Video: 1080 × 1920 px</li>
                <li>Profile pictures: ~200 × 200 px</li>
              </ul>
            </div>
          </div>
          <p style={{ marginTop: '32px', textAlign: 'center', fontSize: '14px', color: 'var(--ink-soft)', fontStyle: 'italic' }}>
            * Platforms update their specs periodically — these reflect current guidance as of 2026. Picbuu's presets are kept up to date automatically.
          </p>
        </section>

        {/* WHY CHOOSE PICBUU */}
        <section style={{ marginBottom: '100px' }}>
          <h2 style={{ fontSize: '40px', textAlign: 'center', marginBottom: '40px', fontFamily: "'Caveat', cursive", color: 'var(--ink)' }}>Why Choose Picbuu</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '20px' }}>
            {[
              { title: '100% Free, No Sign-Up', text: 'Every core tool is free to use, with no account, email, or credit card required to get a finished image.', icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg> },
              { title: 'Private by Design', text: 'Image processing happens in your browser, not on a remote server. Your files aren\'t uploaded or seen by anyone else.', icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg> },
              { title: 'No Watermarks', text: 'Downloads are clean — no logo, no branding stamped over your image.', icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></svg> },
              { title: 'Fast, High-Quality', text: 'Because there\'s no upload/download round-trip to a server, edits happen almost instantly, even on large files.', icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg> },
              { title: 'Works on Any Device', text: 'Picbuu runs in any modern browser on desktop, tablet, or phone — no app store, no download.', icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg> },
            ].map((trust, i) => (
              <div key={i} className="tool-card premium-hover-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', textAlign: 'center', background: 'var(--yellow-soft)', border: '2px solid var(--yellow)', boxShadow: '0 8px 24px rgba(255, 212, 0, 0.15)', borderRadius: '40px' }}>
                <div style={{ color: 'var(--pink)' }}>{trust.icon}</div>
                <h3 style={{ fontWeight: 800, fontSize: '18px', color: 'var(--ink)', margin: 0 }}>{trust.title}</h3>
                <p style={{ margin: 0, fontSize: '14px', color: 'var(--ink-soft)' }}>{trust.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* BUILT FOR EVERYONE */}
        <section style={{ marginBottom: '100px', padding: '60px', background: 'var(--white)', borderRadius: '40px', boxShadow: '0 12px 40px rgba(0,0,0,0.05)' }}>
          <h2 style={{ fontSize: '40px', textAlign: 'center', marginBottom: '60px', fontFamily: "'Caveat', cursive", color: 'var(--ink)' }}>Built for Every Kind of User</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '40px' }}>
            <div>
              <h3 style={{ fontSize: '20px', marginBottom: '8px', color: 'var(--ink)' }}>Content Creators & Influencers</h3>
              <p style={{ color: 'var(--ink-soft)' }}>Get every platform's dimensions right the first time — no more guessing why a thumbnail looks cropped weird.</p>
            </div>
            <div>
              <h3 style={{ fontSize: '20px', marginBottom: '8px', color: 'var(--ink)' }}>Small Businesses & Marketers</h3>
              <p style={{ color: 'var(--ink-soft)' }}>Prep product photos, ad creative, and email graphics without opening a heavyweight design tool for a five-second edit.</p>
            </div>
            <div>
              <h3 style={{ fontSize: '20px', marginBottom: '8px', color: 'var(--ink)' }}>Students & Teachers</h3>
              <p style={{ color: 'var(--ink-soft)' }}>Meet file-size limits for assignment uploads and shrink scanned documents or photos without losing readability.</p>
            </div>
            <div>
              <h3 style={{ fontSize: '20px', marginBottom: '8px', color: 'var(--ink)' }}>Web Designers & Developers</h3>
              <p style={{ color: 'var(--ink-soft)' }}>Compress and convert images to WEBP for faster page loads and better Core Web Vitals scores, without a build step.</p>
            </div>
            <div>
              <h3 style={{ fontSize: '20px', marginBottom: '8px', color: 'var(--ink)' }}>eCommerce Sellers</h3>
              <p style={{ color: 'var(--ink-soft)' }}>Standardize product photos to a consistent size and format across a whole catalog.</p>
            </div>
          </div>
        </section>

        {/* FORMATS & HOW TO */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', marginBottom: '100px' }}>
          <section style={{ flex: '1 1 400px', background: 'var(--cyan-soft)', padding: '40px', borderRadius: '40px', border: '4px solid var(--cyan)', filter: 'url(#chalkTexture)' }}>
            <h2 style={{ fontSize: '32px', marginBottom: '24px', fontFamily: "'Caveat', cursive", color: 'var(--ink)' }}>Supported Image Formats</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              {['PNG', 'JPG/JPEG', 'WEBP', 'GIF', 'SVG', 'AVIF', 'HEIC', 'BMP', 'TIFF', 'ICO'].map(fmt => (
                <span key={fmt} style={{ background: 'var(--white)', padding: '8px 16px', borderRadius: '20px', fontWeight: 600, color: 'var(--ink)' }}>{fmt}</span>
              ))}
            </div>
          </section>

          <section style={{ flex: '2 1 500px', padding: '40px', background: 'var(--white)', borderRadius: '40px', boxShadow: '0 8px 24px rgba(0,0,0,0.05)' }}>
            <h2 style={{ fontSize: '32px', marginBottom: '24px', fontFamily: "'Caveat', cursive", color: 'var(--ink)' }}>How to Edit an Image Online in 3 Steps</h2>
            <ol style={{ paddingLeft: '24px', margin: 0, fontSize: '18px', color: 'var(--ink-soft)', lineHeight: 1.8, display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <li><strong>Upload</strong> — Drag and drop a file, or select one from your device. Nothing leaves your browser.</li>
              <li><strong>Edit</strong> — Resize, crop, compress, convert, or enhance using the tool panel.</li>
              <li><strong>Download</strong> — Export your finished image instantly, in the format and quality you choose.</li>
            </ol>
          </section>
        </div>

        {/* PROPER FAQ SECTION */}
        <FAQSection />

        {/* FINAL CTA */}
        <section style={{ textAlign: 'center', marginTop: '100px', marginBottom: '100px', padding: '80px 20px', background: 'var(--yellow-soft)', borderRadius: '40px', position: 'relative', overflow: 'hidden' }}>
          <svg className="extra-doodle wiggle" width="80" height="80" viewBox="0 0 80 80" style={{ position: 'absolute', top: '10%', right: '10%', color: 'var(--pink)' }}>
             <path d="M20 20 L60 60 M20 60 L60 20" stroke="currentColor" strokeWidth="4" />
          </svg>
          <h2 style={{ fontSize: '48px', marginBottom: '24px', fontFamily: "'Caveat', cursive", color: 'var(--ink)' }}>Start Editing Your Images for Free</h2>
          <p style={{ fontSize: '20px', color: 'var(--ink-soft)', maxWidth: '600px', margin: '0 auto 40px', lineHeight: 1.6 }}>
            Free, private, and instant. No uploads, no watermarks, and no sign-up required.
          </p>
          <Button to="/tools/social-media-image-resizer" variant="primary" className="btn-premium" style={{ borderRadius: '40px', padding: '16px 40px', fontSize: '20px' }}>
            Start Editing — It's Free
          </Button>
        </section>

      </main>
      <Footer />
    </>
  );
};

export default Home;
