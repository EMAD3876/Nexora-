"use client";

import { motion } from "motion/react";
import Image from "next/image";

export function About() {
  return (
    <section id="about" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">The Story Behind <span className="text-primary">Nexora</span></h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Founded by a solo developer with a passion for clean code and aesthetic design, Nexora was born out of the desire to bridge the gap between creative vision and technical execution.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              With years of experience building products for startups and enterprises, I focus on delivering full-stack solutions that are not just visually stunning, but also robust, secure, and easily maintainable.
            </p>
            <div className="flex gap-4 pt-4">
              <div className="space-y-2">
                <h4 className="font-bold text-3xl">10+</h4>
                <p className="text-sm text-muted-foreground">Years Experience</p>
              </div>
              <div className="space-y-2 border-l pl-4 border-border">
                <h4 className="font-bold text-3xl">50+</h4>
                <p className="text-sm text-muted-foreground">Projects Delivered</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative h-[500px] w-full rounded-2xl overflow-hidden border bg-muted"
          >
            <Image
              src="https://picsum.photos/seed/developer/800/1000"
              alt="Developer Workspace"
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
