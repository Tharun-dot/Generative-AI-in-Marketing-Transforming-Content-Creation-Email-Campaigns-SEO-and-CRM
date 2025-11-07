import { futureContent } from '@/lib/data';
import { Rocket } from 'lucide-react';

export function FutureSection() {
  return (
    <section id="future" className="w-full section-padding bg-secondary">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-headline text-background mb-12">
          The Future of GenAI Marketing
        </h2>
        <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          {futureContent.map((item, index) => (
            <div key={index} className="flex items-start gap-4">
              <div className="bg-primary/20 text-primary p-2 rounded-full mt-1">
                <Rocket className="h-5 w-5" />
              </div>
              <p className="text-lg text-background/80">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
