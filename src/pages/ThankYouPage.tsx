import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { CheckCircle2 } from 'lucide-react';

export default function ThankYouPage() {
  const [data, setData] = useState<any>(null);
  const [plan, setPlan] = useState<string | null>(null);

  useEffect(() => {
    const contactData = localStorage.getItem('lako_contact_data');
    const planData = localStorage.getItem('lako_selected_plan');
    if (contactData) setData(JSON.parse(contactData));
    if (planData) setPlan(planData);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--bg-primary)] p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full glass-card p-8 rounded-2xl text-center"
      >
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
          className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500"
        >
          <CheckCircle2 className="w-10 h-10" />
        </motion.div>
        
        <h1 className="text-3xl font-bold mb-2">Thank you, {data?.name?.split(' ')[0]}</h1>
        <p className="text-[var(--text-muted)] mb-8">Your plan is confirmed. We'll be in touch shortly.</p>
        
        <div className="bg-[var(--bg-secondary)] p-6 rounded-xl border border-[var(--border)] mb-8 text-left space-y-2">
          <div className="flex justify-between">
            <span className="text-[var(--text-muted)]">Project</span>
            <span className="font-medium">{data?.brand}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[var(--text-muted)]">Plan</span>
            <span className="font-medium capitalize text-[var(--accent-red)]">{plan}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[var(--text-muted)]">Email</span>
            <span className="font-medium">{data?.email}</span>
          </div>
        </div>
        
        <div className="flex flex-col gap-3">
          <Link to="/dashboard/client">
            <Button className="w-full bg-[var(--accent-red)] hover:bg-[var(--accent-red)]/90 shadow-[var(--glow-red)]">
              Access Your Dashboard
            </Button>
          </Link>
          <Link to="/store">
            <Button variant="ghost" className="w-full">Browse Templates</Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
