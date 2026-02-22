import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Heart, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';

const TEMPLATES = [
  { id: 1, name: 'UI Kit Pro', category: 'UI Kit', price: 299, image: 'https://picsum.photos/seed/ui/800/600' },
  { id: 2, name: 'Brand Identity System', category: 'Branding', price: 199, image: 'https://picsum.photos/seed/brand/800/600' },
  { id: 3, name: 'Motion Graphics Pack', category: 'Motion', price: 149, image: 'https://picsum.photos/seed/motion/800/600' },
  { id: 4, name: 'Social Media Bundle', category: 'Social', price: 99, image: 'https://picsum.photos/seed/social/800/600' },
  { id: 5, name: 'SaaS Landing Page', category: 'Web', price: 129, image: 'https://picsum.photos/seed/saas/800/600' },
  { id: 6, name: 'Pitch Deck Master', category: 'Presentation', price: 79, image: 'https://picsum.photos/seed/pitch/800/600' },
];

export default function StorePage() {
  return (
    <div className="container mx-auto px-6 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold font-display mb-4">Template Store</h1>
        <p className="text-[var(--text-muted)] text-lg">Premium assets for modern brands.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Filters Sidebar */}
        <aside className="w-full md:w-64 space-y-8">
          <div>
            <h3 className="font-semibold mb-4">Categories</h3>
            <div className="space-y-2">
              {['All', 'UI Kits', 'Branding', 'Motion', 'Social', 'Presentations'].map((cat) => (
                <div key={cat} className="flex items-center gap-2">
                  <input type="checkbox" id={cat} className="rounded border-[var(--border)] bg-[var(--bg-secondary)]" />
                  <label htmlFor={cat} className="text-sm text-[var(--text-muted)] hover:text-white cursor-pointer">{cat}</label>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Software</h3>
            <div className="space-y-2">
              {['Figma', 'Adobe XD', 'After Effects', 'Canva'].map((soft) => (
                <div key={soft} className="flex items-center gap-2">
                  <input type="checkbox" id={soft} className="rounded border-[var(--border)] bg-[var(--bg-secondary)]" />
                  <label htmlFor={soft} className="text-sm text-[var(--text-muted)] hover:text-white cursor-pointer">{soft}</label>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Price Range</h3>
            <input type="range" className="w-full accent-[var(--accent-red)]" />
            <div className="flex justify-between text-xs text-[var(--text-muted)] mt-2">
              <span>$0</span>
              <span>$500+</span>
            </div>
          </div>
        </aside>

        {/* Template Grid */}
        <div className="flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TEMPLATES.map((template, i) => (
              <motion.div
                key={template.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="overflow-hidden group border-[var(--border)] bg-[var(--bg-secondary)] hover:border-[var(--accent-red)]/50 transition-all duration-300">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img 
                      src={template.image} 
                      alt={template.name}
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                      <Button size="sm" variant="secondary" className="rounded-full">Preview</Button>
                    </div>
                    <button className="absolute top-3 right-3 p-2 rounded-full bg-black/50 text-white hover:text-[var(--accent-red)] transition-colors">
                      <Heart className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <CardContent className="p-4">
                    <div className="text-xs text-[var(--accent-red)] font-medium mb-1 uppercase tracking-wider">{template.category}</div>
                    <h3 className="font-bold text-lg mb-2 truncate">{template.name}</h3>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold">${template.price}</span>
                    </div>
                  </CardContent>
                  
                  <CardFooter className="p-4 pt-0">
                    <Link to="/checkout" className="w-full">
                      <Button className="w-full bg-[var(--bg-primary)] border border-[var(--border)] hover:bg-[var(--accent-red)] hover:border-[var(--accent-red)] transition-all group-hover:shadow-[var(--glow-subtle)]">
                        <ShoppingCart className="w-4 h-4 mr-2" /> Add to Cart
                      </Button>
                    </Link>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
