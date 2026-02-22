import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

export function Navbar() {
  const location = useLocation();
  const isScrolled = React.useState(false);

  // Add scroll listener logic here if needed

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[var(--border)] bg-[var(--bg-primary)]/80 backdrop-blur-md">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="font-mono text-2xl font-bold tracking-tighter">LAKO<span className="text-[var(--accent-red)]">.</span></span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link to="/work" className="text-sm font-medium hover:text-[var(--accent-red)] transition-colors">Work</Link>
          <Link to="/store" className="text-sm font-medium hover:text-[var(--accent-red)] transition-colors">Store</Link>
          <Link to="/services" className="text-sm font-medium hover:text-[var(--accent-red)] transition-colors">Services</Link>
          <Link to="/contact" className="text-sm font-medium hover:text-[var(--accent-red)] transition-colors">Contact</Link>
        </div>

        <div className="flex items-center gap-4">
          <Link to="/auth/login">
            <Button variant="ghost" size="sm">Log In</Button>
          </Link>
          <Link to="/contact">
            <Button size="sm" className="shadow-[var(--glow-subtle)]">Start a Project</Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}

import React from 'react';
