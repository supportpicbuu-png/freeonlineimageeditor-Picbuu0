import React from 'react';
import LegalPageShell from '../components/shared/LegalPageShell';

const CookiePolicy: React.FC = () => {
  const sections = [
    {
      id: 'what-cookies-are',
      title: 'What Cookies Are',
      content: (
        <p>Cookies are small text files that are placed on your computer or mobile device when you visit a website. They are widely used to make websites work more efficiently and provide information to the owners of the site.</p>
      )
    },
    {
      id: 'essential-cookies',
      title: 'Essential Cookies',
      content: (
        <p>Picbuu's core image tools actually <strong>do not use cookies</strong> for their primary functions. Instead, we use your browser's Local Storage to securely save your editing preferences (such as your last used export format or quality setting) entirely on your device. This is a privacy-positive approach that keeps your settings local and fast.</p>
      )
    },
    {
      id: 'analytics-cookies',
      title: 'Analytics Cookies',
      content: (
        <p>We may use analytics tools, such as Google Analytics, which use cookies to collect anonymous information about how visitors use our site (e.g., most visited pages, time spent on the site). This helps us improve the user experience. These cookies do not track individual users' personal data or image editing content.</p>
      )
    },
    {
      id: 'advertising-cookies',
      title: 'Advertising Cookies',
      content: (
        <p>To keep Picbuu free, we may display advertisements provided by third-party networks. These networks may use cookies to deliver ads that are relevant to you based on your browsing history across the internet.</p>
      )
    },
    {
      id: 'google-adsense-cookies',
      title: 'Google AdSense Cookies',
      content: (
        <p>We may partner with Google AdSense to display ads. Google uses cookies to serve ads based on your prior visits to Picbuu or other websites. You can opt out of personalized advertising by visiting <a href="https://myadcenter.google.com/" target="_blank" rel="noreferrer">Google's Ads Settings</a>.</p>
      )
    },
    {
      id: 'managing-cookies',
      title: 'Managing Cookies',
      content: (
        <p>You have the right to decide whether to accept or reject cookies. You can set or amend your web browser controls to accept or refuse cookies. If you choose to reject cookies, you may still use our website, though some features (or saved preferences) may not function optimally. To learn how to manage cookies on popular browsers, visit the help pages for Chrome, Safari, Firefox, or Edge.</p>
      )
    },
    {
      id: 'third-party-cookies',
      title: 'Third-Party Cookies',
      content: (
        <p>In some special cases, we also use cookies provided by trusted third parties. This site may use embedded content (e.g., videos, social media buttons) that may set their own cookies. We do not have control over the placement of these third-party cookies.</p>
      )
    },
    {
      id: 'updates',
      title: 'Updates to This Policy',
      content: (
        <p>We may update this Cookie Policy from time to time in order to reflect changes to the cookies we use or for other operational, legal, or regulatory reasons. Please re-visit this page regularly to stay informed about our use of cookies.</p>
      )
    },
    {
      id: 'contact-information',
      title: 'Contact Information',
      content: (
        <p>If you have any questions about our use of cookies, please refer to our <a href="/privacy-policy">Privacy Policy</a> or contact us at <a href="mailto:support.picbuu@gmail.com">support.picbuu@gmail.com</a>.</p>
      )
    }
  ];

  return <LegalPageShell title="Cookie Policy" lastUpdated="July 2, 2026" sections={sections} />;
};

export default CookiePolicy;
