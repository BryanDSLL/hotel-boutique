import HeroSection from '@/components/HeroSection';
import IntroSection from '@/components/IntroSection';
import ExperienceCarousel from '@/components/ExperienceCarousel';
import AccommodationsSection from '@/components/AccommodationsSection';
import CTASection from '@/components/CTASection';

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <IntroSection />
      <ExperienceCarousel />
      <AccommodationsSection />
      <CTASection />
    </main>
  );
}