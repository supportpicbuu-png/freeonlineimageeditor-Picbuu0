import React from 'react';
import Header from '../components/shared/Header';
import Footer from '../components/shared/Footer';
import Hero from '../components/Hero';
import ToolEditorUI from '../components/shared/ToolEditorUI';
import Reviews from '../components/Reviews';
import FAQSection from '../components/FAQSection';
import ContactSection from '../components/ContactSection';

const SocialMediaImageResizer: React.FC = () => {
  return (
    <>
      <Header />
      <Hero />
      <ToolEditorUI />
      <Reviews />
      
      <main className="wrap" style={{ marginTop: '100px', marginBottom: '100px' }}>
        <FAQSection />
        <div style={{ marginTop: '100px' }}>
          <ContactSection />
        </div>
      </main>
      <Footer />
    </>
  );
};

export default SocialMediaImageResizer;
