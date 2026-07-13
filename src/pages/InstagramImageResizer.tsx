import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEOToolLayout from '../components/shared/SEOToolLayout';
import ToolEditorUI from '../components/shared/ToolEditorUI';
import FAQSection from '../components/FAQSection';
import { useAppStore } from '../store/appStore';

const InstagramImageResizer: React.FC = () => {
  const { selectPlatform } = useAppStore();

  // On mount, auto-select Instagram
  useEffect(() => {
    selectPlatform('instagram');
  }, [selectPlatform]);

  const title = "Instagram Image Resizer – Free Online Tool | Picbuu";
  const description = "Resize images for Instagram posts, Stories, and Reels free with Picbuu. Get the exact dimensions instantly — no cropping surprises, no watermark, no sign-up.";
  const canonicalUrl = "https://picbuu.com/tools/instagram-image-resizer";

  const webAppSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "Instagram Image Resizer",
    "url": canonicalUrl,
    "applicationCategory": "MultimediaApplication",
    "operatingSystem": "Any (Web Browser)",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" }
  });

  const howToSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": "How to Resize an Image for Instagram Online",
    "step": [
      { "@type": "HowToStep", "name": "Upload", "text": "Upload your photo or drag and drop it into the tool." },
      { "@type": "HowToStep", "name": "Choose Format", "text": "Choose your Instagram format (feed post, Story/Reel, or profile picture) from the preset list." },
      { "@type": "HowToStep", "name": "Download", "text": "Download your resized image instantly." }
    ]
  });

  const breadcrumbSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://picbuu.com/" },
      { "@type": "ListItem", "position": 2, "name": "Tools", "item": "https://picbuu.com/tools/" },
      { "@type": "ListItem", "position": 3, "name": "Instagram Image Resizer", "item": canonicalUrl }
    ]
  });

  const faqSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What size should my Instagram post be?",
        "acceptedAnswer": { "@type": "Answer", "text": "1080 × 1350 px (4:5 portrait) takes up the most space in the feed, but 1080 × 1080 px (square) and 1080 × 566 px (landscape) are also supported." }
      },
      {
        "@type": "Question",
        "name": "What's the correct size for an Instagram Story?",
        "acceptedAnswer": { "@type": "Answer", "text": "1080 × 1920 px (9:16). This is also the size Instagram uses for Reels." }
      },
      {
        "@type": "Question",
        "name": "What size should my Instagram profile picture be?",
        "acceptedAnswer": { "@type": "Answer", "text": "320 × 320 px. Since it displays as a circle, keep the important part of the image centered." }
      },
      {
        "@type": "Question",
        "name": "Why does my Instagram photo look blurry after uploading?",
        "acceptedAnswer": { "@type": "Answer", "text": "Usually because the original was far larger or smaller than Instagram's target dimensions, causing heavier automatic recompression. Resizing to the exact recommended dimensions before uploading avoids this." }
      },
      {
        "@type": "Question",
        "name": "Can I resize a photo for Instagram without cropping it?",
        "acceptedAnswer": { "@type": "Answer", "text": "Yes, as long as the target aspect ratio matches your photo's original ratio. If it doesn't match, some cropping is unavoidable — Picbuu shows you a live preview so you can reposition the crop before downloading." }
      },
      {
        "@type": "Question",
        "name": "Does Picbuu add a watermark to resized images?",
        "acceptedAnswer": { "@type": "Answer", "text": "No, downloads are clean with no watermark." }
      }
    ]
  });

  const faqs = [
    { question: "What size should my Instagram post be?", answer: "1080 × 1350 px (4:5 portrait) takes up the most space in the feed, but 1080 × 1080 px (square) and 1080 × 566 px (landscape) are also supported." },
    { question: "What's the correct size for an Instagram Story?", answer: "1080 × 1920 px (9:16). This is also the size Instagram uses for Reels." },
    { question: "What size should my Instagram profile picture be?", answer: "320 × 320 px. Since it displays as a circle, keep the important part of the image centered." },
    { question: "Why does my Instagram photo look blurry after uploading?", answer: "Usually because the original was far larger or smaller than Instagram's target dimensions, causing heavier automatic recompression. Resizing to the exact recommended dimensions before uploading avoids this." },
    { question: "Can I resize a photo for Instagram without cropping it?", answer: "Yes, as long as the target aspect ratio matches your photo's original ratio. If it doesn't match, some cropping is unavoidable — Picbuu shows you a live preview so you can reposition the crop before downloading." },
    { question: "Does Picbuu add a watermark to resized images?", answer: "No, downloads are clean with no watermark." }
  ];

  return (
    <SEOToolLayout
      title={title}
      description={description}
      canonicalUrl={canonicalUrl}
      schemaScripts={[webAppSchema, howToSchema, breadcrumbSchema, faqSchema]}
    >
      <section style={{ textAlign: 'center', marginBottom: '60px' }}>
        <h1 style={{ fontFamily: "'Caveat', cursive", fontSize: '56px', marginBottom: '20px', color: 'var(--ink)' }}>Instagram Image Resizer</h1>
        <p style={{ fontSize: '18px', color: 'var(--ink-soft)', maxWidth: '800px', margin: '0 auto', lineHeight: 1.6 }}>
          Getting an Instagram image's dimensions wrong is the most common reason a post looks cropped oddly or loses quality after upload. This tool resizes any photo or graphic to Instagram's exact recommended dimensions for feed posts, Stories, Reels, and profile pictures — pick the format you're posting, and it handles the pixel math for you. No account, no watermark, and nothing is uploaded to a server; the resize happens right in your browser.
        </p>
      </section>

      {/* The actual tool */}
      <div style={{ marginBottom: '100px' }}>
        <ToolEditorUI />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '80px', maxWidth: '900px', margin: '0 auto' }}>
        <section>
          <h2 style={{ fontSize: '32px', marginBottom: '24px', color: 'var(--ink)', fontFamily: "'Caveat', cursive" }}>How to Resize an Image for Instagram</h2>
          <ol style={{ paddingLeft: '24px', fontSize: '18px', color: 'var(--ink-soft)', lineHeight: 1.8, display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <li><strong>Upload your photo</strong> — drag and drop or select a file from your device.</li>
            <li><strong>Choose your Instagram format</strong> — feed post, Story/Reel, or profile picture — from the preset list.</li>
            <li><strong>Download</strong> — your resized image is ready instantly, at the correct dimensions and aspect ratio.</li>
          </ol>
        </section>

        <section className="premium-hover-card" style={{ padding: '40px', background: 'var(--yellow-soft)', borderRadius: '32px', border: '2px solid var(--yellow)' }}>
          <h2 style={{ fontSize: '32px', marginBottom: '24px', color: 'var(--ink)', fontFamily: "'Caveat', cursive" }}>Instagram Image Size Guide (2026)</h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', background: 'var(--white)', borderRadius: '16px', overflow: 'hidden' }}>
              <thead style={{ background: 'var(--yellow)', color: 'var(--ink)' }}>
                <tr>
                  <th style={{ padding: '16px' }}>Format</th>
                  <th style={{ padding: '16px' }}>Dimensions</th>
                  <th style={{ padding: '16px' }}>Aspect Ratio</th>
                </tr>
              </thead>
              <tbody style={{ color: 'var(--ink-soft)' }}>
                <tr style={{ borderBottom: '1px solid var(--line)' }}>
                  <td style={{ padding: '16px' }}>Feed – Square</td>
                  <td style={{ padding: '16px' }}>1080 × 1080 px</td>
                  <td style={{ padding: '16px' }}>1:1</td>
                </tr>
                <tr style={{ borderBottom: '1px solid var(--line)' }}>
                  <td style={{ padding: '16px' }}>Feed – Portrait</td>
                  <td style={{ padding: '16px' }}>1080 × 1350 px</td>
                  <td style={{ padding: '16px' }}>4:5</td>
                </tr>
                <tr style={{ borderBottom: '1px solid var(--line)' }}>
                  <td style={{ padding: '16px' }}>Feed – Landscape</td>
                  <td style={{ padding: '16px' }}>1080 × 566 px</td>
                  <td style={{ padding: '16px' }}>1.91:1</td>
                </tr>
                <tr style={{ borderBottom: '1px solid var(--line)' }}>
                  <td style={{ padding: '16px' }}>Story / Reel</td>
                  <td style={{ padding: '16px' }}>1080 × 1920 px</td>
                  <td style={{ padding: '16px' }}>9:16</td>
                </tr>
                <tr>
                  <td style={{ padding: '16px' }}>Profile picture</td>
                  <td style={{ padding: '16px' }}>320 × 320 px</td>
                  <td style={{ padding: '16px' }}>1:1</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p style={{ marginTop: '16px', fontSize: '14px', color: 'var(--ink-soft)', fontStyle: 'italic' }}>
            *Note: Instagram's profile grid preview crops to a 3:4 ratio — keep faces, logos, and text centered so nothing important sits near the edges.*
          </p>
        </section>

        <section>
          <h2 style={{ fontSize: '32px', marginBottom: '24px', color: 'var(--ink)', fontFamily: "'Caveat', cursive" }}>Why Image Size Matters on Instagram</h2>
          <p style={{ fontSize: '18px', color: 'var(--ink-soft)', lineHeight: 1.8 }}>
            Instagram re-compresses every image on upload. Files that arrive already close to the platform's target dimensions go through less aggressive recompression and come out sharper than an oversized file that Instagram has to downscale itself. Correctly sized images also avoid the awkward auto-crop that happens when an upload doesn't match a supported aspect ratio.
          </p>
        </section>

        <section>
          <h2 style={{ fontSize: '32px', marginBottom: '24px', color: 'var(--ink)', fontFamily: "'Caveat', cursive" }}>Common Instagram Resizing Mistakes</h2>
          <ul style={{ paddingLeft: '24px', fontSize: '18px', color: 'var(--ink-soft)', lineHeight: 1.8, display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <li>Uploading a landscape photo for a Story/Reel and getting black bars or an unwanted crop.</li>
            <li>Centering nothing in a profile picture, so the circular crop cuts off a face or logo.</li>
            <li>Uploading far above 1080px width, which just adds a second, needless round of compression.</li>
          </ul>
        </section>

        <FAQSection faqs={faqs} />

        <section style={{ padding: '40px', background: 'var(--cyan-soft)', borderRadius: '32px', border: '2px solid var(--cyan)' }}>
          <h2 style={{ fontSize: '32px', marginBottom: '24px', color: 'var(--ink)', fontFamily: "'Caveat', cursive" }}>Related Tools</h2>
          <ul style={{ paddingLeft: '24px', fontSize: '18px', color: 'var(--ink-soft)', lineHeight: 1.8, display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <li><span style={{color: 'var(--ink-soft)'}}>Facebook Cover Photo Resizer (Coming Soon)</span></li>
            <li><span style={{color: 'var(--ink-soft)'}}>YouTube Thumbnail Resizer (Coming Soon)</span></li>
            <li><span style={{color: 'var(--ink-soft)'}}>Image Compressor (Coming Soon)</span></li>
            <li><Link to="/tools/png-to-jpg" style={{ color: 'var(--cyan-dark)', textDecoration: 'none', fontWeight: 600 }}>PNG to JPG Converter →</Link></li>
          </ul>
        </section>

      </div>
    </SEOToolLayout>
  );
};

export default InstagramImageResizer;
