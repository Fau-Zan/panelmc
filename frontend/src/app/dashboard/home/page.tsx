'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import axios from 'axios';

interface ServerInfo {
  id: string;
  name: string;
  status: 'online' | 'offline' | 'starting' | 'stopping';
  players: number;
  maxPlayers: number;
  uptime: number;
  cpu: number;
  memory: number;
  port: number;
}

export default function HomePage() {
  const router = useRouter();
  const [servers, setServers] = useState<ServerInfo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [username, setUsername] = useState('Player');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }
    
    const stored = localStorage.getItem('username');
    setUsername(stored || 'Player');
  }, [router]);

  useEffect(() => {
    let isMounted = true;

    const fetchServers = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get('http://localhost:8091/servers', {
          headers: { Authorization: `Bearer ${token}` },
          timeout: 5000, // 5 second timeout
        });
        if (isMounted) {
          setServers(response.data || []);
          setIsLoading(false);
        }
      } catch (error: any) {
        if (isMounted) {
          console.error('Failed to fetch servers:', error.message);
          // Set empty array on error but stop loading
          setServers([]);
          if (isLoading) setIsLoading(false);
        }
      }
    };

    // Initial fetch
    fetchServers();
    
    // Set up interval, but stagger it
    const interval = setInterval(fetchServers, 5000); // Increase to 5s to reduce spam
    
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, [isLoading]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'from-green-600 to-green-400';
      case 'offline': return 'from-red-600 to-red-400';
      case 'starting': return 'from-yellow-600 to-yellow-400';
      default: return 'from-gray-600 to-gray-400';
    }
  };

  const getStatusDot = (status: string) => {
    switch (status) {
      case 'online': return '��';
      case 'offline': return '🔴';
      case 'starting': return '🟡';
      default: return '⚪';
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4 animate-bounce">⛏️</div>
          <p className="text-muted-foreground">Loading your servers...</p>
        </div>
      </div>
    );
  }

  const onlineServers = servers.filter((s: ServerInfo) => s.status === 'online').length;
  const totalPlayers = servers.reduce((sum: number, s: ServerInfo) => sum + s.players, 0);
  const avgCpu = servers.length > 0 ? Math.round(servers.reduce((sum: number, s: ServerInfo) => sum + s.cpu, 0) / servers.length) : 0;

  return (
    <main className="min-h-screen bg-background">
      <nav className="border-b border-border bg-card/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Welcome back, {username}! 👋</h1>
              <p className="text-xs text-muted-foreground mt-0.5">{onlineServers} server(s) running</p>
            </div>
            <Link href="/dashboard/servers" className="btn-primary">
              Manage Servers
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-4">System Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Online Servers', value: onlineServers, icon: '🟢' },
              { label: 'Total Servers', value: servers.length, icon: '🖥️' },
              { label: 'Players Online', value: totalPlayers, icon: '👥' },
              { label: 'Avg CPU', value: `${avgCpu}%`, icon: '⚙️' },
            ].map((stat, idx) => (
              <div key={idx} className="card hover:border-primary/50 transition-all">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm mb-1">{stat.label}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                  </div>
                  <div className="text-3xl opacity-60">{stat.icon}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link href="/dashboard/servers" className="card text-center hover:border-primary/50 transition-all cursor-pointer">
              <div className="text-3xl mb-2">🖥️</div>
              <p className="font-semibold text-sm">All Servers</p>
              <p className="text-xs text-muted-foreground">{servers.length} total</p>
            </Link>
            <Link href="/dashboard/files" className="card text-center hover:border-primary/50 transition-all cursor-pointer">
              <div className="text-3xl mb-2">📁</div>
              <p className="font-semibold text-sm">File Manager</p>
            </Link>
            <Link href="/dashboard/settings" className="card text-center hover:border-primary/50 transition-all cursor-pointer">
              <div className="text-3xl mb-2">⚙️</div>
              <p className="font-semibold text-sm">Settings</p>
            </Link>
            <Link href="/dashboard/backups" className="card text-center hover:border-primary/50 transition-all cursor-pointer">
              <div className="text-3xl mb-2">💾</div>
              <p className="font-semibold text-sm">Backups</p>
            </Link>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-4">Your Servers</h2>
          <div className="space-y-4">
            {servers.length === 0 ? (
              <div className="card text-center py-12">
                <p className="text-muted-foreground mb-4">No servers yet</p>
                <Link href="/dashboard/servers" className="btn-primary inline-block">
                  Create First Server
                </Link>
              </div>
            ) : (
              servers.map((server: ServerInfo) => (
                <Link key={server.id} href={`/dashboard/servers`}>
                  <div className="card hover:border-primary/50 transition-all cursor-pointer group">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3 flex-1">
                        <span className="text-2xl">{getStatusDot(server.status)}</span>
                        <div>
                          <h3 className="font-bold text-lg group-hover:text-primary transition-colors">{server.name}</h3>
                          <p className="text-xs text-muted-foreground">:{server.port}</p>
                        </div>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-xs font-semibold text-white bg-gradient-to-r ${getStatusColor(server.status)}`}>
                        {server.status.toUpperCase()}
                      </div>
                    </div>

                    <div className="grid grid-cols-4 gap-3">
                      <div>
                        <p className="text-xs text-muted-foreground">Players</p>
                        <p className="font-semibold">{server.players}/{server.maxPlayers}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">CPU</p>
                        <p className="font-semibold text-purple-400">{Math.round(server.cpu)}%</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">RAM</p>
                        <p className="font-semibold text-orange-400">{server.memory}MB</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Uptime</p>
                        <p className="font-semibold text-cyan-400">{Math.floor(server.uptime)}h</p>
                      </div>
                    </div>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
