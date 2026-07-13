import React from 'react';
import { Helmet } from 'react-helmet-async';
import Header from './Header';
import Footer from './Footer';

interface SEOToolLayoutProps {
  title: string;
  description: string;
  canonicalUrl: string;
  schemaScripts: string[]; // JSON string arrays
  children: React.ReactNode;
}

const SEOToolLayout: React.FC<SEOToolLayoutProps> = ({
  title,
  description,
  canonicalUrl,
  schemaScripts,
  children,
}) => {
  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={canonicalUrl} />
        
        {/* Open Graph overrides for tools */}
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonicalUrl} />
        
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />

        {/* Inject JSON-LD Schemas */}
        {schemaScripts.map((schema, index) => (
          <script type="application/ld+json" key={index}>
            {schema}
          </script>
        ))}
      </Helmet>

      <Header />
      <main className="wrap" style={{ marginTop: '80px', marginBottom: '100px', position: 'relative' }}>
        {children}
      </main>
      <Footer />
    </>
  );
};

export default SEOToolLayout;
