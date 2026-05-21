"use client";

import { motion } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { MonitorSmartphone, PenTool, Server, LineChart } from "lucide-react";

export function Services() {
  const services = [
    {
      title: "Web App Development",
      description: "Full-stack web applications built with modern frameworks like Next.js and React.",
      icon: MonitorSmartphone,
    },
    {
      title: "UI/UX Design",
      description: "Beautiful, intuitive, and accessible user interfaces that engage your audience.",
      icon: PenTool,
    },
    {
      title: "API & Backend",
      description: "Scalable backend systems, RESTful APIs, and database architecture.",
      icon: Server,
    },
    {
      title: "SEO Optimization",
      description: "Technical SEO and performance optimizations to rank higher on search engines.",
      icon: LineChart,
    },
  ];

  return (
    <section id="services" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Our Services</h2>
          <p className="text-lg text-muted-foreground">Comprehensive solutions tailored to your digital needs.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full bg-background/50 backdrop-blur border-border/50 hover:bg-muted/50 transition-colors">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <service.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{service.description}</CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
