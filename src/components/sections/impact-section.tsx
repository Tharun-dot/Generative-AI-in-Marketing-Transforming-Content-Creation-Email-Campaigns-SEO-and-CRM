import { impactStats } from '@/lib/data';
import { Card, CardContent } from '../ui/card';

export function ImpactSection() {
  return (
    <section
      id="impact"
      className="w-full section-padding bg-card"
      style={{
        backgroundImage:
          'radial-gradient(circle at 10% 20%, hsl(var(--primary) / 0.05), transparent 30%), radial-gradient(circle at 90% 80%, hsl(var(--secondary) / 0.1), transparent 40%)',
      }}
    >
      <div className="container mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">
          Why This Matters
        </h2>
        <p className="max-w-3xl mx-auto text-muted-foreground mb-12">
          Our initiative bridges innovation and integrity. By combining
          automation with human insight, we help marketers achieve
          unprecedented efficiency without sacrificing authenticity. Real-world
          integrations show how GenAI is redefining strategy, speed, and
          storytelling.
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
