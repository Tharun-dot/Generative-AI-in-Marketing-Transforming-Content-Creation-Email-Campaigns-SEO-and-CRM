import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { aboutFeatures } from '@/lib/data';
import { CheckCircle2 } from 'lucide-react';

export function AboutSection() {
  const aboutImage = PlaceHolderImages.find(
    (img) => img.id === 'neural-network-digital-marketing-3d'
  );

  return (
    <section id="about" className="w-full bg-card section-padding">
      <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">
            A Smarter Way to Market
          </h2>
          <p className="text-muted-foreground">
            Generative AI is rewriting the rules of marketing. Our project
            explores how models like GPT can generate human-level marketing
            content, predict consumer behavior, and deliver personalized
            experiences at scale. By blending data, creativity, and ethics,
            we’re pioneering the future of AI-driven marketing ecosystems.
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
