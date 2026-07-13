import React from 'react';
import Header from '../components/shared/Header';
import Footer from '../components/shared/Footer';
import Card from '../components/shared/Card';
import ContactSection from '../components/ContactSection';

const ToolsIndex: React.FC = () => {
  const COMING_SOON_TOOLS = [
    'Image Compressor', 'Image Cropper', 'PNG to JPG', 'JPG to PNG', 'WEBP Converter', 
    'Background Remover', 'AI Image Upscaler', 'Profile Picture Maker', 'YouTube Banner Maker', 
    'TikTok Video Trimmer', 'Twitter Header Generator', 'Facebook Ad Resizer', 'Instagram Grid Splitter',
    'Watermark Adder', 'Meme Generator'
  ];

  const marqueeTools = [...COMING_SOON_TOOLS, ...COMING_SOON_TOOLS];

  return (
    <>
      <Header />
      <main className="wrap" style={{ marginTop: '80px', marginBottom: '100px' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h1 style={{ fontFamily: "'Caveat', cursive", fontSize: '64px', margin: '0 0 16px' }}>All Picbuu Tools</h1>
          <p style={{ fontSize: '20px', color: 'var(--ink-soft)' }}>Explore our growing suite of free, browser-based image utilities.</p>
        </div>

        {/* POPULAR TOOLS */}
        <section id="tools" style={{ marginBottom: '100px', position: 'relative' }}>
          <svg className="extra-doodle wiggle" width="100" height="40" viewBox="0 0 100 40" style={{ right: '-30px', top: '10px', color: 'var(--pink)' }}>
             <path d="M5 20 Q 25 5, 50 20 T 95 20" stroke="currentColor" strokeWidth="4" fill="none" />
          </svg>

          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <span className="step-marker" style={{ fontSize: '40px' }}>Available Now</span>
            <h2 style={{ fontSize: '36px', margin: '16px 0 0' }}>Powerful tools ready to use</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px' }}>
            <div className="premium-hover-card crayon-border-pink" style={{ display: 'block', padding: '20px', background: 'var(--pink-soft)' }}>
              <Card 
                title="Social Media Image Resizer" 
                description="Instantly resize your images to the exact dimensions required by every major social platform. Built-in presets for Instagram, YouTube, TikTok and more."
                style={{ background: 'transparent', border: 'none', boxShadow: 'none' }}
                icon={
                  <div style={{ width: '80px', height: '80px', background: 'var(--white)', borderRadius: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--pink)', boxShadow: 'var(--shadow-pop)', margin: '0 auto 20px' }}>
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                      <circle cx="8.5" cy="8.5" r="1.5"/>
                      <polyline points="21 15 16 10 5 21"/>
                    </svg>
                  </div>
                }
                ctaText="Open Tool"
                ctaLink="/tools/social-media-image-resizer"
              />
            </div>

            <div className="premium-hover-card crayon-border-yellow" style={{ display: 'block', padding: '20px', background: 'var(--yellow-soft)' }}>
              <Card 
                title="Instagram Image Resizer" 
                description="Resize photos for Instagram feed posts, Stories, Reels, and profile pictures perfectly without awkward cropping."
                style={{ background: 'transparent', border: 'none', boxShadow: 'none' }}
                icon={
                  <div style={{ width: '80px', height: '80px', background: 'var(--white)', borderRadius: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--yellow-dark)', boxShadow: 'var(--shadow-pop)', margin: '0 auto 20px' }}>
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                    </svg>
                  </div>
                }
                ctaText="Open Tool"
                ctaLink="/tools/instagram-image-resizer"
              />
            </div>

            <div className="premium-hover-card crayon-border-cyan" style={{ display: 'block', padding: '20px', background: 'var(--cyan-soft)' }}>
              <Card 
                title="PNG to JPG Converter" 
                description="Convert transparent PNGs to web-friendly JPGs in seconds. Adjust quality to reduce file size instantly in your browser."
                style={{ background: 'transparent', border: 'none', boxShadow: 'none' }}
                icon={
                  <div style={{ width: '80px', height: '80px', background: 'var(--white)', borderRadius: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--cyan-dark)', boxShadow: 'var(--shadow-pop)', margin: '0 auto 20px' }}>
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                      <polyline points="14 2 14 8 20 8"/>
                      <line x1="16" y1="13" x2="8" y2="13"/>
                      <line x1="16" y1="17" x2="8" y2="17"/>
                      <polyline points="10 9 9 9 8 9"/>
                    </svg>
                  </div>
                }
                ctaText="Open Tool"
                ctaLink="/tools/png-to-jpg"
              />
            </div>
          </div>
        </section>

        {/* COMING SOON - BRAND VAULT */}
        <section className="full-bleed" style={{ background: 'var(--white)', padding: '60px 20px', marginBottom: '100px' }}>
          
          {/* Smooth Wavy Text Banner */}
          <div style={{ width: '100vw', marginLeft: '-50vw', left: '50%', position: 'relative', overflow: 'hidden', height: '100px', marginBottom: '60px' }}>
            <svg width="2000" height="100" viewBox="0 0 2000 100" style={{ position: 'absolute', top: 0, left: 0 }}>
              <path id="smoothWave2" d="M0,50 Q125,90 250,50 T500,50 T750,50 T1000,50 T1250,50 T1500,50 T1750,50 T2000,50 T2250,50 T2500,50 T2750,50 T3000,50" fill="none" />
              <text fontSize="40" fontWeight="700" fill="var(--pink)" fontFamily="'Caveat', cursive">
                <textPath href="#smoothWave2" startOffset="0">
                  COMING SOON ✦ COMING SOON ✦ COMING SOON ✦ COMING SOON ✦ COMING SOON ✦ COMING SOON ✦ COMING SOON ✦ COMING SOON ✦ COMING SOON ✦ COMING SOON ✦ COMING SOON ✦ COMING SOON ✦
                  <animate attributeName="startOffset" from="0" to="-500" dur="8s" repeatCount="indefinite" />
                </textPath>
              </text>
            </svg>
          </div>

          <div className="wrap">
            <div style={{ textAlign: 'center', margin: '0 0 40px' }}>
              <span className="step-marker" style={{ color: 'var(--pink)', fontSize: '32px', background: 'var(--pink-soft)' }}>Upcoming</span>
              <h2 style={{ fontSize: '32px', margin: '16px 0 0', color: 'var(--ink)' }}>More tools in the pipeline</h2>
            </div>
            
            <div className="jail-container" style={{ background: 'var(--yellow-soft)', borderRadius: '40px', boxShadow: 'var(--shadow-pop)', border: '2px solid var(--yellow)' }}>
              <div className="jail-bars" style={{ background: 'repeating-linear-gradient(90deg, rgba(255,46,147,0.1) 0px, rgba(255,46,147,0.1) 15px, transparent 15px, transparent 80px)' }}></div>
              <div className="jail-lock" style={{ background: 'var(--white)', color: 'var(--pink)', border: '4px solid var(--pink)', boxShadow: '0 8px 30px rgba(255,46,147,0.2)', borderRadius: '40px' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" style={{ display: 'block', margin: '0 auto 8px' }}>
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
                Locked
              </div>
              <div style={{ overflow: 'hidden', padding: '20px 0' }}>
                <div className="marquee-left" style={{ display: 'flex', gap: '24px', width: 'max-content' }}>
                  {marqueeTools.map((tool, i) => (
                    <div key={i} style={{ background: 'var(--white)', padding: '24px', borderRadius: '40px', width: '280px', border: '2px solid var(--pink-soft)', textAlign: 'center' }}>
                      <h3 style={{ fontSize: '18px', margin: '0 0 8px', color: 'var(--ink)' }}>{tool}</h3>
                      <p style={{ fontSize: '14px', color: 'var(--ink-soft)', margin: 0 }}>We are actively building this feature.</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section style={{ marginTop: '100px' }}>
          <ContactSection />
        </section>

      </main>
      <Footer />
    </>
  );
};

export default ToolsIndex;
