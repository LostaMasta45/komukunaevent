import CustomCursor from '@/components/home-shared/motion/CustomCursor';
import Home1Navbar from './components/Home1Navbar';
import Home1Hero from './components/Home1Hero';
import Home1Partners from './components/Home1Partners';
import Home1Services from './components/Home1Services';
import Home1Videobooth from './components/Home1Videobooth';
import Home1USP from './components/Home1USP';
import Home1Portfolio from './components/Home1Portfolio';
import Home1Pricing from './components/Home1Pricing';
import Home1ProcessFaq from './components/Home1ProcessFaq';
import Home1Footer from './components/Home1Footer';
import { createStructuredData } from '@/lib/homepage-data';

export default function Home1Page() {
  const structuredData = createStructuredData('/home1');

  return (
    <main className="relative w-full overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />
      <CustomCursor variant="aperture" />
      <Home1Navbar />
      <Home1Hero />
      <Home1Partners />
      <Home1Services />
      <Home1Videobooth />
      <Home1USP />
      <Home1Portfolio />
      <Home1Pricing />
      <Home1ProcessFaq />
      <Home1Footer />
    </main>
  );
}
