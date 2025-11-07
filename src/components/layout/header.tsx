'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Bot, Menu } from 'lucide-react';

import { navLinks } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

function RobotFace() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 200"
      className="absolute right-0 top-1/2 -translate-y-1/2 h-48 w-48 text-primary/5 opacity-50 pointer-events-none -mr-8"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="2" fill="none">
        <path d="M50 30h100a10 10 0 0 1 10 10v10H40V40a10 10 0 0 1 10-10z" />
        <path d="M40 50v90a10 10 0 0 0 10 10h100a10 10 0 0 0 10-10V50z" />
        <circle cx="80" cy="90" r="8" fill="currentColor" />
        <circle cx="120" cy="90" r="8" fill="currentColor" />
        <path d="M80 120h40" />
      </g>
    </svg>
  );
}

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-background/80 backdrop-blur-lg border-b border-border'
          : 'bg-transparent'
      )}
    >
      <div className="container mx-auto flex h-20 items-center justify-between px-6 relative overflow-hidden">
        <Link href="/" className="flex items-center gap-2 z-10">
          <Bot className="h-7 w-7 text-primary" />
          <span className="text-xl font-bold font-headline">
            GenAI_Marketing
          </span>
        </Link>

        <RobotFace />

        <nav className="hidden md:flex items-center gap-6 z-10">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block z-10">
          <Button asChild>
            <Link href="#join">Join the Initiative</Link>
          </Button>
        </div>

        <div className="md:hidden z-10">
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2">
                  <Bot className="h-6 w-6 text-primary" />
                  <span className="text-lg font-bold font-headline">
                    GenAI_Marketing
                  </span>
                </SheetTitle>
              </SheetHeader>
              <nav className="mt-8 flex flex-col gap-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-lg font-medium text-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              <Button asChild className="mt-8 w-full">
                <Link href="#join" onClick={() => setIsMenuOpen(false)}>
                  Join the Initiative
                </Link>
              </Button>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
