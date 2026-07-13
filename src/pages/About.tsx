import React from 'react';
import Header from '../components/shared/Header';
import Footer from '../components/shared/Footer';
import Button from '../components/shared/Button';

const About: React.FC = () => {
  return (
    <>
      <Header />
      <main className="wrap" style={{ marginTop: '80px', marginBottom: '100px' }}>
        
        <section style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h1 style={{ fontFamily: "'Caveat', cursive", fontSize: '56px', margin: '0 0 16px' }}>About Picbuu</h1>
          <p style={{ fontSize: '20px', color: 'var(--pink)', fontWeight: 700, margin: '0 0 24px' }}>
            Making Professional Image Editing Free, Fast, and Private.
          </p>
          <p style={{ fontSize: '18px', color: 'var(--ink-soft)', maxWidth: '700px', margin: '0 auto', lineHeight: 1.6 }}>
            Picbuu was built on a simple premise: you shouldn't have to sacrifice your privacy, wait for slow uploads, or pay expensive subscription fees just to edit an image.
          </p>
        </section>

        <section style={{ marginBottom: '80px', textAlign: 'center' }}>
          <h2 style={{ fontSize: '32px', marginBottom: '24px' }}>Built for Every Creator</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center' }}>
            {['Content Creators', 'Small Businesses', 'Marketers', 'Designers', 'Social Media Managers', 'Students', 'Freelancers', 'E-commerce Sellers', 'Bloggers', 'Everyday Users'].map(aud => (
              <span key={aud} style={{ background: 'var(--yellow-soft)', color: 'var(--ink)', padding: '8px 16px', borderRadius: 'var(--radius-sm)', fontWeight: 600 }}>{aud}</span>
            ))}
          </div>
        </section>

        <section style={{ marginBottom: '80px', background: 'var(--white)', padding: '40px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--line)', boxShadow: 'var(--shadow-soft)' }}>
          <h2 style={{ fontSize: '28px', marginBottom: '24px' }}>Privacy Is Our Priority</h2>
          <p style={{ fontSize: '16px', color: 'var(--ink-soft)', lineHeight: 1.7, marginBottom: '24px' }}>
            Unlike other online tools that require you to upload your files to their servers—where they can be stored, analyzed, or leaked—Picbuu processes everything locally using your browser's built-in capabilities.
          </p>
          <ul className="feature-list" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '16px', padding: 0 }}>
            <li><span className="tick" aria-hidden="true">✓</span> Zero data uploads.</li>
            <li><span className="tick" aria-hidden="true">✓</span> Zero server storage.</li>
            <li><span className="tick" aria-hidden="true">✓</span> Zero third-party data sharing of your images.</li>
          </ul>
        </section>

        <section style={{ marginBottom: '80px' }}>
          <h2 style={{ textAlign: 'center', fontSize: '32px', marginBottom: '40px' }}>Our Mission</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px', textAlign: 'center' }}>
            <div style={{ padding: '24px', background: 'var(--line)', borderRadius: 'var(--radius-md)' }}>
              <h3 style={{ margin: '0 0 8px' }}>Simplicity</h3>
              <p style={{ fontSize: '14px', color: 'var(--ink-soft)', margin: 0 }}>Tools that just work, with no learning curve.</p>
            </div>
            <div style={{ padding: '24px', background: 'var(--line)', borderRadius: 'var(--radius-md)' }}>
              <h3 style={{ margin: '0 0 8px' }}>Speed</h3>
              <p style={{ fontSize: '14px', color: 'var(--ink-soft)', margin: 0 }}>Instant processing without upload delays.</p>
            </div>
            <div style={{ padding: '24px', background: 'var(--line)', borderRadius: 'var(--radius-md)' }}>
              <h3 style={{ margin: '0 0 8px' }}>Privacy</h3>
              <p style={{ fontSize: '14px', color: 'var(--ink-soft)', margin: 0 }}>Your data stays on your device.</p>
            </div>
            <div style={{ padding: '24px', background: 'var(--line)', borderRadius: 'var(--radius-md)' }}>
              <h3 style={{ margin: '0 0 8px' }}>Quality</h3>
              <p style={{ fontSize: '14px', color: 'var(--ink-soft)', margin: 0 }}>Professional results you can trust.</p>
            </div>
          </div>
        </section>

        <section style={{ marginBottom: '80px', textAlign: 'center', maxWidth: '700px', margin: '0 auto 80px' }}>
          <h2 style={{ fontSize: '28px', marginBottom: '16px' }}>Our Vision</h2>
          <p style={{ fontSize: '16px', color: 'var(--ink-soft)', lineHeight: 1.7 }}>
            We believe that powerful creative tools should be universally accessible. By leveraging modern web browser APIs, we're building a decentralized toolkit where the processing power comes from the user's device, not a centralized cloud. This allows us to keep the tools completely free while providing an inherently secure environment.
          </p>
        </section>
        
        <section style={{ marginBottom: '80px', textAlign: 'center', maxWidth: '700px', margin: '0 auto 80px' }}>
          <h2 style={{ fontSize: '28px', marginBottom: '16px' }}>Constantly Growing</h2>
          <p style={{ fontSize: '16px', color: 'var(--ink-soft)', lineHeight: 1.7 }}>
            Our roadmap includes background removal, AI upscaling, image compression, format conversion, and batch processing—all built with the same privacy-first architecture.
          </p>
        </section>

        <section style={{ textAlign: 'center', padding: '60px 20px', background: 'var(--ink)', borderRadius: 'var(--radius-lg)', color: 'var(--white)' }}>
          <h2 style={{ fontSize: '32px', margin: '0 0 16px' }}>Join Thousands of Users</h2>
          <p style={{ fontSize: '18px', margin: '0 0 32px', opacity: 0.8, maxWidth: '600px', marginInline: 'auto' }}>
            Experience the fastest, most private way to prepare images for social media.
          </p>
          <Button to="/tools/social-media-image-resizer" variant="primary">Start Resizing Images</Button>
        </section>

      </main>
      <Footer />
    </>
  );
};

export default About;
