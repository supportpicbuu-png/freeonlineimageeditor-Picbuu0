import React from 'react';

const REVIEWS = [
  { name: 'Sarah J.', role: 'Content Creator', text: 'Picbuu saves me hours every week. The fact that it runs locally and is so fast is mind-blowing.' },
  { name: 'Mike T.', role: 'Social Media Manager', text: 'Perfect pixel dimensions every time. I love not having to Google "Instagram post size 2024" anymore.' },
  { name: 'Elena R.', role: 'Small Business Owner', text: 'So easy to use! The background blur feature makes my product photos look incredibly premium.' },
  { name: 'David L.', role: 'Graphic Designer', text: 'The canvas compositor is brilliant. The lack of server uploads makes it an instant go-to tool.' },
  { name: 'Chloe M.', role: 'Photographer', text: 'I love how clean the UI is. Just upload and download. So simple!' },
  { name: 'James K.', role: 'Developer', text: 'As a dev, I appreciate the fact everything is in the browser. Brilliant architecture.' },
  { name: 'Anna P.', role: 'Influencer', text: 'My IG feed has never looked better. The solid color backgrounds are my absolute favorite.' },
  { name: 'Ryan D.', role: 'Marketer', text: 'Every startup needs this. It covers all the essential formats without the bloat of Canva.' },
  { name: 'Katie B.', role: 'E-commerce Owner', text: 'Fast, secure, and beautiful. What else do you need? This is exactly what I was looking for.' },
  { name: 'Sam W.', role: 'Vlogger', text: 'I use the YouTube thumbnail presets daily. Absolute game changer for my workflow.' }
];

const Reviews: React.FC = () => {
  // Duplicating the arrays creates an infinite smooth marquee scroll
  const row1 = [...REVIEWS.slice(0, 5), ...REVIEWS.slice(0, 5)];
  const row2 = [...REVIEWS.slice(5, 10), ...REVIEWS.slice(5, 10)];

  return (
    <div className="reviews-section" style={{ marginTop: '120px', padding: '0', position: 'relative', overflow: 'hidden' }}>
      <div className="section-head" style={{ marginBottom: '40px', padding: '0 20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <span className="step-marker" style={{ fontSize: '46px' }}>wall of love</span>
        <h2>What people are saying</h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '16px', background: 'var(--white)', padding: '12px 24px', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-pop)', border: '2px solid var(--pink)' }}>
          <div style={{ fontSize: '20px', fontWeight: 800 }}>TrustPicbuu</div>
          <div style={{ display: 'flex', gap: '4px', color: 'var(--white)' }}>
            {[1,2,3,4,5].map(star => (
              <div key={star} style={{ background: 'var(--pink)', width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '4px' }}>
                <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10 1 L12.5 7.5 L19.5 8 L14 12.5 L15.5 19 L10 15.5 L4.5 19 L6 12.5 L0.5 8 L7.5 7.5 Z"/>
                </svg>
              </div>
            ))}
          </div>
          <div style={{ fontSize: '15px', fontWeight: 700 }}>5.0 Excellent</div>
        </div>
        <svg className="underline" width="150" height="14" viewBox="0 0 150 14" fill="none" aria-hidden="true" style={{ marginTop: '24px' }}>
          <path className="wiggle" d="M2 8 C 30 2, 60 12, 90 6 S 130 2, 148 8" stroke="currentColor" strokeWidth="3" fill="none" color="var(--pink)"/>
        </svg>
      </div>
      
      <div className="marquee-wrapper">
        <div className="marquee-row marquee-left">
          {row1.map((r, i) => (
            <div key={`r1-${i}`} className={`review-card ${i % 2 === 0 ? 'card-pink' : 'card-yellow'}`}>
              <div className="stars">
                 {[1,2,3,4,5].map(star => (
                   <svg key={star} width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                     <path d="M10 1 L12.5 7.5 L19.5 8 L14 12.5 L15.5 19 L10 15.5 L4.5 19 L6 12.5 L0.5 8 L7.5 7.5 Z"/>
                   </svg>
                 ))}
              </div>
              <p className="review-text">"{r.text}"</p>
              <div className="review-author">
                <strong>{r.name}</strong>
                <span>{r.role}</span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="marquee-row marquee-right">
          {row2.map((r, i) => (
            <div key={`r2-${i}`} className={`review-card ${i % 2 === 0 ? 'card-yellow' : 'card-pink'}`}>
              <div className="stars">
                 {[1,2,3,4,5].map(star => (
                   <svg key={star} width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                     <path d="M10 1 L12.5 7.5 L19.5 8 L14 12.5 L15.5 19 L10 15.5 L4.5 19 L6 12.5 L0.5 8 L7.5 7.5 Z"/>
                   </svg>
                 ))}
              </div>
              <p className="review-text">"{r.text}"</p>
              <div className="review-author">
                <strong>{r.name}</strong>
                <span>{r.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Reviews;
