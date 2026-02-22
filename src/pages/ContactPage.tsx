import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Check, ChevronRight, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ContactPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    brand: '',
    services: [] as string[],
    budget: 5000,
    message: '',
    timeline: 'Flexible'
  });

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    localStorage.setItem('lako_contact_data', JSON.stringify(formData));
    navigate('/welcome');
  };

  const toggleService = (service: string) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(service) 
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service]
    }));
  };

  return (
    <div className="min-h-screen pt-24 pb-12 container mx-auto px-6 max-w-3xl">
      <div className="mb-12">
        <div className="flex items-center gap-4 mb-4">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border transition-colors ${step >= 1 ? 'bg-[var(--accent-red)] border-[var(--accent-red)] text-white' : 'border-[var(--border)] text-[var(--text-muted)]'}`}>1</div>
          <div className={`h-0.5 flex-1 transition-colors ${step >= 2 ? 'bg-[var(--accent-red)]' : 'bg-[var(--border)]'}`} />
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border transition-colors ${step >= 2 ? 'bg-[var(--accent-red)] border-[var(--accent-red)] text-white' : 'border-[var(--border)] text-[var(--text-muted)]'}`}>2</div>
          <div className={`h-0.5 flex-1 transition-colors ${step >= 3 ? 'bg-[var(--accent-red)]' : 'bg-[var(--border)]'}`} />
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border transition-colors ${step >= 3 ? 'bg-[var(--accent-red)] border-[var(--accent-red)] text-white' : 'border-[var(--border)] text-[var(--text-muted)]'}`}>3</div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-bold font-display">Who are you?</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Full Name</label>
                <Input 
                  value={formData.name} 
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  placeholder="John Doe" 
                  className="h-12"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <Input 
                  value={formData.email} 
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  placeholder="john@company.com" 
                  className="h-12"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Brand / Company</label>
                <Input 
                  value={formData.brand} 
                  onChange={e => setFormData({...formData, brand: e.target.value})}
                  placeholder="Acme Inc." 
                  className="h-12"
                />
              </div>
            </div>
            <div className="flex justify-end pt-6">
              <Button onClick={handleNext} size="lg" className="bg-[var(--accent-red)] hover:bg-[var(--accent-red)]/90">
                Next Step <ChevronRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
          >
            <h2 className="text-3xl font-bold font-display">What do you need?</h2>
            
            <div>
              <label className="block text-sm font-medium mb-4">Services Required</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {['Branding', 'Web Dev', 'Motion', 'Social', 'UI/UX', 'Video'].map((service) => (
                  <button
                    key={service}
                    onClick={() => toggleService(service)}
                    className={`p-4 rounded-xl border transition-all text-left ${
                      formData.services.includes(service)
                        ? 'border-[var(--accent-red)] bg-[var(--accent-red)]/10 text-white shadow-[var(--glow-subtle)]'
                        : 'border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text-muted)] hover:border-white/20'
                    }`}
                  >
                    <span className="font-medium">{service}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-4">
                Budget Range: <span className="text-[var(--accent-red)] font-bold">${formData.budget.toLocaleString()}+</span>
              </label>
              <input 
                type="range" 
                min="500" 
                max="50000" 
                step="500"
                value={formData.budget}
                onChange={e => setFormData({...formData, budget: parseInt(e.target.value)})}
                className="w-full accent-[var(--accent-red)] h-2 bg-[var(--bg-secondary)] rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-xs text-[var(--text-muted)] mt-2">
                <span>$500</span>
                <span>$50,000+</span>
              </div>
            </div>

            <div className="flex justify-between pt-6">
              <Button variant="ghost" onClick={handleBack}>
                <ArrowLeft className="mr-2 w-4 h-4" /> Back
              </Button>
              <Button onClick={handleNext} size="lg" className="bg-[var(--accent-red)] hover:bg-[var(--accent-red)]/90">
                Next Step <ChevronRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-bold font-display">Tell us more</h2>
            
            <div>
              <label className="block text-sm font-medium mb-2">Project Description</label>
              <textarea 
                value={formData.message}
                onChange={e => setFormData({...formData, message: e.target.value})}
                className="w-full h-32 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] p-4 text-sm focus:outline-none focus:border-[var(--accent-red)] resize-none"
                placeholder="Tell us about your goals, target audience, and vision..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Timeline</label>
              <select 
                value={formData.timeline}
                onChange={e => setFormData({...formData, timeline: e.target.value})}
                className="w-full h-12 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] px-4 text-sm focus:outline-none focus:border-[var(--accent-red)]"
              >
                <option>ASAP</option>
                <option>1 Month</option>
                <option>2-3 Months</option>
                <option>Flexible</option>
              </select>
            </div>

            <div className="flex justify-between pt-6">
              <Button variant="ghost" onClick={handleBack}>
                <ArrowLeft className="mr-2 w-4 h-4" /> Back
              </Button>
              <Button onClick={handleSubmit} size="lg" className="bg-[var(--accent-red)] hover:bg-[var(--accent-red)]/90 shadow-[var(--glow-red)]">
                Submit Project <Check className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
