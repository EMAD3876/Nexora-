"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button, buttonVariants } from "@/components/ui/button";
import Image from "next/image";
import { Github, ExternalLink } from "lucide-react";

type Category = "All" | "Web App" | "Website" | "Backend";

export function Projects() {
  const [filter, setFilter] = useState<Category>("All");

  const categories: Category[] = ["All", "Web App", "Website", "Backend"];

  const projects = [
    {
      id: 1,
      title: "FinTech Dashboard",
      category: "Web App",
      image: "https://picsum.photos/seed/fintech/800/600",
      description: "A comprehensive financial dashboard with real-time analytics.",
      github: "#",
      live: "#",
    },
    {
      id: 2,
      title: "EcoStore E-commerce",
      category: "Website",
      image: "https://picsum.photos/seed/ecommerce/800/600",
      description: "A modern headless e-commerce store built with Next.js and Shopify.",
      github: "#",
      live: "#",
    },
    {
      id: 3,
      title: "Logis API Services",
      category: "Backend",
      image: "https://picsum.photos/seed/api/800/600",
      description: "A highly-available microservices backend for logistics tracking.",
      github: "#",
      live: "#",
    },
    {
      id: 4,
      title: "AI Chat Interface",
      category: "Web App",
      image: "https://picsum.photos/seed/aichat/800/600",
      description: "A conversational UI for interacting with large language models.",
      github: "#",
      live: "#",
    },
    {
      id: 5,
      title: "Real Estate Portal",
      category: "Website",
      image: "https://picsum.photos/seed/realestate/800/600",
      description: "Property listing website with advanced search and map integrations.",
      github: "#",
      live: "#",
    },
    {
      id: 6,
      title: "Auth Gateway",
      category: "Backend",
      image: "https://picsum.photos/seed/auth/800/600",
      description: "Secure, scalable authentication and authorization service Gateway.",
      github: "#",
      live: "#",
    },
  ];

  const filteredProjects = projects.filter(
    (project) => filter === "All" || project.category === filter
  );

  return (
    <section id="projects" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Featured Projects</h2>
          <p className="text-lg text-muted-foreground">A selection of our recent work across different domains.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <Button
              key={category}
              variant={filter === category ? "default" : "outline"}
              onClick={() => setFilter(category)}
              className="rounded-full"
            >
              {category}
            </Button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="overflow-hidden h-full flex flex-col group border-border/50 bg-background/50 backdrop-blur">
                  <div className="relative h-48 w-full overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <CardContent className="p-6 flex-grow">
                    <div className="text-xs font-semibold text-primary mb-2 uppercase tracking-wider">{project.category}</div>
                    <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                    <p className="text-muted-foreground">{project.description}</p>
                  </CardContent>
                  <CardFooter className="p-6 pt-0 flex gap-4">
                    <a href={project.live} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "outline", size: "sm", className: "w-full" })}>
                      <ExternalLink className="mr-2 h-4 w-4" /> Live
                    </a>
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "outline", size: "sm", className: "w-full" })}>
                      <Github className="mr-2 h-4 w-4" /> Code
                    </a>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
