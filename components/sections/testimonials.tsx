"use client";

import { motion } from "motion/react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import Image from "next/image";

export function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Jenkins",
      role: "CTO, TechnoSphere",
      content: "Nexora completely transformed our legacy systems into a modern, lightning-fast application. The attention to detail and secure architecture were outstanding.",
      image: "https://picsum.photos/seed/sarah/100/100",
      rating: 5,
    },
    {
      id: 2,
      name: "David Chen",
      role: "Founder, GrowthStart",
      content: "Working with a solo developer who understands both UI/UX and complex backend logic is rare. Excellent communication and delivered ahead of schedule.",
      image: "https://picsum.photos/seed/david/100/100",
      rating: 5,
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      role: "Marketing Director, Bloom",
      content: "Our new e-commerce platform looks beautiful and performs incredibly well. The SEO optimizations helped us double our organic traffic in just 3 months.",
      image: "https://picsum.photos/seed/emily/100/100",
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Client Feedback</h2>
          <p className="text-lg text-muted-foreground">What people are saying about our work.</p>
        </div>

        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.5 }}
           className="max-w-4xl mx-auto"
        >
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {testimonials.map((testimonial) => (
                <CarouselItem key={testimonial.id} className="md:basis-1/2 lg:basis-1/2 p-4">
                  <Card className="h-full bg-background/50 backdrop-blur border-border/50">
                    <CardContent className="p-6 flex flex-col justify-between h-full space-y-6">
                      <div className="flex gap-1 text-yellow-500">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-current" />
                        ))}
                      </div>
                      <p className="text-muted-foreground italic flex-grow">&quot;{testimonial.content}&quot;</p>
                      <div className="flex items-center gap-4">
                        <div className="relative w-12 h-12 rounded-full overflow-hidden border">
                          <Image
                            src={testimonial.image}
                            alt={testimonial.name}
                            fill
                            className="object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div>
                          <h4 className="font-semibold">{testimonial.name}</h4>
                          <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center gap-4 mt-8">
              <CarouselPrevious className="position-relative translate-y-0 relative left-0 right-0 h-12 w-12" />
              <CarouselNext className="position-relative translate-y-0 relative left-0 right-0 h-12 w-12" />
            </div>
          </Carousel>
        </motion.div>
      </div>
    </section>
  );
}
