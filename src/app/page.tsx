import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import ServicesSection from '@/components/ServicesSection';
import FounderSection from '@/components/FounderSection';
import ContentSection from '@/components/ContentSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import NoSSR from '@/components/NoSSR';

export default function Home() {
  return (
    <main>
      <NoSSR>
        <Navigation />
        <HeroSection />
      </NoSSR>
      <ServicesSection />
      <FounderSection />
      <ContentSection />
      <NoSSR>
        <ContactSection />
      </NoSSR>
      <Footer />
    </main>
  );
}
