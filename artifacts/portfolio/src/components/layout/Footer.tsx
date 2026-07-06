import React from "react";
import { PORTFOLIO_DATA } from "@/lib/data";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="py-8 border-t border-border/40 bg-background/50" data-testid="footer">
      <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          &copy; {currentYear} {PORTFOLIO_DATA.name}. All rights reserved.
        </p>
        <div className="flex gap-4">
          {Object.entries(PORTFOLIO_DATA.socials).map(([name, url]) => (
            <a 
              key={name}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-primary transition-colors capitalize"
              data-testid={`footer-social-${name}`}
            >
              {name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
