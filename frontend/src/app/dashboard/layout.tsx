'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';

interface NavItem {
  name: string;
  href: string;
  icon: string;
}

const navItems: NavItem[] = [
  { name: 'Home', href: '/dashboard/home', icon: '🏠' },
  { name: 'Servers', href: '/dashboard/servers', icon: '🖥️' },
  { name: 'Files', href: '/dashboard/files', icon: '📁' },
  { name: 'Backups', href: '/dashboard/backups', icon: '💾' },
  { name: 'Settings', href: '/dashboard/settings', icon: '⚙️' },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
    }
  }, [router]);

  const handleLogout = () => {
    if (confirm('Are you sure you want to sign out?')) {
      localStorage.removeItem('token');
      router.push('/login');
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      <aside
        className={`${
          isSidebarOpen ? 'w-64' : 'w-20'
        } border-r border-border bg-card/50 backdrop-blur-xl transition-all duration-300 flex flex-col sticky top-0 h-screen`}
      >
        {/* Logo */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="text-2xl">⛏️</div>
            {isSidebarOpen && <h1 className="font-bold text-lg">MinecraftPanel</h1>}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4">
          <div className="space-y-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${
                    isActive
                      ? 'bg-primary/20 text-primary border border-primary/50'
                      : 'hover:bg-muted border border-transparent'
                  }`}
                  title={item.name}
                >
                  <span className="text-xl">{item.icon}</span>
                  {isSidebarOpen && <span className="text-sm font-medium">{item.name}</span>}
                </Link>
              );
            })}
          </div>
        </nav>

        <div className="border-t border-border p-4 space-y-2">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="w-full flex items-center justify-center p-2 rounded-lg hover:bg-muted transition-all"
            title="Toggle sidebar"
          >
            <span className="text-xl">{isSidebarOpen ? '◀' : '▶'}</span>
          </button>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-destructive/20 text-destructive transition-all"
            title="Sign out"
          >
            <span className="text-xl">🚪</span>
            {isSidebarOpen && <span className="text-sm font-medium">Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {children}
      </div>
    </div>
  );
}
