import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEOToolLayout from '../components/shared/SEOToolLayout';
import ToolEditorUI from '../components/shared/ToolEditorUI';
import FAQSection from '../components/FAQSection';
import { useAppStore } from '../store/appStore';

const PngToJpgConverter: React.FC = () => {
  const { setExportSettings } = useAppStore();

  // On mount, auto-select JPG format
  useEffect(() => {
    setExportSettings({ format: 'jpg', quality: 92 });
  }, [setExportSettings]);

  const title = "PNG to JPG Converter – Convert Images Online Free | Picbuu";
  const description = "Convert PNG to JPG online free with Picbuu. Fast, high-quality conversion right in your browser — no software to install, no file uploaded to a server.";
  const canonicalUrl = "https://picbuu.com/tools/png-to-jpg";

  const webAppSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "PNG to JPG Converter",
    "url": canonicalUrl,
    "applicationCategory": "MultimediaApplication",
    "operatingSystem": "Any (Web Browser)",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" }
  });

  const howToSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": "How to Convert PNG to JPG Online",
    "step": [
      { "@type": "HowToStep", "name": "Upload", "text": "Upload your PNG file — drag and drop or select it from your device." },
      { "@type": "HowToStep", "name": "Set Quality", "text": "Adjust the JPG quality slider to balance file size against visual quality." },
      { "@type": "HowToStep", "name": "Download", "text": "Download your converted JPG file instantly." }
    ]
  });

  const breadcrumbSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://picbuu.com/" },
      { "@type": "ListItem", "position": 2, "name": "Tools", "item": "https://picbuu.com/tools/" },
      { "@type": "ListItem", "position": 3, "name": "PNG to JPG Converter", "item": canonicalUrl }
    ]
  });

  const faqSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Does converting PNG to JPG reduce quality?",
        "acceptedAnswer": { "@type": "Answer", "text": "JPG uses lossy compression, so there can be a small quality trade-off, but at a high quality setting (85–95%) it's generally not visible to the eye while still reducing file size meaningfully." }
      },
      {
        "@type": "Question",
        "name": "What happens to transparent backgrounds when converting to JPG?",
        "acceptedAnswer": { "@type": "Answer", "text": "JPG doesn't support transparency, so transparent areas are filled with a solid background color, which you can choose before converting." }
      },
      {
        "@type": "Question",
        "name": "Is there a file size limit for conversion?",
        "acceptedAnswer": { "@type": "Answer", "text": "Files up to 100MB are supported." }
      },
      {
        "@type": "Question",
        "name": "Will my file be uploaded to a server during conversion?",
        "acceptedAnswer": { "@type": "Answer", "text": "No — the conversion runs locally in your browser." }
      },
      {
        "@type": "Question",
        "name": "Can I convert JPG back to PNG?",
        "acceptedAnswer": { "@type": "Answer", "text": "Yes, use Picbuu's JPG to PNG converter — note that converting a JPG to PNG won't restore any transparency, since the JPG never had it to begin with." }
      }
    ]
  });

  const faqs = [
    { question: "Does converting PNG to JPG reduce quality?", answer: "JPG uses lossy compression, so there can be a small quality trade-off, but at a high quality setting (85–95%) it's generally not visible to the eye while still reducing file size meaningfully." },
    { question: "What happens to transparent backgrounds when converting to JPG?", answer: "JPG doesn't support transparency, so transparent areas are filled with a solid background color, which you can choose before converting." },
    { question: "Is there a file size limit for conversion?", answer: "Files up to 100MB are supported." },
    { question: "Will my file be uploaded to a server during conversion?", answer: "No — the conversion runs locally in your browser." },
    { question: "Can I convert JPG back to PNG?", answer: "Yes, use Picbuu's JPG to PNG converter — note that converting a JPG to PNG won't restore any transparency, since the JPG never had it to begin with." }
  ];

  return (
    <SEOToolLayout
      title={title}
      description={description}
      canonicalUrl={canonicalUrl}
      schemaScripts={[webAppSchema, howToSchema, breadcrumbSchema, faqSchema]}
    >
      <section style={{ textAlign: 'center', marginBottom: '60px' }}>
        <h1 style={{ fontFamily: "'Caveat', cursive", fontSize: '56px', marginBottom: '20px', color: 'var(--ink)' }}>PNG to JPG Converter</h1>
        <p style={{ fontSize: '18px', color: 'var(--ink-soft)', maxWidth: '800px', margin: '0 auto', lineHeight: 1.6 }}>
          Convert a PNG image to JPG format in seconds — useful when a website, form, or platform only accepts JPG files, or when you want the smaller file size JPG offers for photographs. The conversion happens locally in your browser; your file is never sent to a server.
        </p>
      </section>

      {/* The actual tool without platform presets */}
      <div style={{ marginBottom: '100px' }}>
        <ToolEditorUI hidePlatformSelection={true} />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '80px', maxWidth: '900px', margin: '0 auto' }}>
        <section>
          <h2 style={{ fontSize: '32px', marginBottom: '24px', color: 'var(--ink)', fontFamily: "'Caveat', cursive" }}>How to Convert PNG to JPG Online</h2>
          <ol style={{ paddingLeft: '24px', fontSize: '18px', color: 'var(--ink-soft)', lineHeight: 1.8, display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <li><strong>Upload your PNG file</strong> — drag and drop or select it from your device.</li>
            <li><strong>Set your JPG quality</strong> — adjust the slider to balance file size against visual quality.</li>
            <li><strong>Download your JPG</strong> — the converted file downloads instantly.</li>
          </ol>
        </section>

        <section className="premium-hover-card" style={{ padding: '40px', background: 'var(--pink-soft)', borderRadius: '32px', border: '2px solid var(--pink)' }}>
          <h2 style={{ fontSize: '32px', marginBottom: '24px', color: 'var(--ink)', fontFamily: "'Caveat', cursive" }}>PNG vs JPG: Which Format Should You Use?</h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', background: 'var(--white)', borderRadius: '16px', overflow: 'hidden' }}>
              <thead style={{ background: 'var(--pink)', color: 'var(--ink)' }}>
                <tr>
                  <th style={{ padding: '16px', width: '33%' }}></th>
                  <th style={{ padding: '16px', width: '33%' }}>PNG</th>
                  <th style={{ padding: '16px', width: '33%' }}>JPG</th>
                </tr>
              </thead>
              <tbody style={{ color: 'var(--ink-soft)' }}>
                <tr style={{ borderBottom: '1px solid var(--line)' }}>
                  <td style={{ padding: '16px', fontWeight: 600 }}>Transparency</td>
                  <td style={{ padding: '16px' }}>Yes</td>
                  <td style={{ padding: '16px' }}>No (adds solid background)</td>
                </tr>
                <tr style={{ borderBottom: '1px solid var(--line)' }}>
                  <td style={{ padding: '16px', fontWeight: 600 }}>Best for</td>
                  <td style={{ padding: '16px' }}>Logos, graphics, screenshots, text</td>
                  <td style={{ padding: '16px' }}>Photographs</td>
                </tr>
                <tr style={{ borderBottom: '1px solid var(--line)' }}>
                  <td style={{ padding: '16px', fontWeight: 600 }}>File size</td>
                  <td style={{ padding: '16px' }}>Larger</td>
                  <td style={{ padding: '16px' }}>Smaller</td>
                </tr>
                <tr>
                  <td style={{ padding: '16px', fontWeight: 600 }}>Compression</td>
                  <td style={{ padding: '16px' }}>Lossless</td>
                  <td style={{ padding: '16px' }}>Lossy (adjustable)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 style={{ fontSize: '32px', marginBottom: '24px', color: 'var(--ink)', fontFamily: "'Caveat', cursive" }}>When to Convert PNG to JPG</h2>
          <ul style={{ paddingLeft: '24px', fontSize: '18px', color: 'var(--ink-soft)', lineHeight: 1.8, display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <li>A website or upload form only accepts JPG.</li>
            <li>You need a smaller file size for email attachments or faster page loads, and the image doesn't need transparency.</li>
            <li>You're preparing a photo (not a graphic with transparency) for print or sharing.</li>
          </ul>
          <p style={{ marginTop: '16px', fontSize: '14px', color: 'var(--ink-soft)', fontStyle: 'italic' }}>
            *Note: converting a PNG with a transparent background to JPG will fill the transparent areas with a solid color (usually white), since JPG doesn't support transparency — Picbuu lets you choose that background color before converting.*
          </p>
        </section>

        <FAQSection faqs={faqs} />

        <section style={{ padding: '40px', background: 'var(--yellow-soft)', borderRadius: '32px', border: '2px solid var(--yellow)' }}>
          <h2 style={{ fontSize: '32px', marginBottom: '24px', color: 'var(--ink)', fontFamily: "'Caveat', cursive" }}>Related Tools</h2>
          <ul style={{ paddingLeft: '24px', fontSize: '18px', color: 'var(--ink-soft)', lineHeight: 1.8, display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <li><span style={{color: 'var(--ink-soft)'}}>JPG to PNG Converter (Coming Soon)</span></li>
            <li><span style={{color: 'var(--ink-soft)'}}>WEBP Converter (Coming Soon)</span></li>
            <li><span style={{color: 'var(--ink-soft)'}}>Image Compressor (Coming Soon)</span></li>
            <li><Link to="/tools/social-media-image-resizer" style={{ color: 'var(--yellow-dark)', textDecoration: 'none', fontWeight: 600 }}>Resize Image →</Link></li>
          </ul>
        </section>

      </div>
    </SEOToolLayout>
  );
};

export default PngToJpgConverter;
