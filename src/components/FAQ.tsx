import React, { useState } from 'react';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ_DATA: FAQItem[] = [
  {
    question: 'Which social media platforms are supported?',
    answer: 'Picbuu supports all major social media platforms including Instagram (Square, Portrait, Landscape, Story, Reel Cover, Profile), Facebook (Cover, Profile, Post, Story, Event Cover), YouTube (Thumbnail, Banner, Profile), LinkedIn (Banner, Profile, Post, Company Cover), TikTok (Profile, Video Cover), Pinterest (Pin, Profile), X/Twitter (Header, Profile, Post), WhatsApp (Profile, Status), Discord (Profile, Banner), Threads (Profile), and Snapchat (Story, Profile). You can also set any custom dimensions you need.',
  },
  {
    question: 'What image quality does Picbuu produce?',
    answer: 'Picbuu produces high-quality output at the exact pixel dimensions required by each platform. For JPG exports, you can adjust the quality slider from 10% to 100% (default is 90%). PNG exports are lossless, preserving maximum quality. WEBP offers an excellent balance of quality and file size. The tool uses the HTML5 Canvas API for precise, pixel-perfect compositing.',
  },
  {
    question: 'Is my image data private and secure?',
    answer: 'Absolutely. Your image never leaves your device — not even for a millisecond. Picbuu is a 100% browser-based tool. All image processing happens locally using your browser\'s built-in Canvas API. There are zero network requests involving your image data: no uploads, no cloud processing, no external API calls. You can verify this yourself by checking the browser\'s Network tab — you\'ll see zero outbound requests during editing. We don\'t have a backend, database, or any server that could store your images.',
  },
  {
    question: 'What image formats are supported?',
    answer: 'Input: Picbuu accepts JPG, JPEG, PNG, and WEBP files up to 100MB. Output: You can export in JPG (with adjustable quality), PNG (lossless, supports transparency), or WEBP (modern format with excellent compression). The format is selected in the export panel before downloading.',
  },
  {
    question: 'What does "browser-based processing" mean?',
    answer: 'It means the app runs entirely within your web browser (Chrome, Safari, Firefox, etc.) using your device\'s own processing power. No data is sent to a server to be resized. This makes the tool incredibly fast, completely private, and available instantly without waiting for uploads or downloads.',
  },
  {
    question: 'Do I need to create an account?',
    answer: 'No. Picbuu requires zero sign-up, zero login, and zero personal information. Just open the page and start resizing. It\'s completely free to use with no limitations on the number of images you can resize.',
  },
  {
    question: 'Can I resize for multiple platforms at once?',
    answer: 'Currently, Picbuu processes one preset at a time. However, you can quickly switch between presets without re-uploading your image. Just select a different platform or preset, adjust the positioning if needed, and download again. The whole process takes about 15 seconds per preset, and your image stays loaded throughout.',
  }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div id="faq" className="faq-section" role="region" aria-label="Frequently Asked Questions">
      <div className="section-head">
        <span className="tag">got questions?</span>
        <h2>Frequently Asked Questions</h2>
        <svg className="underline" width="150" height="14" viewBox="0 0 150 14" fill="none" aria-hidden="true">
          <path className="wiggle" d="M2 8 C 30 2, 60 12, 90 6 S 130 2, 148 8" stroke="currentColor" strokeWidth="3" fill="none"/>
        </svg>
      </div>

      <div>
        {FAQ_DATA.map((item, index) => (
          <div key={index} className="faq-item">
            <button
              className="faq-question"
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              aria-expanded={openIndex === index}
              aria-controls={`faq-answer-${index}`}
            >
              {item.question}
              <span className={`faq-arrow${openIndex === index ? ' open' : ''}`} aria-hidden="true">▼</span>
            </button>
            <div
              id={`faq-answer-${index}`}
              className={`faq-answer${openIndex === index ? ' open' : ''}`}
              role="region"
              aria-hidden={openIndex !== index}
            >
              {item.answer}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
