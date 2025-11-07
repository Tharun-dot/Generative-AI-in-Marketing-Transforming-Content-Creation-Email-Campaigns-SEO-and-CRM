import { impactStats } from '@/lib/data';
import { Card, CardContent } from '../ui/card';

export function ImpactSection() {
  return (
    <section
      id="impact"
      className="w-full section-padding bg-card"
    >
      <div className="container mx-auto text-center">
        <div className="max-w-3xl mx-auto animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">
            The Real-World Impact
          </h2>
          <p className="text-muted-foreground text-lg mb-4">
            By merging automation with human creativity, our frameworks enhance speed, personalization, and scalability without losing authenticity. Discover how AI-driven strategies are transforming marketing workflows, performance measurement, and brand communication.
          </p>
          <p className="max-w-3xl mx-auto text-foreground/80 mb-12 italic text-xl">
            “AI isn’t replacing creativity — it’s amplifying it.” — Dr. P. Shobha Rani
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {impactStats.map((stat, index) => (
            <div
              key={stat.label}
              className="animate-fade-in-up"
              style={{ animationDelay: `${200 + index * 150}ms` }}
            >
              <Card
                className="bg-background/30 border-border/50 h-full"
              >
                <CardContent className="p-8 flex flex-col items-center justify-center">
                  <p className="text-5xl lg:text-6xl font-bold text-primary font-headline mb-2">
                    {stat.value}
                  </p>
                  <p className="text-muted-foreground text-center">{stat.label}</p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
