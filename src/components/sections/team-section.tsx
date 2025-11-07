import Link from 'next/link';
import { teamMembers } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Mail, Linkedin } from 'lucide-react';
import { Button } from '../ui/button';

export function TeamSection() {
  return (
    <section id="team" className="w-full section-padding">
      <div className="container mx-auto text-center">
        <div className="max-w-3xl mx-auto mb-12 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">
              Meet the Innovators
            </h2>
            <p className="text-muted-foreground text-lg">
              Our team is a collective of AI researchers, developers, and strategists united by a passion for building the future of marketing technology.
            </p>
        </div>
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full max-w-sm sm:max-w-xl md:max-w-3xl lg:max-w-5xl mx-auto"
        >
          <CarouselContent>
            {teamMembers.map((member, index) => (
              <CarouselItem
                key={index}
                className="sm:basis-1/2 lg:basis-1/3"
              >
                <div className="p-1 h-full">
                  <Card className="overflow-hidden group text-left h-full flex flex-col">
                    <CardContent className="p-6 flex flex-col flex-grow">
                      <div className="flex-grow">
                        <h3 className="text-xl font-bold font-headline">
                          {member.name}
                        </h3>
                        <p className="text-primary font-medium">{member.role}</p>
                        <p className="text-muted-foreground mt-2 text-sm min-h-[60px]">{member.bio}</p>
                      </div>
                      <div className="flex items-center gap-2 mt-4">
                         <Button
                          variant="ghost"
                          size="icon"
                          asChild
                          aria-label="LinkedIn"
                        >
                          <Link href={member.social.linkedin} target="_blank">
                            <Linkedin className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors" />
                          </Link>
                        </Button>
                         <Button
                          variant="ghost"
                          size="icon"
                          asChild
                          aria-label="Email"
                        >
                          <Link href={`mailto:${member.social.email}`}>
                            <Mail className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors" />
                          </Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </div>
    </section>
  );
}
