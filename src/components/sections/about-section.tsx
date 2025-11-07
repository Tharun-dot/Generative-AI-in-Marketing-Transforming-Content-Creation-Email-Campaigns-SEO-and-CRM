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
        <div className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">
            What We Do
          </h2>
          <p className="text-muted-foreground">
            Generative AI transforms marketing by automating content creation, optimizing SEO, and predicting customer needs. Our initiative explores how AI can enhance creativity rather than replace it — merging data, emotion, and intelligence to produce human-level engagement at scale.
          </p>
          <p className="text-muted-foreground font-medium">
            Our mission is to build transparent, ethical, and high-performing AI systems that empower marketers, not replace them.
          </p>
          <ul className="space-y-4">
            {aboutFeatures.map((feature, index) => (
              <li key={index} className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary" />
                <span className="font-medium">{feature}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex justify-center items-center">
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
