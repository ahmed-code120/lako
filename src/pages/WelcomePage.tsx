import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

const PLANS = [
  { id: 'starter', name: 'Starter', price: 999, features: ['Brand Identity', 'Basic Website', 'Social Templates'] },
  { id: 'growth', name: 'Growth', price: 2499, features: ['Full Brand System', 'Custom Web App', 'Motion Graphics', 'SEO Setup'] },
  { id: 'elite', name: 'Elite', price: 5999, features: ['Enterprise System', 'Full Product Design', 'Marketing Strategy', 'Dedicated Team'] },
];

export default function WelcomePage() {
  const navigate = useNavigate();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('lako_contact_data');
    if (stored) {
      setData(JSON.parse(stored));
    }
    
    // Simulate AI analysis
    setTimeout(() => setLoading(false), 3000);
  }, []);

  const handleSelectPlan = (planId: string) => {
    setSelectedPlan(planId);
    localStorage.setItem('lako_selected_plan', planId);
    setTimeout(() => navigate('/thank-you'), 1000);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[var(--bg-primary)]">
        <div className="w-64 h-2 bg-[var(--bg-secondary)] rounded-full overflow-hidden mb-4">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 3, ease: "linear" }}
            className="h-full bg-[var(--accent-red)]"
          />
        </div>
        <p className="text-[var(--text-muted)] animate-pulse">Analyzing your project requirements...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12 container mx-auto px-6">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold font-display mb-4">Welcome, {data?.name?.split(' ')[0]} 👋</h1>
        <p className="text-[var(--text-muted)] text-lg">Based on your goals, here's what we recommend:</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {PLANS.map((plan) => {
          const isRecommended = 
            (data?.budget <= 2000 && plan.id === 'starter') ||
            (data?.budget > 2000 && data?.budget <= 5000 && plan.id === 'growth') ||
            (data?.budget > 5000 && plan.id === 'elite');

          return (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`relative p-8 rounded-2xl border transition-all ${
                selectedPlan === plan.id 
                  ? 'border-[var(--accent-red)] bg-[var(--accent-red)]/5 ring-2 ring-[var(--accent-red)]'
                  : isRecommended 
                    ? 'border-[var(--accent-red)] bg-[var(--bg-secondary)] shadow-[var(--glow-subtle)]'
                    : 'border-[var(--border)] bg-[var(--bg-secondary)] opacity-60 hover:opacity-100'
              }`}
            >
              {isRecommended && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[var(--accent-red)] text-white text-xs font-bold px-3 py-1 rounded-full">
                  RECOMMENDED
                </div>
              )}
              
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <div className="text-3xl font-bold mb-6">${plan.price.toLocaleString()}</div>
              
              <ul className="space-y-3 mb-8">
                {plan.features.map((feat, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
                    <Check className="w-4 h-4 text-[var(--accent-red)]" /> {feat}
                  </li>
                ))}
              </ul>

              <Button 
                onClick={() => handleSelectPlan(plan.id)}
                className={`w-full ${selectedPlan === plan.id ? 'bg-[var(--accent-red)]' : 'bg-[var(--bg-primary)] border border-[var(--border)] hover:bg-[var(--accent-red)] hover:border-[var(--accent-red)]'}`}
              >
                {selectedPlan === plan.id ? 'Confirming...' : 'Select This Plan'}
              </Button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
