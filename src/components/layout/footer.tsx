import Link from 'next/link';
import { footerLinks } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Bot } from 'lucide-react';

export function Footer() {
  return (
    <footer className="w-full bg-foreground text-background">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Bot className="h-7 w-7 text-primary" />
            <span className="text-lg font-bold font-headline">
              GenAI Marketing
            </span>
          </div>
          <p className="text-sm text-center text-muted-foreground">
            © 2025 Generative AI in Marketing — Created by R.M.K Engineering College AI & Data Science Team
          </p>
          <div className="flex items-center gap-2">
            {footerLinks.map((item) => (
              <Button
                key={item.platform}
                variant="ghost"
                size="icon"
                asChild
                aria-label={item.platform}
              >
                <Link href={item.link} target="_blank">
                  <item.icon className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors" />
                </Link>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
