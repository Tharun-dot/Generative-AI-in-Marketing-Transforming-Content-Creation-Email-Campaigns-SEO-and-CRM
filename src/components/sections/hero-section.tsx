import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { TypingEffect } from '@/components/shared/typing-effect';
import { ArrowDown } from 'lucide-react';

export function HeroSection() {
  const heroImage = PlaceHolderImages.find(
    (img) => img.id === 'ai-digital-network'
  );

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex items-center justify-center section-padding overflow-hidden"
      style={{
        background: 'animated-gradient(#ffffff, #f5f7fa)',
      }}
    >
      <div className="absolute inset-0 bg-grid-pattern opacity-20 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
      <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center text-center md:text-left">
        <div className="flex flex-col items-center md:items-start space-y-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-headline tracking-tighter animate-fade-in-up">
            Redefining Marketing with{' '}
            <span className="text-primary">Generative AI</span>
          </h1>
          <div className="text-lg md:text-xl text-muted-foreground max-w-xl [animation-delay:300ms] animate-fade-in-up">
            <TypingEffect text="Empowering brands with AI-driven creativity and intelligence. Where personalization meets automation. Building the future of marketing through responsible AI." />
          </div>
          <div className="flex flex-col sm:flex-row gap-4 [animation-delay:600ms] animate-fade-in-up">
            <Button size="lg" asChild>
              <Link href="#join">Join the Initiative</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/Gen_AI_marketing_conference_paper.pdf" target="_blank">Read the Research Paper</Link>
            </Button>
          </div>
        </div>
        <div className="relative flex justify-center items-center [animation-delay:200ms] animate-fade-in-up">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              width={500}
              height={500}
              priority
              className="animate-float"
              data-ai-hint={heroImage.imageHint}
            />
          )}
        </div>
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <ArrowDown className="h-6 w-6 text-muted-foreground animate-bounce" />
      </div>
    </section>
  );
}
