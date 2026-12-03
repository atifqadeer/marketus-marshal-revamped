import {useEffect} from 'react';
import {useLocation} from 'react-router-dom';
import {Footer} from '../components/layout/Footer';
import {Navbar} from '../components/layout/Navbar';
import {ClientShowcaseSection} from '../components/sections/ClientShowcaseSection';
import {ConsultationSection} from '../components/sections/ConsultationSection';
import {FeaturedWorkSection} from '../components/sections/FeaturedWorkSection';
import {HeroSection} from '../components/sections/HeroSection';
import {ImpressiveOutcomesSection} from '../components/sections/ImpressiveOutcomesSection';
import {NewsletterBannerSection} from '../components/sections/NewsletterBannerSection';
import {ServicesSection} from '../components/sections/ServicesSection';
import {TestimonialsSection} from '../components/sections/TestimonialsSection';
import {WhoWeAreSection} from '../components/sections/WhoWeAreSection';
import {WhyChooseUsSection} from '../components/sections/WhyChooseUsSection';
import {SeoHead} from '../components/seo/SeoHead';

export function HomePage() {
  const {hash} = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        setTimeout(() => target.scrollIntoView({behavior: 'smooth'}), 100);
      }
    }
  }, [hash]);

  return (
    <div className="min-h-screen bg-[#F4F7FB]">
      <SeoHead
        title="Marketus Marshal — Piloting Your Journey to Digital Success"
        description="Marketus Marshal is an international digital marketing, web solutions, and AI automation agency based in Doha, Qatar, serving businesses worldwide."
      />
      <Navbar darkHero />
      <main>
        <HeroSection />
        <WhoWeAreSection />
        <ClientShowcaseSection />
        <ServicesSection />
        <FeaturedWorkSection />
        <WhyChooseUsSection />
        <ImpressiveOutcomesSection />
        <TestimonialsSection />
        <ConsultationSection />
        <NewsletterBannerSection />
      </main>
      <Footer />
    </div>
  );
}
