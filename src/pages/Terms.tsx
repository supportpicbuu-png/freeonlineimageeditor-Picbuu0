import React from 'react';
import LegalPageShell from '../components/shared/LegalPageShell';

const Terms: React.FC = () => {
  const sections = [
    {
      id: 'about-picbuu',
      title: 'About Picbuu',
      content: <p>Welcome to Picbuu ("we," "our," or "us"). We provide a suite of free, browser-based online image editing tools (the "Services"). By accessing or using our website at picbuu.com (or any other domain we operate), you agree to be bound by these Terms and Conditions.</p>
    },
    {
      id: 'acceptance-of-terms',
      title: 'Acceptance of Terms',
      content: <p>By accessing or using our Services, you confirm that you can form a binding contract with us, that you accept these Terms, and that you agree to comply with them. If you do not agree to these Terms, you must not use our Services.</p>
    },
    {
      id: 'use-of-our-services',
      title: 'Use of Our Services',
      content: <p>You may use our Services only for lawful purposes. You agree not to use our Services in any way that violates any applicable local, national, or international law or regulation, or to process images that contain illegal, hateful, or harmful content.</p>
    },
    {
      id: 'browser-based-processing',
      title: 'Browser-Based Image Processing',
      content: <p>Our Services operate entirely within your web browser using client-side technologies (e.g., HTML5 Canvas API). We do not upload, process, or store your images on our servers. All modifications and exports happen locally on your device. Consequently, we have no access to the images you process.</p>
    },
    {
      id: 'user-content',
      title: 'User Content',
      content: <p>Because we never receive or store your images, you retain full ownership and copyright of any images you process using Picbuu. You are solely responsible for ensuring you have the necessary rights and permissions to use, edit, and distribute the images you process.</p>
    },
    {
      id: 'intellectual-property',
      title: 'Intellectual Property',
      content: <p>The Picbuu website, including its design, code, graphics, branding, and text, is owned by us and is protected by copyright and other intellectual property laws. You may not copy, modify, or distribute our code or branding without our express written permission.</p>
    },
    {
      id: 'third-party-services',
      title: 'Third-Party Services',
      content: <p>Our website may integrate third-party services (such as form-relay providers for our Contact page, or analytics providers). Your interaction with these services is governed by their respective privacy policies and terms.</p>
    },
    {
      id: 'advertisements',
      title: 'Advertisements',
      content: <p>Our Services are provided free of charge. To support the maintenance and development of Picbuu, we may display advertisements. We are not responsible for the content, products, or services offered by third-party advertisers.</p>
    },
    {
      id: 'availability-of-services',
      title: 'Availability of Services',
      content: <p>We aim to ensure Picbuu is always available, but we do not guarantee uninterrupted access. We reserve the right to modify, suspend, or discontinue any part of the Services at any time without notice.</p>
    },
    {
      id: 'disclaimer-of-warranties',
      title: 'Disclaimer of Warranties',
      content: <p>THE SERVICES ARE PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT ANY WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED. WE DO NOT WARRANT THAT THE SERVICES WILL BE ERROR-FREE, SECURE, OR FREE FROM VIRUSES OR OTHER HARMFUL COMPONENTS. YOUR USE OF THE SERVICES IS AT YOUR OWN RISK.</p>
    },
    {
      id: 'limitation-of-liability',
      title: 'Limitation of Liability',
      content: <p>TO THE MAXIMUM EXTENT PERMITTED BY LAW, PICBUU SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS OR REVENUES, WHETHER INCURRED DIRECTLY OR INDIRECTLY, OR ANY LOSS OF DATA, USE, GOODWILL, OR OTHER INTANGIBLE LOSSES, RESULTING FROM (A) YOUR USE OR INABILITY TO USE THE SERVICES; OR (B) ANY UNAUTHORIZED ACCESS TO OR USE OF OUR SERVICES.</p>
    },
    {
      id: 'user-responsibility',
      title: 'User Responsibility',
      content: <p>You agree to indemnify and hold Picbuu harmless from any claims, damages, or expenses arising from your use of the Services, your violation of these Terms, or your violation of any third-party rights, including intellectual property or privacy rights.</p>
    },
    {
      id: 'external-links',
      title: 'External Links',
      content: <p>Our website may contain links to third-party websites or resources. We are not responsible for the content, privacy policies, or practices of any third-party websites. You acknowledge and agree that we are not liable for any loss or damage caused by your use of such external links.</p>
    },
    {
      id: 'privacy',
      title: 'Privacy',
      content: <p>Your privacy is critically important to us. Please review our <a href="/privacy-policy">Privacy Policy</a> to understand how we handle information (including contact form data) and to read our full statement on browser-based image processing privacy.</p>
    },
    {
      id: 'changes-to-these-terms',
      title: 'Changes to These Terms',
      content: <p>We may revise these Terms from time to time. The most current version will always be posted on this page with an updated "Last Updated" date. By continuing to use the Services after revisions become effective, you agree to be bound by the revised Terms.</p>
    },
    {
      id: 'governing-law',
      title: 'Governing Law',
      content: <p>These Terms shall be governed and construed in accordance with the laws applicable in our jurisdiction, without regard to its conflict of law provisions.</p>
    },
    {
      id: 'contact-us',
      title: 'Contact Us',
      content: <p>If you have any questions about these Terms, please contact us at <a href="mailto:support.picbuu@gmail.com">support.picbuu@gmail.com</a>.</p>
    }
  ];

  return <LegalPageShell title="Terms and Conditions" lastUpdated="July 2, 2026" sections={sections} />;
};

export default Terms;
