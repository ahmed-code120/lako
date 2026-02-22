import { Bell, Search, Command, Wifi } from 'lucide-react';
import { useAuthStore } from '@/store/auth';
import { Link } from 'react-router-dom';

export function Topbar() {
  const { user } = useAuthStore();
  const isAdmin = user?.role === 'admin';

  return (
    <header className="h-16 fixed top-0 left-0 right-0 bg-black/80 backdrop-blur-md border-b border-white/10 z-50 flex items-center justify-between px-6">
      <div className="flex items-center gap-2 w-64">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-3 h-3 bg-red-600 rounded-sm group-hover:animate-pulse shadow-[0_0_10px_rgba(220,38,38,0.5)]" />
          <span className="font-mono text-lg font-bold tracking-widest text-white">LAKO<span className="text-red-600">_OS</span></span>
        </Link>
      </div>

      <div className="flex-1 flex items-center justify-between pl-6">
        <div className="relative w-96 hidden md:block group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-600 group-hover:text-red-500 transition-colors" />
          <input 
            type="text" 
            placeholder="SEARCH_DATABASE..." 
            className="w-full bg-black border border-white/10 rounded-sm pl-9 pr-4 py-1.5 text-xs font-mono text-gray-300 focus:outline-none focus:border-red-900/50 focus:bg-red-950/5 transition-all placeholder:text-gray-700"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 pointer-events-none">
            <Command className="w-3 h-3 text-gray-700" />
            <span className="text-[10px] text-gray-700 font-mono">K</span>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-4 text-[10px] font-mono text-gray-600">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              <span>SYSTEM_ONLINE</span>
            </div>
            <div className="flex items-center gap-2">
              <Wifi className="w-3 h-3" />
              <span>12ms</span>
            </div>
          </div>

          <div className="h-4 w-px bg-white/10 mx-2" />

          <button className="relative text-gray-500 hover:text-red-500 transition-colors group">
            <Bell className="w-4 h-4" />
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-red-600 border border-black group-hover:scale-110 transition-transform" />
          </button>
        </div>
      </div>
    </header>
  );
}
