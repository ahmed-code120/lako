import { useState, useEffect } from 'react';
import { BootSequence } from '@/components/dashboard/BootSequence';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Code, Palette, Video, Monitor, Smartphone, Globe, Star, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LakoLogo } from '@/components/ui/LakoLogo';

export default function LandingPage() {
  const [isBooted, setIsBooted] = useState(false);

  useEffect(() => {
    // Check if we've already booted in this session
    const hasBooted = sessionStorage.getItem('lako_landing_booted');
    if (hasBooted) {
      setIsBooted(true);
    }
  }, []);

  const handleBootComplete = () => {
    setIsBooted(true);
    sessionStorage.setItem('lako_landing_booted', 'true');
  };

  if (!isBooted) {
    return <BootSequence onComplete={handleBootComplete} />;
  }

  return (
    <div className="overflow-hidden bg-black text-white selection:bg-red-600 selection:text-white">
      {/* Navbar Overlay */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 bg-gradient-to-b from-black/80 to-transparent backdrop-blur-sm">
        <LakoLogo />
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
          <Link to="/work" className="hover:text-white transition-colors">Work</Link>
          <Link to="/lab" className="hover:text-white transition-colors">Lab</Link>
          <Link to="/os" className="hover:text-white transition-colors">OS</Link>
          <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
        </div>
        <Link to="/contact">
          <Button className="bg-red-600 hover:bg-red-700 text-white font-bold tracking-wider rounded-sm px-6">
            START PROJECT
          </Button>
        </Link>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.1)_0%,transparent_60%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none opacity-20" />
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="mb-8 inline-block"
          >
            <div className="px-4 py-1 border border-red-900/50 bg-red-900/10 rounded-full text-xs font-mono text-red-500 tracking-widest uppercase mb-6">
              System Online v4.2.0
            </div>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter mb-8 font-display leading-none"
          >
            READY TO BUILD<br />
            THE <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500">FUTURE?</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            Join the ecosystem and transform your creative workflow with professional grade tools and services.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-6 justify-center"
          >
            <Link to="/contact">
              <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white text-lg px-10 h-16 rounded-sm shadow-[0_0_30px_rgba(220,38,38,0.4)] tracking-wide font-bold">
                INITIALIZE PROJECT
              </Button>
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-xs font-mono text-gray-500"
        >
          <span>SCROLL TO EXPLORE</span>
          <div className="w-px h-12 bg-gradient-to-b from-red-600 to-transparent" />
        </motion.div>
      </section>

      {/* Verified Partners Section */}
      <section className="py-32 border-t border-white/5 bg-black/50 backdrop-blur-sm">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Verified Partners</h2>
            <div className="w-20 h-1 bg-red-600 mx-auto" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              {
                quote: "LAKO didn't just design our film's visual language; they built the entire ecosystem that made production possible. Truly next-gen.",
                author: "Elena Vance",
                role: "Director, Aether Pictures",
                image: "https://picsum.photos/seed/elena/100/100"
              },
              {
                quote: "The speed at which their OS generates cinematic templates is unprecedented. It's essentially the Stripe for movie making.",
                author: "Marcus Thorne",
                role: "Head of Tech, Redroom",
                image: "https://picsum.photos/seed/marcus/100/100"
              }
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="bg-[#0A0A0A] border border-white/10 p-10 rounded-sm hover:border-red-900/50 transition-colors group relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-1 h-full bg-red-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="flex gap-1 text-red-600 mb-6 text-xs">
                  <Star className="w-3 h-3 fill-current" />
                  <Star className="w-3 h-3 fill-current" />
                  <Star className="w-3 h-3 fill-current" />
                  <Star className="w-3 h-3 fill-current" />
                  <Star className="w-3 h-3 fill-current" />
                </div>
                <p className="text-lg text-gray-300 mb-8 italic leading-relaxed">"{testimonial.quote}"</p>
                <div className="flex items-center gap-4">
                  <img src={testimonial.image} alt={testimonial.author} className="w-12 h-12 rounded-full grayscale group-hover:grayscale-0 transition-all border border-white/10" referrerPolicy="no-referrer" />
                  <div>
                    <div className="font-bold text-white">{testimonial.author}</div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider">{testimonial.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-32 bg-black relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.05)_0%,transparent_60%)]" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Choose Your Power</h2>
            <p className="text-gray-500">Simple, transparent pricing for creators at any scale.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Starter Plan */}
            <div className="border border-white/10 rounded-2xl p-8 bg-[#0A0A0A] hover:border-white/20 transition-colors">
              <div className="text-xs font-bold tracking-widest text-gray-500 uppercase mb-4">Starter</div>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl font-bold">$29</span>
                <span className="text-gray-500">/mo</span>
              </div>
              <div className="space-y-4 mb-8 text-sm text-gray-400">
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span>Projects</span>
                  <span className="text-white">3 Projects</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span>Transaction Fees</span>
                  <span className="text-white">2.5%</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span>Custom Domain</span>
                  <span className="text-red-500">×</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span>AI Glow Engine</span>
                  <span className="text-red-500">×</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span>Priority Support</span>
                  <span className="text-white">Email</span>
                </div>
              </div>
              <Button variant="outline" className="w-full border-white/10 hover:bg-white/5 hover:text-white h-12 uppercase tracking-wider text-xs font-bold">
                Get Started
              </Button>
            </div>

            {/* Pro Universe Plan */}
            <div className="border border-red-600 rounded-2xl p-8 bg-[#0A0A0A] relative transform md:-translate-y-4 shadow-[0_0_30px_rgba(220,38,38,0.15)]">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-red-600 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                Most Popular
              </div>
              <div className="text-xs font-bold tracking-widest text-red-500 uppercase mb-4">Pro Universe</div>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl font-bold">$99</span>
                <span className="text-gray-500">/mo</span>
              </div>
              <div className="space-y-4 mb-8 text-sm text-gray-400">
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span>Projects</span>
                  <span className="text-white">Unlimited</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span>Transaction Fees</span>
                  <span className="text-red-500 font-bold">0%</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span>Custom Domain</span>
                  <CheckCircle2 className="w-4 h-4 text-red-500" />
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span>AI Glow Engine</span>
                  <CheckCircle2 className="w-4 h-4 text-red-500" />
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span>Priority Support</span>
                  <span className="text-white">24/7 Priority</span>
                </div>
              </div>
              <Button className="w-full bg-red-600 hover:bg-red-700 text-white h-12 uppercase tracking-wider text-xs font-bold shadow-[0_0_20px_rgba(220,38,38,0.4)]">
                Go Pro Now
              </Button>
            </div>

            {/* Agency Plan */}
            <div className="border border-white/10 rounded-2xl p-8 bg-[#0A0A0A] hover:border-white/20 transition-colors">
              <div className="text-xs font-bold tracking-widest text-gray-500 uppercase mb-4">Agency</div>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl font-bold">$249</span>
                <span className="text-gray-500">/mo</span>
              </div>
              <div className="space-y-4 mb-8 text-sm text-gray-400">
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span>Projects</span>
                  <span className="text-white">Unlimited</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span>Transaction Fees</span>
                  <span className="text-red-500 font-bold">0%</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span>Custom Domain</span>
                  <CheckCircle2 className="w-4 h-4 text-red-500" />
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span>AI Glow Engine</span>
                  <CheckCircle2 className="w-4 h-4 text-red-500" />
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span>Priority Support</span>
                  <span className="text-white">Dedicated Concierge</span>
                </div>
              </div>
              <Button variant="outline" className="w-full border-white/10 hover:bg-white/5 hover:text-white h-12 uppercase tracking-wider text-xs font-bold">
                Contact Sales
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-32 bg-[#050505] border-t border-white/5">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Frequently Asked <span className="text-red-600">Questions</span>
            </h2>
            <p className="text-gray-500">Everything you need to know about the creator operating system.</p>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "What is LAKO?",
                a: "LAKO is a comprehensive digital operating system designed specifically for high-level creators. It integrates marketplace tools, advanced analytics, and AI-driven automation into a single, high-performance environment."
              },
              {
                q: "How does the marketplace work?",
                a: "Our engine handles global transactions, digital fulfillment, and subscription management with 0% transaction fees on Pro plans. It's built for high conversion and seamless customer experiences."
              },
              {
                q: "Can I use my own domain?",
                a: "Absolutely. Pro and Agency plans include custom domain support with automated SSL provisioning, allowing you to maintain your brand identity across all touchpoints."
              },
              {
                q: "Is there a free trial?",
                a: "We are currently in a Private Alpha phase. Successful applicants receive a 14-day trial of the Pro Universe features to experience the full power of the OS."
              }
            ].map((faq, i) => (
              <div key={i} className="border border-white/10 rounded-lg bg-[#0A0A0A] overflow-hidden group">
                <details className="group">
                  <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                    <span className="font-bold text-lg">{faq.q}</span>
                    <span className="text-gray-500 group-open:rotate-45 transition-transform duration-300 text-2xl">+</span>
                  </summary>
                  <div className="px-6 pb-6 text-gray-400 leading-relaxed border-t border-white/5 pt-4">
                    {faq.a}
                  </div>
                </details>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-32 relative">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 border border-white/10">
            {[
              { icon: Palette, title: "Branding", desc: "Identity systems that stand out." },
              { icon: Code, title: "Web Development", desc: "Performance-obsessed code." },
              { icon: Video, title: "Motion Design", desc: "Animation that tells a story." },
              { icon: Monitor, title: "UI/UX Design", desc: "Interfaces people actually love." },
              { icon: Smartphone, title: "Social Media", desc: "Content that converts." },
              { icon: Globe, title: "Video Production", desc: "Cinematic storytelling." },
            ].map((service, i) => (
              <div key={i} className="bg-black p-12 hover:bg-[#050505] transition-colors group relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-red-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <service.icon className="w-8 h-8 text-gray-500 group-hover:text-red-600 transition-colors mb-6" />
                <h3 className="text-xl font-bold mb-2 text-white">{service.title}</h3>
                <p className="text-gray-500 text-sm">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#050505] pt-20 pb-10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-1 md:col-span-1">
              <LakoLogo className="mb-6" />
              <p className="text-gray-500 text-sm leading-relaxed">
                The definitive operating system for high-end cinematic output. Built by artists, for visionaries.
              </p>
            </div>
            
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-6">Services</h4>
              <ul className="space-y-3 text-sm text-gray-500">
                <li><a href="#" className="hover:text-red-600 transition-colors">Virtual Prod</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Motion Graphics</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">VFX Pipeline</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Color Grading</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-6">Ecosystem</h4>
              <ul className="space-y-3 text-sm text-gray-500">
                <li><a href="#" className="hover:text-red-600 transition-colors">Templates</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Assets Store</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Developer API</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Documentation</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-6">Support</h4>
              <ul className="space-y-3 text-sm text-gray-500">
                <li><a href="#" className="hover:text-red-600 transition-colors">Contact Hub</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Status</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-600 uppercase tracking-wider">
            <div>© 2024 LAKO. ALL RIGHTS RESERVED.</div>
            <div className="flex gap-8 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <span className="text-red-900">EST. 2018 / LONDON / TOKYO</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
