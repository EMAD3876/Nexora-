"use client";

import { Code2, Github, Twitter, Linkedin, ArrowUp } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t bg-background pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2 space-y-6">
             <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-cyan-400 rounded-lg flex items-center justify-center font-bold text-white shadow-sm">N</div>
              <span className="font-bold text-2xl tracking-tight">NEXORA</span>
            </div>
            <p className="text-muted-foreground max-w-sm">
              Crafting modern, secure, and highly performant web applications for forward-thinking brands.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">About</a></li>
              <li><a href="#services" className="text-muted-foreground hover:text-foreground transition-colors">Services</a></li>
              <li><a href="#projects" className="text-muted-foreground hover:text-foreground transition-colors">Projects</a></li>
              <li><a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Social</h4>
            <div className="flex gap-4">
              <a href="#" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={buttonVariants({ variant: "ghost", size: "icon" })}>
                <Github className="h-5 w-5" />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className={buttonVariants({ variant: "ghost", size: "icon" })}>
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={buttonVariants({ variant: "ghost", size: "icon" })}>
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-col md:flex-row items-center gap-4 text-sm text-muted-foreground flex-1">
            <p>&copy; {currentYear} Nexora Web Development. All rights reserved.</p>
            <div className="hidden md:flex items-center gap-4 border-l border-border pl-4 ml-2">
              <span>Security Status: Nominal</span>
              <span>Latency: 24ms</span>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={scrollToTop} className="rounded-full shadow-sm">
            <ArrowUp className="mr-2 h-4 w-4" /> Back to top
          </Button>
        </div>
      </div>
    </footer>
  );
}
