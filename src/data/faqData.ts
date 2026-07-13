export interface FAQItem {
  question: string;
  answer: string;
}

const FAQ_DATA: FAQItem[] = [
  {
    question: "Is Picbuu really free?",
    answer: "Yes. The core resizing, compressing, cropping, and converting tools are free with no sign-up or hidden limits on basic use."
  },
  {
    question: "Do I need to install anything?",
    answer: "No. Picbuu runs entirely in your web browser on any device."
  },
  {
    question: "Are my images uploaded to a server?",
    answer: "No. Processing happens locally in your browser, so your files stay on your device."
  },
  {
    question: "Will my downloaded image have a watermark?",
    answer: "No. Exports are clean, with no watermark or branding added."
  },
  {
    question: "What image formats does Picbuu support?",
    answer: "PNG, JPG/JPEG, WEBP, GIF, SVG, AVIF, HEIC, BMP, TIFF, and ICO."
  },
  {
    question: "Can I resize an image without losing quality?",
    answer: "Yes — use the resize tool's \"maintain aspect ratio\" option and avoid scaling an image up far beyond its original resolution, which is what causes visible quality loss."
  },
  {
    question: "How do I get the exact size for an Instagram post or story?",
    answer: "Pick the matching preset (Instagram Post, Instagram Story, etc.) from the platform-size dropdown and Picbuu will set the correct dimensions automatically."
  },
  {
    question: "What's the difference between compressing and resizing an image?",
    answer: "Resizing changes an image's pixel dimensions (width and height). Compressing reduces file size, usually by adjusting quality or removing redundant data, without necessarily changing dimensions. You can do both at once."
  },
  {
    question: "Can I convert a PNG to JPG, or the other way around?",
    answer: "Yes. PNG supports transparency and is better for graphics/logos; JPG has no transparency but produces smaller files for photos. Convert either direction in one click."
  },
  {
    question: "Does compressing an image reduce its quality?",
    answer: "Lossless compression doesn't noticeably affect quality. Lossy compression can, depending on the quality level you choose — Picbuu's slider lets you preview the trade-off before downloading."
  },
  {
    question: "Can I use Picbuu on my phone?",
    answer: "Yes. Picbuu works in any modern mobile browser without needing an app."
  },
  {
    question: "Is there a file size limit?",
    answer: "Files up to 100MB are supported."
  }
];

export default FAQ_DATA;
