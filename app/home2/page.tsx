import CustomCursor from '@/components/home-shared/motion/CustomCursor';
import Home2Navbar from './components/Home2Navbar';
import Home2Hero from './components/Home2Hero';
import Home2Partners from './components/Home2Partners';
import Home2Services from './components/Home2Services';
import Home2Videobooth from './components/Home2Videobooth';
import Home2USP from './components/Home2USP';
import Home2Portfolio from './components/Home2Portfolio';
import Home2Pricing from './components/Home2Pricing';
import Home2ProcessFaq from './components/Home2ProcessFaq';
import Home2Footer from './components/Home2Footer';
import { createStructuredData } from '@/lib/homepage-data';

export default function Home2Page() {
  const structuredData = createStructuredData('/home2');

  return (
    <main className="relative w-full overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />
      <CustomCursor variant="viewfinder" />
      <Home2Navbar />
      <Home2Hero />
      <Home2Partners />
      <Home2Services />
      <Home2Videobooth />
      <Home2USP />
      <Home2Portfolio />
      <Home2Pricing />
      <Home2ProcessFaq />
      <Home2Footer />
    </main>
  );
}
