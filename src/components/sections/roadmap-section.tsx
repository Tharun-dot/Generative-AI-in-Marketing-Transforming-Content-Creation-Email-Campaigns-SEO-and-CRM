import { roadmapItems } from '@/lib/data';
import { Check, GitCommit } from 'lucide-react';

export function RoadmapSection() {
  return (
    <section id="roadmap" className="w-full section-padding bg-foreground text-background">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-headline mb-12">
          Our Vision Roadmap
        </h2>
        <div className="relative max-w-2xl mx-auto">
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2"></div>
          {roadmapItems.map((item, index) => (
            <div key={index} className="relative mb-12 flex items-center justify-between w-full">
              <div
                className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}
                style={{ order: index % 2 === 0 ? 1 : 3 }}
              >
                <p className="font-bold text-primary text-xl">{item.year}</p>
                <p className="text-muted-foreground">{item.milestone}</p>
              </div>
              <div
                className="z-10 bg-primary rounded-full p-2"
                style={{ order: 2 }}
              >
                <GitCommit className="h-5 w-5 text-primary-foreground" />
              </div>
              <div className="w-1/2" style={{ order: index % 2 === 0 ? 3 : 1 }}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
