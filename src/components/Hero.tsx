import React from 'react';

interface HeroProps {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  eyebrow?: React.ReactNode;
}

const Hero: React.FC<HeroProps> = ({ 
  title = <>Resize your pics<br/>for <span className="pink">every</span> <span className="yellow-mark">platform</span></>,
  subtitle = "Instagram, TikTok, YouTube, LinkedIn and more — perfectly sized in about 15 seconds. Nothing leaves your device.",
  eyebrow = <>100% in your browser · no uploads, ever</>
}) => {
  return (
    <section className="hero" aria-label="Hero section">
      {/* Doodle star */}
      <svg className="doodle hero-star" width="46" height="46" viewBox="0 0 46 46" fill="none" aria-hidden="true">
        <path className="wiggle" d="M23 2 L27 18 L44 23 L27 28 L23 44 L19 28 L2 23 L19 18 Z" stroke="currentColor" strokeWidth="2.4" fill="none"/>
      </svg>

      {/* Doodle arrow */}
      <svg className="doodle hero-arrow" width="120" height="280" viewBox="0 0 120 280" fill="none" aria-hidden="true">
        <path className="wiggle" d="M100 10 C 130 70, 96 140, 64 200 C 50 228, 42 250, 34 268" stroke="currentColor" strokeWidth="3.2" fill="none" strokeLinecap="round"/>
        <path className="wiggle" d="M18 250 L34 268 L50 248" stroke="currentColor" strokeWidth="3.2" fill="none" strokeLinecap="round"/>
      </svg>
      <div className="hero-note reveal" aria-hidden="true">just drop it in!</div>

      {/* Extra star */}
      <svg className="doodle hero-star-2" width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
        <path className="wiggle" d="M15 1 L18 12 L29 15 L18 18 L15 29 L12 18 L1 15 L12 12 Z" stroke="currentColor" strokeWidth="2" fill="none"/>
      </svg>

      {/* Scribble */}
      <svg className="doodle hero-scribble" width="70" height="30" viewBox="0 0 70 30" fill="none" aria-hidden="true">
        <path className="wiggle" d="M2 15 C 10 2, 18 28, 26 15 S 42 2, 50 15 S 62 26, 68 12" stroke="currentColor" strokeWidth="2.6" fill="none"/>
      </svg>

      {/* Dots */}
      <svg className="doodle hero-dots" width="60" height="60" viewBox="0 0 60 60" fill="none" aria-hidden="true">
        <circle cx="6" cy="6" r="3.2" fill="currentColor"/>
        <circle cx="26" cy="14" r="2.2" fill="currentColor"/>
        <circle cx="14" cy="30" r="4" fill="currentColor"/>
        <circle cx="44" cy="34" r="2.6" fill="currentColor"/>
      </svg>

      {/* Premium stamp */}
      <div className="doodle premium-stamp reveal" aria-hidden="true">
        <div className="stamp-circle">premium<br/>quality</div>
      </div>

      <div className="eyebrow reveal">
        <span className="sparkle" aria-hidden="true">✦</span>
        {eyebrow}
      </div>

      <h1 className="reveal">
        {title}
      </h1>
      <p className="sub reveal">
        {subtitle}
      </p>
    </section>
  );
};

export default Hero;
