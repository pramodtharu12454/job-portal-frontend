'use client';

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import { FiMenu, FiSearch, FiBell } from 'react-icons/fi';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [mobileSidebar, setMobileSidebar] = useState(false);
  const isPublic = pathname === '/jobs' || pathname.startsWith('/jobs/');

  useEffect(() => {
    if (!loading && !user && !isPublic) {
      router.push('/login');
    }
  }, [user, loading, router, isPublic]);

  useEffect(() => { setMobileSidebar(false); }, [pathname]);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointer = window.matchMedia('(pointer: fine)');
    if (motion.matches || !pointer.matches) return;
    const handlePointer = (event: PointerEvent) => {
      document.documentElement.style.setProperty('--pointer-x', `${event.clientX}px`);
      document.documentElement.style.setProperty('--pointer-y', `${event.clientY}px`);
    };
    window.addEventListener('pointermove', handlePointer, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointer);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  if (!user && !isPublic) return null;

  return (
    <div className="dashboard-shell relative min-h-screen overflow-hidden bg-[#f5f8f6] text-slate-900 dark:bg-[#0b1411] dark:text-slate-100">
      <div className="dashboard-aura" aria-hidden="true" />
      {user && (
        <>
          <Sidebar mobileOpen={mobileSidebar} onClose={() => setMobileSidebar(false)} />
          <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-white/85 backdrop-blur-xl dark:bg-slate-950/85 border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between px-4 z-30">
            <div className="flex items-center"><button aria-label="Open navigation" onClick={() => setMobileSidebar(true)} className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800">
              <FiMenu className="text-xl text-slate-700 dark:text-slate-300" />
            </button><span className="ml-3 text-base font-bold tracking-tight text-slate-900 dark:text-white">Pramod<span className="text-emerald-600">Portal</span></span></div>
            <div className="flex items-center gap-2"><button aria-label="Search" onClick={() => router.push('/jobs')} className="rounded-xl p-2.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"><FiSearch /></button><button aria-label="Notifications" className="relative rounded-xl p-2.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"><FiBell /><span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-rose-500" /></button></div>
          </div>
        </>
      )}
      <main className={`relative z-10 ${user ? 'dashboard-main min-h-screen pt-20 px-4 pb-8 lg:ml-[272px] lg:pt-8 lg:px-9 lg:pb-10' : ''}`}>
        <div className={user ? 'mx-auto w-full max-w-[1600px] animate-page-in' : ''}>{children}</div>
      </main>
    </div>
  );
}
