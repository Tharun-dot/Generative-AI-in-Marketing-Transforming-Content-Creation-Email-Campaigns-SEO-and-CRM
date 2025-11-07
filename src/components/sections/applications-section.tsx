'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { applicationItems } from '@/lib/data';
import type { LucideIcon } from 'lucide-react';
import { ContentGenerationDemo } from '../demos/content-generation-demo';
import { EmailOptimizationDemo } from '../demos/email-optimization-demo';
import { SeoPredictionDemo } from '../demos/seo-prediction-demo';
import { CrmEnhancementDemo } from '../demos/crm-enhancement-demo';

type DemoType = 'content' | 'email' | 'seo' | 'crm';

type DemoState = {
  isOpen: boolean;
  demoType: DemoType | null;
  title: string;
  description: string;
  Icon: LucideIcon | null;
};

export function ApplicationsSection() {
  const [demoState, setDemoState] = useState<DemoState>({
    isOpen: false,
    demoType: null,
    title: '',
    description: '',
    Icon: null,
  });

  const openDemo = (
    demoType: DemoType,
    title: string,
    description: string,
    Icon: LucideIcon
  ) => {
    setDemoState({ isOpen: true, demoType, title, description, Icon });
  };

  const closeDemo = () => {
    setDemoState({
      isOpen: false,
      demoType: null,
      title: '',
      description: '',
      Icon: null,
    });
  };

  const renderDemo = () => {
    switch (demoState.demoType) {
      case 'content':
        return <ContentGenerationDemo />;
      case 'email':
        return <EmailOptimizationDemo />;
      case 'seo':
        return <SeoPredictionDemo />;
      case 'crm':
        return <CrmEnhancementDemo />;
      default:
        return null;
    }
  };

  return (
    <section id="applications" className="w-full section-padding bg-secondary">
      <div className="container mx-auto text-center">
        <div className="max-w-3xl mx-auto mb-12 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">
              Live-Action AI Marketing Suite
            </h2>
            <p className="text-muted-foreground text-lg">
              Explore how Generative AI is revolutionizing key areas of marketing.
              Click any card to launch an interactive demo and see the technology in action.
            </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {applicationItems.map((item, index) => (
            <div
              key={item.title}
              className="animate-fade-in-up"
              style={{ animationDelay: `${200 + index * 150}ms` }}
            >
                <Card
                  className="bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2 transition-all duration-300 cursor-pointer text-left h-full"
                  onClick={() =>
                    openDemo(item.demoType, item.title, item.description, item.icon)
                  }
                >
                  <CardHeader>
                    <div className="bg-primary/10 text-primary p-3 rounded-lg w-min mb-4">
                      <item.icon className="h-8 w-8" />
                    </div>
                    <CardTitle className="text-xl font-headline">
                      {item.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
            </div>
          ))}
        </div>
      </div>
      <Dialog open={demoState.isOpen} onOpenChange={closeDemo}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            {demoState.Icon && (
              <div className="flex items-center gap-4">
                <div className="bg-primary/10 text-primary p-3 rounded-lg w-min">
                  <demoState.Icon className="h-6 w-6" />
                </div>
                <div>
                  <DialogTitle className="text-2xl font-headline">
                    {demoState.title}
                  </DialogTitle>
                  <DialogDescription>{demoState.description}</DialogDescription>
                </div>
              </div>
            )}
          </DialogHeader>
          <div className="mt-4">{renderDemo()}</div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
