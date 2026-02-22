import { Outlet, Navigate } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { useAuthStore } from '@/store/auth';
import { useEffect, useState } from 'react';

import { BootSequence } from './BootSequence';

export function DashboardLayout() {
  const { user, isAuthenticated, login } = useAuthStore();
  const [loading, setLoading] = useState(true);
  const [isBooted, setIsBooted] = useState(false);

  useEffect(() => {
    // Check if we've already booted in this session
    const hasBooted = sessionStorage.getItem('lako_booted');
    if (hasBooted) {
      setIsBooted(true);
    }
  }, []);

  const handleBootComplete = () => {
    setIsBooted(true);
    sessionStorage.setItem('lako_booted', 'true');
  };

  useEffect(() => {
    // Check if user is authenticated via API (cookie check)
    const checkAuth = async () => {
      try {
        const res = await fetch('/api/auth/me');
        if (res.ok) {
          const data = await res.json();
          login(data.user, 'cookie-token'); // Token is handled by cookie, just setting state
        }
      } catch (error) {
        console.error("Auth check failed", error);
      } finally {
        setLoading(false);
      }
    };

    if (!isAuthenticated) {
      checkAuth();
    } else {
      setLoading(false);
    }
  }, [isAuthenticated, login]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-[var(--bg-primary)] text-[var(--text-muted)]">Loading LAKO OS...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/auth/login" replace />;
  }

  if (!isBooted) {
    return <BootSequence onComplete={handleBootComplete} />;
  }

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-red-900 selection:text-white relative overflow-hidden">
      {/* Tech Grid Background */}
      <div className="fixed inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none z-0" />
      
      <div className="relative z-10">
        <Topbar />
        <Sidebar />
        <main className="pt-16 pl-64 min-h-screen transition-all duration-300">
          <div className="p-6 h-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
