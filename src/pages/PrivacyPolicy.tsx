import React from 'react';
import LegalPageShell from '../components/shared/LegalPageShell';

const PrivacyPolicy: React.FC = () => {
  const sections = [
    {
      id: 'information-we-collect',
      title: 'Information We Collect',
      content: (
        <p>We believe in data minimization. When you use Picbuu's core image tools, we do not collect, process, or store your personal information on our servers. The only personal data we collect is what you voluntarily provide when contacting us through our support channels (e.g., your name, email address, and message).</p>
      )
    },
    {
      id: 'how-we-use-information',
      title: 'How We Use Information',
      content: (
        <p>If you contact us, the information you provide is used strictly to respond to your inquiry, provide technical support, or address your feedback. We do not use this information for marketing purposes unless you explicitly opt in, and we never sell your personal information to third parties.</p>
      )
    },
    {
      id: 'browser-based-processing',
      title: 'Browser-Based Image Processing',
      content: (
        <p><strong>This is our core privacy promise:</strong> All image resizing, cropping, converting, and editing happens 100% locally on your device (client-side) using your web browser's built-in capabilities (like the HTML5 Canvas API). Your image files are <em>never</em> transmitted to, uploaded to, or stored on Picbuu's servers. Because we never receive your images, we cannot access, view, share, or claim ownership of them.</p>
      )
    },
    {
      id: 'contact-form-data',
      title: 'Contact Form Data',
      content: (
        <p>Our Contact page utilizes a third-party form-relay service to deliver your message to our support email securely. By submitting the contact form, your name, email, and message are processed by this provider solely for the purpose of email delivery. This service does not process image data.</p>
      )
    },
    {
      id: 'cookies',
      title: 'Cookies',
      content: (
        <p>Picbuu's core image editing features do not require cookies. We use your browser's local storage to save your basic tool preferences (like your last selected platform or export format) locally on your device. For more detailed information on how we use cookies for analytics and advertising, please read our <a href="/cookie-policy">Cookie Policy</a>.</p>
      )
    },
    {
      id: 'google-adsense',
      title: 'Google AdSense',
      content: (
        <p>We may use Google AdSense to display advertisements. Google uses cookies to serve ads based on your prior visits to our website or other websites. Google's use of advertising cookies enables it and its partners to serve ads based on your internet usage. You may opt out of personalized advertising by visiting Google's <a href="https://myadcenter.google.com/" target="_blank" rel="noreferrer">Ads Settings</a>.</p>
      )
    },
    {
      id: 'google-analytics',
      title: 'Google Analytics',
      content: (
        <p>We may use Google Analytics to understand how visitors interact with our website. This service collects anonymous, aggregated data about page views, browser types, and session duration. It does not track or monitor your specific image editing activities. You can opt out of Google Analytics by installing the <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noreferrer">Google Analytics Opt-out Browser Add-on</a>.</p>
      )
    },
    {
      id: 'third-party-services',
      title: 'Third-Party Services',
      content: (
        <p>We do not share your personal information with third parties except as necessary to provide our services (e.g., our contact form provider) or as required by law. These third-party providers are bound by their own strict privacy policies.</p>
      )
    },
    {
      id: 'data-retention',
      title: 'Data Retention',
      content: (
        <p>Because we do not store your images, there is no image data to retain. Any correspondence sent via our contact form is retained only as long as necessary to resolve your inquiry.</p>
      )
    },
    {
      id: 'your-rights',
      title: 'Your Rights',
      content: (
        <p>Depending on your location, you may have the right to request access to, correction of, or deletion of the personal information you have provided to us (e.g., via email correspondence). Please contact us to exercise these rights.</p>
      )
    },
    {
      id: 'childrens-privacy',
      title: 'Children\'s Privacy',
      content: (
        <p>Picbuu is not directed at children under the age of 13 (or the applicable legal age in your region). We do not knowingly collect personal information from children. If you believe a child has provided us with personal information, please contact us so we can delete it.</p>
      )
    },
    {
      id: 'international-users',
      title: 'International Users',
      content: (
        <p>Picbuu is accessible globally. If you choose to contact us, your communication may be processed in countries other than your country of residence, which may have different data protection laws.</p>
      )
    },
    {
      id: 'changes-to-policy',
      title: 'Changes to This Policy',
      content: (
        <p>We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date. You are advised to review this Privacy Policy periodically for any changes.</p>
      )
    },
    {
      id: 'contact-information',
      title: 'Contact Information',
      content: (
        <p>If you have any questions or concerns about this Privacy Policy or our data practices, please contact us at <a href="mailto:support.picbuu@gmail.com">support.picbuu@gmail.com</a>.</p>
      )
    }
  ];

  return <LegalPageShell title="Privacy Policy" lastUpdated="July 2, 2026" sections={sections} />;
};

export default PrivacyPolicy;
