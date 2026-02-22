import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Settings, Shield, Activity, Globe, Cpu, Lock, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface BootSequenceProps {
  onComplete: () => void;
}

const LOG_MESSAGES = [
  { text: "INITIALIZING LAKO_CORE...", status: "OK" },
  { text: "ESTABLISHING_SECURE_NODE", status: "OK" },
  { text: "ENCRYPTING_CHANNELS_256BIT", status: "BUSY" },
  { text: "PROVISIONING_ASSETS_CLUSTER_A", status: "WAIT" },
  { text: "ALLOCATING_RESOURCES...", status: "WAIT" },
  { text: "VIRTUAL_HANDSHAKE_INITIALIZED", status: "...." },
  { text: "VERIFYING_INTEGRITY_PROTOCOLS", status: "...." },
  { text: "FINALIZING_INTERFACE_SYNC", status: "...." },
  { text: "MOUNTING_VIRTUAL_DOM", status: "...." },
  { text: "HYDRATING_STATE_MANAGERS", status: "...." },
  { text: "CONNECTING_TO_NEURAL_NET", status: "...." },
  { text: "ESTABLISHING_UPLINK", status: "...." },
  { text: "UPLINK_ESTABLISHED", status: "DONE" },
];

export function BootSequence({ onComplete }: BootSequenceProps) {
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<typeof LOG_MESSAGES>([]);
  const [isReady, setIsReady] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Progress simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsReady(true);
          return 100;
        }
        // Random increment for "hacker" feel
        const increment = Math.random() * 3;
        return Math.min(prev + increment, 100);
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  // Log generation based on progress
  useEffect(() => {
    const totalLogs = LOG_MESSAGES.length;
    const logIndex = Math.floor((progress / 100) * totalLogs);
    
    if (logIndex < totalLogs) {
      setLogs(LOG_MESSAGES.slice(0, logIndex + 1));
    }
  }, [progress]);

  // Auto-scroll logs
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="fixed inset-0 bg-[#050505] text-red-500 font-mono overflow-hidden z-[9999] flex flex-col">
      {/* Top Bar */}
      <div className="h-14 border-b border-red-900/30 flex items-center justify-between px-6 bg-black/50 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-red-600 rounded-sm animate-pulse" />
          <span className="text-sm font-bold tracking-widest">LAKO</span>
        </div>
        <div className="text-xs text-red-500/50 flex items-center gap-4">
          <span>STEP 02 OF 04</span>
          <Settings className="w-4 h-4 animate-spin-slow" />
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 relative">
        {/* Background Grid Effect */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(20,0,0,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(20,0,0,0.1)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

        {/* Left Panel: System Log */}
        <div className="hidden lg:block lg:col-span-3 border border-red-900/30 bg-black/40 rounded-lg p-4 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-6 bg-red-900/20 flex items-center px-3 text-[10px] tracking-wider border-b border-red-900/30">
            <span className="w-2 h-2 rounded-full bg-red-500 mr-2" />
            SYSTEM_LOG.SH
            <span className="ml-auto opacity-50">v4.0.2_STABLE</span>
          </div>
          <div ref={scrollRef} className="mt-8 h-[calc(100%-2rem)] overflow-y-auto space-y-2 font-mono text-xs scrollbar-hide">
            {logs.map((log, i) => (
              <div key={i} className="flex justify-between items-center opacity-80 hover:opacity-100 transition-opacity">
                <span className="text-red-500/80">[{new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute:'2-digit', second:'2-digit' })}] {log.text}</span>
                <span className={cn(
                  "text-[10px] px-1 rounded",
                  log.status === 'OK' || log.status === 'DONE' ? "text-green-500 bg-green-900/20" :
                  log.status === 'BUSY' ? "text-yellow-500 bg-yellow-900/20" :
                  "text-red-500/50"
                )}>[{log.status}]</span>
              </div>
            ))}
            <div className="h-4 w-2 bg-red-500 animate-pulse" />
          </div>
        </div>

        {/* Center Panel: Main Loader */}
        <div className="col-span-1 lg:col-span-6 flex flex-col items-center justify-center relative">
          {/* Central Ring */}
          <div className="relative w-64 h-64 md:w-96 md:h-96 flex items-center justify-center">
            {/* Outer Glow Ring */}
            <div className="absolute inset-0 rounded-full border border-red-500/20 animate-pulse" />
            <div className="absolute inset-4 rounded-full border border-red-500/10" />
            
            {/* Progress SVG */}
            <svg className="w-full h-full -rotate-90 transform">
              <circle
                cx="50%"
                cy="50%"
                r="45%"
                className="stroke-red-900/20 fill-none"
                strokeWidth="2"
              />
              <motion.circle
                cx="50%"
                cy="50%"
                r="45%"
                className="stroke-red-600 fill-none drop-shadow-[0_0_10px_rgba(220,38,38,0.8)]"
                strokeWidth="4"
                strokeDasharray="283%"
                strokeDashoffset={`${283 - (progress * 2.83)}%`}
                strokeLinecap="round"
              />
            </svg>

            {/* Center Content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
              <Activity className="w-12 h-12 text-red-500 mb-4 animate-bounce" />
              <div className="text-5xl md:text-7xl font-bold tracking-tighter text-white drop-shadow-[0_0_15px_rgba(255,0,0,0.5)]">
                {Math.round(progress)}%
              </div>
            </div>
          </div>

          <div className="mt-12 text-center space-y-2">
            <h2 className="text-2xl md:text-3xl font-bold tracking-[0.2em] text-white uppercase">
              {isReady ? "UPLINK COMPLETE" : "Mapping Neural Pathways..."}
            </h2>
            <p className="text-red-500/60 text-sm max-w-md mx-auto">
              {isReady ? "Secure connection established. Welcome to the inner circle." : "Please remain on this screen. LAKO is synchronizing your workspace architecture with global nodes."}
            </p>
          </div>

          <AnimatePresence>
            {isReady && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8"
              >
                <Button 
                  onClick={onComplete}
                  className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg tracking-widest font-bold shadow-[0_0_30px_rgba(220,38,38,0.6)] border border-red-400/50 rounded-none clip-path-slant"
                >
                  ENTER SYSTEM
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Panel: Network Status */}
        <div className="hidden lg:block lg:col-span-3 space-y-6">
          {/* Live Traffic Box */}
          <div className="border border-red-900/30 bg-black/40 rounded-lg p-4 h-1/2">
            <div className="text-[10px] tracking-wider text-red-500/70 mb-4 border-b border-red-900/30 pb-2 flex justify-between">
              <span>LIVE TRAFFIC DATA</span>
              <Activity className="w-3 h-3" />
            </div>
            <div className="h-32 flex items-end justify-between gap-1 px-2">
              {[40, 65, 30, 80, 55, 90, 45, 60, 75, 50].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: '10%' }}
                  animate={{ height: `${h}%` }}
                  transition={{ 
                    duration: 1.5, 
                    repeat: Infinity, 
                    repeatType: "reverse",
                    delay: i * 0.1 
                  }}
                  className="w-full bg-red-600/40 hover:bg-red-500 transition-colors"
                />
              ))}
            </div>
            <div className="flex justify-between mt-4 text-xs font-bold text-white">
              <div>
                <div className="text-[10px] text-red-500/50">BITRATE</div>
                1.2 GB/s
              </div>
              <div className="text-right">
                <div className="text-[10px] text-red-500/50">LATENCY</div>
                4ms
              </div>
            </div>
          </div>

          {/* Provisioning Nodes */}
          <div className="border border-red-900/30 bg-black/40 rounded-lg p-4 h-[45%]">
             <div className="text-[10px] tracking-wider text-red-500/70 mb-4 border-b border-red-900/30 pb-2">
              PROVISIONING NODES
            </div>
            <div className="space-y-4">
              {[
                { name: "Tokyo-01", status: "CONNECTED", color: "text-green-500" },
                { name: "Frankfurt-04", status: "CONNECTED", color: "text-green-500" },
                { name: "San-Jose-12", status: isReady ? "CONNECTED" : "SYNCING...", color: isReady ? "text-green-500" : "text-yellow-500" },
              ].map((node, i) => (
                <div key={i} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <Globe className="w-3 h-3 text-red-500/50" />
                    <span className="text-red-100/80">{node.name}</span>
                  </div>
                  <span className={cn("font-bold tracking-wider", node.color)}>{node.status}</span>
                </div>
              ))}
              
              <div className="mt-6 pt-4 border-t border-red-900/30">
                <div className="flex items-center justify-between text-[10px] text-red-500/50 mb-1">
                  <span>SECURITY PROTOCOL</span>
                  <span>ENCRYPTED</span>
                </div>
                <div className="w-full h-1 bg-red-900/20 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-red-600"
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 4 }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="h-8 bg-black/80 border-t border-red-900/30 flex items-center justify-between px-6 text-[10px] text-red-500/40">
        <div className="flex gap-4">
          <span>OS_KERN: LAKO_V4.0</span>
          <span>IP: 192.168.1.104</span>
        </div>
        <div className="flex gap-4">
          <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-green-500" /> LINK_STABLE</span>
          <span>SYSTEMTIME_{Math.floor(Date.now() / 1000)}</span>
        </div>
      </div>
    </div>
  );
}
