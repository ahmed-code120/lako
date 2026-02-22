import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/auth';
import { cn } from '@/lib/utils';
import { 
  LayoutDashboard, 
  Users, 
  Folder, 
  MessageSquare, 
  ShoppingBag, 
  BarChart2, 
  Mail, 
  Settings, 
  LogOut,
  Briefcase,
  FileText,
  CreditCard,
  Cpu,
  Shield
} from 'lucide-react';

export function Sidebar() {
  const { user, logout } = useAuthStore();
  const location = useLocation();
  const navigate = useNavigate();
  const isAdmin = user?.role === 'admin';

  const adminLinks = [
    { icon: LayoutDashboard, label: 'OVERVIEW', path: '/dashboard/admin' },
    { icon: Users, label: 'CLIENTS_DB', path: '/dashboard/admin/clients' },
    { icon: Folder, label: 'PROJECTS', path: '/dashboard/admin/projects' },
    { icon: MessageSquare, label: 'COMMS_UPLINK', path: '/dashboard/admin/messages' },
    { icon: ShoppingBag, label: 'ASSET_STORE', path: '/dashboard/admin/store' },
    { icon: BarChart2, label: 'ANALYTICS', path: '/dashboard/admin/analytics' },
    { icon: Mail, label: 'MAIL_SERVER', path: '/dashboard/admin/emails' },
    { icon: Settings, label: 'SYSTEM_CONFIG', path: '/dashboard/admin/settings' },
  ];

  const clientLinks = [
    { icon: Briefcase, label: 'PROJECT_OS', path: '/dashboard/client' },
    { icon: MessageSquare, label: 'COMMS', path: '/dashboard/client/messages' },
    { icon: FileText, label: 'FILES', path: '/dashboard/client/files' },
    { icon: CreditCard, label: 'BILLING', path: '/dashboard/client/purchases' },
    { icon: Settings, label: 'CONFIG', path: '/dashboard/client/settings' },
  ];

  const links = isAdmin ? adminLinks : clientLinks;

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    logout();
    navigate('/auth/login');
  };

  return (
    <aside className="w-64 fixed left-0 top-16 bottom-0 bg-black border-r border-white/10 flex flex-col z-40">
      {/* Tech decoration */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-red-900/50 to-transparent" />
      
      <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
        <div className="text-[10px] font-mono text-gray-600 mb-4 px-2 tracking-widest">
          // NAVIGATION_MODULE
        </div>
        
        {links.map((link) => {
          const isActive = location.pathname === link.path || (link.path !== '/dashboard/client' && location.pathname.startsWith(link.path));
          
          return (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "flex items-center gap-3 px-3 py-3 rounded-sm text-xs font-mono tracking-wider transition-all duration-200 group relative overflow-hidden",
                isActive 
                  ? "text-red-500 bg-red-950/10 border border-red-900/30" 
                  : "text-gray-500 hover:text-red-400 hover:bg-white/5 border border-transparent"
              )}
            >
              {isActive && (
                <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-red-600 shadow-[0_0_10px_rgba(220,38,38,0.8)]" />
              )}
              <link.icon className={cn("w-4 h-4", isActive ? "text-red-500" : "text-gray-600 group-hover:text-red-400")} />
              {link.label}
            </Link>
          );
        })}
      </div>

      <div className="p-4 border-t border-white/10 bg-black/50">
        <div className="text-[10px] font-mono text-gray-600 mb-3 tracking-widest">
          // USER_SESSION
        </div>
        <div className="flex items-center gap-3 mb-4 p-2 rounded border border-white/5 bg-white/5">
          <div className="w-8 h-8 rounded-sm bg-red-900/20 border border-red-900/50 flex items-center justify-center text-xs font-bold text-red-500">
            {user?.name?.charAt(0) || 'U'}
          </div>
          <div className="overflow-hidden">
            <p className="text-xs font-bold truncate text-gray-300 font-mono">{user?.name}</p>
            <p className="text-[10px] text-gray-600 uppercase tracking-wider">{user?.role}</p>
          </div>
          <div className="ml-auto w-2 h-2 rounded-full bg-green-500 shadow-[0_0_5px_rgba(34,197,94,0.5)] animate-pulse" />
        </div>
        <button 
          onClick={handleLogout}
          className="flex items-center justify-center gap-2 text-xs font-mono text-gray-500 hover:text-red-500 transition-colors w-full py-2 border border-white/5 hover:border-red-900/30 hover:bg-red-950/10 rounded-sm"
        >
          <LogOut className="w-3 h-3" />
          TERMINATE_SESSION
        </button>
      </div>
    </aside>
  );
}
