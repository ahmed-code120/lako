import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CheckCircle2, CreditCard, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CheckoutPage() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--bg-primary)] p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full glass-card p-8 rounded-2xl text-center"
        >
          <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Payment Successful</h1>
          <p className="text-[var(--text-muted)] mb-8">Thank you for your purchase. Your license key has been generated.</p>
          
          <div className="bg-[var(--bg-secondary)] p-4 rounded-lg border border-[var(--border)] mb-8">
            <div className="text-xs text-[var(--text-muted)] mb-1 uppercase tracking-wider">License Key</div>
            <div className="font-mono text-lg tracking-widest text-[var(--accent-red)]">LAKO-8X29-M4K1-992B</div>
          </div>
          
          <div className="flex flex-col gap-3">
            <Button className="w-full bg-[var(--accent-red)] hover:bg-[var(--accent-red)]/90 shadow-[var(--glow-red)]">
              Download Assets
            </Button>
            <Link to="/dashboard/client">
              <Button variant="ghost" className="w-full">Go to Dashboard</Button>
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Order Summary */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
          <div className="glass-card p-6 rounded-xl space-y-4">
            <div className="flex gap-4">
              <img src="https://picsum.photos/seed/ui/100/100" className="w-20 h-20 rounded-lg object-cover" alt="Product" referrerPolicy="no-referrer" />
              <div>
                <h3 className="font-bold">UI Kit Pro</h3>
                <p className="text-sm text-[var(--text-muted)]">Commercial License</p>
                <div className="mt-1 font-mono">$299.00</div>
              </div>
            </div>
            <div className="h-px bg-[var(--border)]" />
            <div className="flex justify-between text-sm">
              <span className="text-[var(--text-muted)]">Subtotal</span>
              <span>$299.00</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-[var(--text-muted)]">Tax (0%)</span>
              <span>$0.00</span>
            </div>
            <div className="h-px bg-[var(--border)]" />
            <div className="flex justify-between text-xl font-bold">
              <span>Total</span>
              <span>$299.00</span>
            </div>
          </div>
        </div>

        {/* Payment Form */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Payment Details</h2>
          <form onSubmit={handlePay} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Cardholder Name</label>
              <Input placeholder="John Doe" required />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Card Number</label>
              <div className="relative">
                <Input placeholder="0000 0000 0000 0000" required />
                <CreditCard className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Expiry Date</label>
                <Input placeholder="MM/YY" required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">CVV</label>
                <Input placeholder="123" required />
              </div>
            </div>

            <Button 
              type="submit" 
              className="w-full h-14 text-lg bg-[var(--accent-red)] hover:bg-[var(--accent-red)]/90 shadow-[var(--glow-red)]"
              disabled={isProcessing}
            >
              {isProcessing ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Processing...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Lock className="w-4 h-4" /> Pay $299.00
                </span>
              )}
            </Button>
            
            <p className="text-center text-xs text-[var(--text-muted)] flex items-center justify-center gap-1">
              <Lock className="w-3 h-3" /> Payments are secure and encrypted.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
