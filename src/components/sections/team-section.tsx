import Image from 'next/image';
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
import { Mail } from 'lucide-react';
import { Button } from '../ui/button';

export function TeamSection() {
  return (
    <section id="team" className="w-full section-padding">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-headline mb-12">
          Meet the Team
        </h2>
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
                <div className="p-1">
                  <Card className="overflow-hidden group">
                    <CardContent className="p-0 flex flex-col items-center text-center">
                      <div className="relative w-full h-64">
                        <Image
                          src={member.image.imageUrl}
                          alt={member.name}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                          data-ai-hint={member.image.imageHint}
                        />
                      </div>
                      <div className="p-6 w-full">
                        <h3 className="text-xl font-bold font-headline">
                          {member.name}
                        </h3>
                        <p className="text-primary">{member.role}</p>
                        <Button
                          variant="ghost"
                          size="sm"
                          asChild
                          className="mt-4"
                        >
                          <Link href={`mailto:${member.email}`}>
                            <Mail className="mr-2 h-4 w-4" />
                            Contact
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
