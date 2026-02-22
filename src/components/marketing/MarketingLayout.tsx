import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { motion } from 'motion/react';

export function MarketingLayout() {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] font-sans selection:bg-[var(--accent-red)] selection:text-white">
      {/* Navbar is handled by LandingPage for the main page, but we keep this structure for other marketing pages if any */}
      {/* Actually, LandingPage is self-contained now. We should just render Outlet. */}
      {/* But other pages like Contact might need the layout. */}
      {/* Let's conditionally render Navbar/Footer or just let pages handle it if they diverge significantly. */}
      {/* For now, we will assume LandingPage handles its own layout and other pages might use this. */}
      {/* However, since LandingPage is the index route under this layout, we need to be careful. */}
      {/* The best way is to have LandingPage NOT use the layout's Navbar/Footer if it has its own. */}
      {/* But MarketingLayout wraps it. */}
      {/* We will remove the footer from here to avoid duplication on LandingPage, and ensure other pages have a footer if needed. */}
      {/* Or better, we just render Outlet. */}
      
      <main>
        <Outlet />
      </main>
    </div>
  );
}
