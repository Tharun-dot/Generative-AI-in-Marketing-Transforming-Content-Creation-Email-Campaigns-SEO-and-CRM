import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { aboutFeatures } from '@/lib/data';
import { CheckCircle2 } from 'lucide-react';

export function AboutSection() {
  const aboutImage = PlaceHolderImages.find(
    (img) => img.id === 'ai-marketing-hologram'
  );

  return (
    <section id="about" className="w-full bg-card section-padding">
      <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">
            What We Do
          </h2>
          <p className="text-muted-foreground text-lg">
            Generative AI is not just a technology; it’s a creative partner. We harness its power to automate content creation, personalize customer journeys, and unearth predictive insights. Our initiative explores how AI can amplify human creativity—merging data, emotion, and intelligence to forge authentic connections at an unprecedented scale.
          </p>
          <p className="text-foreground/90 font-medium border-l-4 border-primary pl-4">
            Our mission is to build transparent, ethical, and high-performing AI systems that empower marketers to innovate and build deeper, more meaningful customer relationships.
          </p>
          <ul className="space-y-4 pt-4">
            {aboutFeatures.map((feature, index) => (
              <li
                key={index}
                className="flex items-start gap-3"
                style={{ animationDelay: `${200 + index * 150}ms` }}
              >
                <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <span className="font-medium text-foreground/90">{feature}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex justify-center items-center animate-fade-in-up [animation-delay:200ms]">
          {aboutImage && (
            <Image
              src={aboutImage.imageUrl}
              alt={aboutImage.description}
              width={500}
              height={375}
              className="rounded-lg shadow-2xl shadow-primary/10"
              data-ai-hint={aboutImage.imageHint}
            />
          )}
        </div>
      </div>
    </section>
  );
}
