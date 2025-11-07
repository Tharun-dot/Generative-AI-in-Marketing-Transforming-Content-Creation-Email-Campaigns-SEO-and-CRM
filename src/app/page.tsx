import { AboutSection } from '@/components/sections/about-section';
import { ApplicationsSection } from '@/components/sections/applications-section';
import { FutureSection } from '@/components/sections/future-section';
import { HeroSection } from '@/components/sections/hero-section';
import { ImpactSection } from '@/components/sections/impact-section';
import { JoinSection } from '@/components/sections/join-section';
import { TeamSection } from '@/components/sections/team-section';

export default function Home() {
  return (
    <main className="flex flex-col items-center">
      <HeroSection />
      <AboutSection />
      <ApplicationsSection />
      <ImpactSection />
      <FutureSection />
      <TeamSection />
      <JoinSection />
    </main>
  );
}
