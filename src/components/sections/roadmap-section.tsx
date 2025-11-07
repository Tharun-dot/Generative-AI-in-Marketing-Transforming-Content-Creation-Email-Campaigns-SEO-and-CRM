import { roadmapItems } from '@/lib/data';
import { GitCommit } from 'lucide-react';

export function RoadmapSection() {
  return (
    <section id="roadmap" className="w-full section-padding bg-foreground text-background">
      <div className="container mx-auto text-center">
        <div className="max-w-3xl mx-auto mb-12 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">
              Our Vision Roadmap
            </h2>
            <p className="text-muted-foreground text-lg">
              We are on a multi-year journey to redefine the marketing landscape. Our roadmap outlines our commitment to continuous innovation and ethical AI development.
            </p>
        </div>
        <div className="relative max-w-2xl mx-auto mt-8">
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2"></div>
          {roadmapItems.map((item, index) => (
            <div
              key={index}
              className="relative mb-12 flex items-center justify-between w-full animate-fade-in-up"
              style={{ animationDelay: `${200 + index * 150}ms` }}
            >
              <div
                className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}
                style={{ order: index % 2 === 0 ? 1 : 3 }}
              >
                <p className="font-bold text-primary text-xl mb-1">{item.year}</p>
                <p className="text-muted-foreground">{item.milestone}</p>
              </div>
              <div
                className="z-10 bg-primary rounded-full p-3 shadow-lg shadow-primary/30"
                style={{ order: 2 }}
              >
                <GitCommit className="h-6 w-6 text-primary-foreground" />
              </div>
              <div className="w-1/2" style={{ order: index % 2 === 0 ? 3 : 1 }}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
