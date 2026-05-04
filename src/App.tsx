import { SEO } from './components/SEO';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { WhyChooseUs } from './components/WhyChooseUs';
import { FamilyPlan } from './components/FamilyPlan';
import { ServiceAreas } from './components/ServiceAreas';
import { Gallery } from './components/Gallery';
import { Reviews } from './components/Reviews';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { SocialProofPopup } from './components/SocialProofPopup';

export default function App() {
  return (
    <div className="font-sans text-dr-black overflow-x-hidden min-h-screen flex flex-col">
      <SEO />
      <SocialProofPopup />
      
      <Header />
      
      <main className="flex-grow">
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <FamilyPlan />
        <ServiceAreas />
        <Gallery />
        <Reviews />
        <FAQ />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
