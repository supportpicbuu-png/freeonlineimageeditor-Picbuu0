import React from 'react';
import Header from '../components/shared/Header';
import Footer from '../components/shared/Footer';
import ContactSection from '../components/ContactSection';

const Contact: React.FC = () => {
  return (
    <>
      <Header />
      <main className="wrap" style={{ marginTop: '80px', marginBottom: '100px' }}>
        <ContactSection />
      </main>
      <Footer />
    </>
  );
};

export default Contact;
