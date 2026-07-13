import React, { useState } from 'react';
import Button from './shared/Button';

const ContactSection: React.FC = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('submitting');
    
    const formData = new FormData(e.currentTarget);
    
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });
      
      if (response.ok) {
        setFormStatus('success');
        (e.target as HTMLFormElement).reset();
      } else {
        setFormStatus('error');
      }
    } catch (err) {
      setFormStatus('error');
    }
  };

  return (
    <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', width: '100%' }}>
      <div style={{ flex: '1 1 400px' }}>
        <span className="step-marker" style={{ fontSize: '32px', color: 'var(--pink)', background: 'var(--pink-soft)', marginBottom: '16px' }}>Get In Touch</span>
        <h2 style={{ fontFamily: "'Caveat', cursive", fontSize: '64px', margin: '0 0 16px' }}>Contact Picbuu</h2>
        <p style={{ fontSize: '20px', color: 'var(--ink-soft)', lineHeight: 1.6, marginBottom: '32px', maxWidth: '500px' }}>
          Whether you have a question, feature request, or need technical support, we're here to help. Drop us a message!
        </p>

        <div className="premium-hover-card crayon-border-yellow" style={{ background: 'var(--yellow-soft)', padding: '32px', marginBottom: '32px', height: 'auto' }}>
          <h3 style={{ margin: '0 0 16px', fontSize: '24px', color: 'var(--ink)' }}>Contact Information</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '16px' }}>
            <li style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--pink)" strokeWidth="2.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              <span><strong>Email:</strong> <a href="mailto:support.picbuu@gmail.com" style={{ color: 'var(--pink)', textDecoration: 'none', fontWeight: 600 }}>support.picbuu@gmail.com</a></span>
            </li>
            <li style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--pink)" strokeWidth="2.5"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
              <span><strong>Support Hours:</strong> Mon–Fri, 9:00 AM–6:00 PM UTC</span>
            </li>
          </ul>
        </div>

        <div style={{ background: 'var(--pink-soft)', padding: '24px', borderRadius: '40px', border: '2px solid var(--white)' }}>
          <h4 style={{ margin: '0 0 8px', fontSize: '18px', color: 'var(--ink)' }}>Privacy Note</h4>
          <p style={{ margin: 0, fontSize: '14px', color: 'var(--ink-soft)' }}>
            Data submitted through this form is used only to respond to your inquiry. 
            <strong style={{ color: 'var(--pink)' }}> Images are never sent to Picbuu via any tool.</strong>
          </p>
        </div>
      </div>

      <div style={{ flex: '1 1 400px' }}>
        <div className="premium-hover-card crayon-border-pink" style={{ background: 'var(--white)', padding: '40px', height: 'auto' }}>
          <h3 style={{ fontSize: '32px', margin: '0 0 24px', fontFamily: "'Caveat', cursive" }}>Send a Message</h3>
          
          {formStatus === 'success' ? (
            <div style={{ padding: '32px', background: 'var(--pink-soft)', color: 'var(--pink)', borderRadius: '24px', textAlign: 'center', border: '2px solid var(--white)' }}>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ margin: '0 auto 16px', display: 'block' }}>
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
              </svg>
              <h4 style={{ margin: '0 0 8px', fontSize: '24px' }}>Message Sent!</h4>
              <p style={{ margin: 0 }}>We'll get back to you as soon as possible.</p>
              <Button onClick={() => setFormStatus('idle')} variant="ghost" style={{ marginTop: '24px' }}>Send Another</Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <input type="hidden" name="access_key" value="YOUR_WEB3FORMS_KEY" />
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label htmlFor="name" style={{ fontWeight: 600, fontSize: '14px' }}>Your Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  required 
                  style={{ padding: '16px', borderRadius: '24px', border: '2px solid var(--line)', fontSize: '16px', outline: 'none' }}
                />
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label htmlFor="email" style={{ fontWeight: 600, fontSize: '14px' }}>Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  required 
                  style={{ padding: '16px', borderRadius: '24px', border: '2px solid var(--line)', fontSize: '16px', outline: 'none' }}
                />
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label htmlFor="message" style={{ fontWeight: 600, fontSize: '14px' }}>Message</label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows={5} 
                  required 
                  style={{ padding: '16px', borderRadius: '24px', border: '2px solid var(--line)', fontSize: '16px', resize: 'vertical', minHeight: '120px', outline: 'none' }}
                ></textarea>
              </div>
              
              {formStatus === 'error' && (
                <div style={{ color: 'red', fontSize: '14px', background: '#ffebee', padding: '12px', borderRadius: '12px' }}>
                  There was an error sending your message. Please try again later.
                </div>
              )}
              
              <button 
                type="submit" 
                disabled={formStatus === 'submitting'}
                className="btn-premium"
                style={{ padding: '16px 32px', borderRadius: '100px', fontSize: '18px', background: 'var(--pink)', color: 'var(--white)', border: 'none', cursor: 'pointer', fontWeight: 700 }}
              >
                {formStatus === 'submitting' ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactSection;
