import { impactStats } from '@/lib/data';
import { Card, CardContent } from '../ui/card';

export function ImpactSection() {
  return (
    <section
      id="impact"
      className="w-full section-padding bg-card"
    >
      <div className="container mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">
          The Real Impact
        </h2>
        <p className="max-w-3xl mx-auto text-muted-foreground mb-4">
          By merging automation with human creativity, we enhance speed, personalization, and scalability without losing authenticity. Our AI-driven frameworks are already transforming how marketing teams work, measure, and communicate.
        </p>
        <p className="max-w-3xl mx-auto text-muted-foreground mb-12 italic">
          “AI isn’t replacing creativity — it’s amplifying it.” — Dr. P. Shobha Rani
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {impactStats.map((stat, index) => (
            <Card
              key={stat.label}
              className="bg-background/30 border-border/50"
            >
              <CardContent className="p-8">
                <p className="text-5xl font-bold text-primary font-headline mb-2">
                  {stat.value}
                </p>
                <p className="text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
