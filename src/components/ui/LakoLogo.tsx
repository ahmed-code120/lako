import { motion } from 'motion/react';

export function LakoLogo({ className }: { className?: string }) {
  return (
    <motion.div 
      className={`flex items-center gap-2 ${className}`}
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 400, damping: 10 }}
    >
      <div className="relative w-4 h-4">
        <motion.div 
          className="absolute inset-0 bg-red-600 rounded-full"
          initial={{ opacity: 0.5, scale: 0.8 }}
          animate={{ 
            opacity: [0.5, 0.8, 0.5], 
            scale: [0.8, 1.1, 0.8],
            boxShadow: [
              "0 0 0px rgba(220, 38, 38, 0)",
              "0 0 10px rgba(220, 38, 38, 0.5)",
              "0 0 0px rgba(220, 38, 38, 0)"
            ]
          }}
          transition={{ 
            duration: 2, 
            repeat: Infinity,
            ease: "easeInOut" 
          }}
        />
        <div className="absolute inset-1 bg-red-600 rounded-full" />
      </div>
      <span className="font-bold tracking-widest text-lg text-white">LAKO</span>
    </motion.div>
  );
}
