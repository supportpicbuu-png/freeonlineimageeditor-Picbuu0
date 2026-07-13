import React, { Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import ToolsIndex from './pages/ToolsIndex';
import About from './pages/About';
import Contact from './pages/Contact';
import PrivacyPolicy from './pages/PrivacyPolicy';
import CookiePolicy from './pages/CookiePolicy';
import Terms from './pages/Terms';

const SocialMediaImageResizer = React.lazy(() => import('./pages/SocialMediaImageResizer'));
const InstagramImageResizer = React.lazy(() => import('./pages/InstagramImageResizer'));
const PngToJpgConverter = React.lazy(() => import('./pages/PngToJpgConverter'));

const App: React.FC = () => {
  return (
    <Suspense fallback={<div style={{ padding: '100px', textAlign: 'center' }}>Loading...</div>}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tools" element={<ToolsIndex />} />
        <Route path="/tools/social-media-image-resizer" element={<SocialMediaImageResizer />} />
        <Route path="/tools/instagram-image-resizer" element={<InstagramImageResizer />} />
        <Route path="/tools/png-to-jpg" element={<PngToJpgConverter />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/cookie-policy" element={<CookiePolicy />} />
        <Route path="/terms" element={<Terms />} />
      </Routes>
    </Suspense>
  );
};

export default App;
