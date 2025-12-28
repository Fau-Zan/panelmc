'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';

interface Server {
  id: string;
  name: string;
  port: number;
  status: 'online' | 'offline' | 'starting' | 'stopping';
  players: number;
  maxPlayers: number;
  uptime: number;
  cpu: number;
  memory: number;
}

interface ConsoleLog {
  id: string;
  message: string;
  timestamp: string;
  type: 'info' | 'warn' | 'error' | 'success';
}

export default function ServersPage() {
  const router = useRouter();
  const [servers, setServers] = useState<Server[]>([]);
  const [selectedServerId, setSelectedServerId] = useState<string | null>(null);
  const [consoleLogs, setConsoleLogs] = useState<ConsoleLog[]>([]);
  const [consolInput, setConsoleInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [showNewServerModal, setShowNewServerModal] = useState(false);
  const [newServerName, setNewServerName] = useState('');
  const [autoRefresh, setAutoRefresh] = useState(true);

  const API_URL = 'http://localhost:8091';

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
    }
  }, [router]);

  // Fetch servers
  useEffect(() => {
    let isMounted = true;

    const fetchServers = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`${API_URL}/servers`, {
          headers: { Authorization: `Bearer ${token}` },
          timeout: 5000,
        });
        if (isMounted) setServers(response.data || []);
      } catch (error) {
        if (isMounted) console.error('Failed to fetch servers:', error);
      }
    };

    fetchServers();
    let interval: NodeJS.Timeout;
    if (autoRefresh) {
      interval = setInterval(fetchServers, 3000);
    }
    
    return () => {
      isMounted = false;
      if (interval) clearInterval(interval);
    };
  }, [autoRefresh]);

  // Fetch console logs for selected server
  useEffect(() => {
    if (!selectedServerId) return;

    const fetchLogs = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`${API_URL}/servers/${selectedServerId}/console`, {
          headers: { Authorization: `Bearer ${token}` },
          timeout: 5000,
        });
        setConsoleLogs(response.data || []);
      } catch (error) {
        console.error('Failed to fetch console logs:', error);
      }
    };

    fetchLogs();
    const interval = setInterval(fetchLogs, 2000);
    return () => clearInterval(interval);
  }, [selectedServerId]);

  const handleServerAction = async (serverId: string, action: 'start' | 'stop' | 'restart') => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      await axios.post(`${API_URL}/servers/${serverId}/${action}`, {}, {
        headers: { Authorization: `Bearer ${token}` },
        timeout: 5000,
      });
      // Refresh servers
      const response = await axios.get(`${API_URL}/servers`, {
        headers: { Authorization: `Bearer ${token}` },
        timeout: 5000,
      });
      setServers(response.data || []);
    } catch (error) {
      console.error(`Failed to ${action} server:`, error);
    } finally {
      setLoading(false);
    }
  };

  const handleConsoleInput = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consolInput.trim() || !selectedServerId) return;

    try {
      const token = localStorage.getItem('token');
      await axios.post(`${API_URL}/servers/${selectedServerId}/console`, { command: consolInput }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setConsoleInput('');
      
      // Fetch updated logs
      const response = await axios.get(`${API_URL}/servers/${selectedServerId}/console`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setConsoleLogs(response.data);
    } catch (error) {
      console.error('Failed to execute command:', error);
    }
  };

  const handleAddServer = async () => {
    if (!newServerName.trim()) return;

    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      await axios.post(`${API_URL}/servers`, { name: newServerName, maxPlayers: 20 }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      
      // Refresh servers
      const response = await axios.get(`${API_URL}/servers`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setServers(response.data);
      setNewServerName('');
      setShowNewServerModal(false);
    } catch (error) {
      console.error('Failed to create server:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteServer = async (serverId: string) => {
    if (!confirm('Are you sure you want to delete this server?')) return;

    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`${API_URL}/servers/${serverId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      
      // Refresh servers
      const response = await axios.get(`${API_URL}/servers`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setServers(response.data);
      if (selectedServerId === serverId) {
        setSelectedServerId(null);
      }
    } catch (error) {
      console.error('Failed to delete server:', error);
    } finally {
      setLoading(false);
    }
  };

  const selectedServer = servers.find(s => s.id === selectedServerId);
  const totalPlayers = servers.reduce((sum, s) => sum + s.players, 0);
  const onlineServers = servers.filter(s => s.status === 'online').length;
  const avgCpu = servers.length > 0 ? Math.round(servers.reduce((sum, s) => sum + s.cpu, 0) / servers.length) : 0;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'text-green-400 bg-green-500/10 border-green-500/30';
      case 'offline': return 'text-red-400 bg-red-500/10 border-red-500/30';
      case 'starting': return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30';
      case 'stopping': return 'text-orange-400 bg-orange-500/10 border-orange-500/30';
      default: return 'text-gray-400';
    }
  };

  const getStatusDot = (status: string) => {
    switch (status) {
      case 'online': return '🟢';
      case 'offline': return '🔴';
      case 'starting': return '🟡';
      case 'stopping': return '🟠';
      default: return '⚪';
    }
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Top Navigation */}
      <nav className="border-b border-border bg-card/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold">🖥️ Servers</h1>
              <p className="text-xs text-muted-foreground">{servers.length} Total • {onlineServers} Online</p>
            </div>
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoRefresh}
                  onChange={(e) => setAutoRefresh(e.target.checked)}
                  className="w-4 h-4"
                />
                <span>Auto Refresh</span>
              </label>
              <button
                onClick={() => setShowNewServerModal(true)}
                className="btn-primary text-sm"
              >
                + New Server
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Online', value: onlineServers, icon: '🟢' },
            { label: 'Total Servers', value: servers.length, icon: '🖥️' },
            { label: 'Online Players', value: totalPlayers, icon: '👥' },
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

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Servers List */}
          <div className="lg:col-span-3">
            <div className="card">
              <h2 className="text-xl font-bold mb-6">All Servers</h2>

              {servers.length === 0 ? (
                <div className="text-center py-12 border border-dashed border-border rounded-lg">
                  <p className="text-muted-foreground mb-4">No servers yet</p>
                  <button
                    onClick={() => setShowNewServerModal(true)}
                    className="btn-primary"
                  >
                    Create First Server
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {servers.map(server => (
                    <div
                      key={server.id}
                      onClick={() => setSelectedServerId(server.id)}
                      className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                        selectedServerId === server.id
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xl">{getStatusDot(server.status)}</span>
                            <h3 className="font-bold text-lg">{server.name}</h3>
                            <span className={`px-2 py-1 rounded text-xs font-semibold border ${getStatusColor(server.status)}`}>
                              {server.status.toUpperCase()}
                            </span>
                          </div>
                          <p className="text-xs text-muted-foreground">:{server.port}</p>
                        </div>
                        <div className="text-right text-sm">
                          <div className="font-bold">{Math.floor(server.uptime)}h</div>
                          <div className="text-xs text-muted-foreground">uptime</div>
                        </div>
                      </div>

                      {/* Stats Bars */}
                      <div className="grid grid-cols-3 gap-3 mb-3">
                        <div>
                          <div className="flex justify-between mb-1">
                            <span className="text-xs text-muted-foreground">Players</span>
                            <span className="text-xs font-semibold">{server.players}/{server.maxPlayers}</span>
                          </div>
                          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-cyan-500 to-cyan-400 transition-all"
                              style={{ width: `${(server.players / server.maxPlayers) * 100}%` }}
                            />
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between mb-1">
                            <span className="text-xs text-muted-foreground">CPU</span>
                            <span className="text-xs font-semibold">{Math.round(server.cpu)}%</span>
                          </div>
                          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-purple-500 to-purple-400 transition-all"
                              style={{ width: `${server.cpu}%` }}
                            />
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between mb-1">
                            <span className="text-xs text-muted-foreground">RAM</span>
                            <span className="text-xs font-semibold">{Math.round(server.memory)}MB</span>
                          </div>
                          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-orange-500 to-orange-400 transition-all"
                              style={{ width: `${(server.memory / 4096) * 100}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Control Buttons */}
                      {selectedServerId === server.id && (
                        <div className="flex flex-wrap gap-2 pt-3 border-t border-border">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleServerAction(server.id, 'start');
                            }}
                            disabled={server.status === 'online' || loading}
                            className="btn-primary text-xs flex-1 min-w-[80px]"
                          >
                            ▶ Start
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleServerAction(server.id, 'restart');
                            }}
                            disabled={loading}
                            className="btn-secondary text-xs flex-1 min-w-[80px]"
                          >
                            🔄 Restart
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleServerAction(server.id, 'stop');
                            }}
                            disabled={server.status === 'offline' || loading}
                            className="btn-secondary text-xs flex-1 min-w-[80px]"
                          >
                            ⏹ Stop
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteServer(server.id);
                            }}
                            disabled={loading}
                            className="px-3 py-2 bg-destructive/10 text-destructive hover:bg-destructive/20 rounded-lg text-xs transition-smooth"
                          >
                            🗑 Delete
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Console */}
            {selectedServer && (
              <div className="card mt-6">
                <h3 className="text-lg font-bold mb-4">Console - {selectedServer.name}</h3>

                <div className="bg-black/30 border border-border rounded-lg p-4 h-72 overflow-y-auto font-mono text-xs mb-4 space-y-1">
                  {consoleLogs.length === 0 ? (
                    <p className="text-gray-400">Console ready...</p>
                  ) : (
                    consoleLogs.map(log => (
                      <div
                        key={log.id}
                        className={`flex gap-2 ${
                          log.type === 'error'
                            ? 'text-red-400'
                            : log.type === 'warn'
                            ? 'text-yellow-400'
                            : log.type === 'success'
                            ? 'text-green-400'
                            : 'text-gray-400'
                        }`}
                      >
                        <span className="text-muted-foreground shrink-0 opacity-50">[{log.timestamp}]</span>
                        <span>{log.message}</span>
                      </div>
                    ))
                  )}
                </div>

                <form onSubmit={handleConsoleInput} className="flex gap-2">
                  <div className="relative flex-1">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                      {'>'}
                    </span>
                    <input
                      type="text"
                      value={consolInput}
                      onChange={(e) => setConsoleInput(e.target.value)}
                      placeholder="Enter command..."
                      className="input-field pl-8 text-sm"
                      disabled={!selectedServer || loading}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={!selectedServer || loading || !consolInput.trim()}
                    className="btn-primary px-6"
                  >
                    Execute
                  </button>
                </form>
                <p className="text-xs text-muted-foreground mt-2">
                  Commands: list • say • save-all • time • weather • stop
                </p>
              </div>
            )}
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="card">
              <h3 className="text-lg font-bold mb-4">Actions</h3>
              <div className="space-y-2">
                <button
                  onClick={() => setShowNewServerModal(true)}
                  className="w-full btn-primary text-sm h-10"
                >
                  ⚙️ New Server
                </button>
                <button className="w-full btn-secondary text-sm h-10">
                  👥 Players
                </button>
                <button className="w-full btn-ghost border border-border text-sm h-10">
                  💾 Backups
                </button>
                <button className="w-full btn-ghost border border-border text-sm h-10">
                  ⚙️ Settings
                </button>
              </div>
            </div>

            {/* Selected Server Info */}
            {selectedServer && (
              <div className="card border-primary/50">
                <h3 className="text-lg font-bold mb-4">{selectedServer.name}</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between pb-2 border-b border-border">
                    <span className="text-muted-foreground">Status</span>
                    <span className="font-semibold">{getStatusDot(selectedServer.status)} {selectedServer.status.toUpperCase()}</span>
                  </div>
                  <div className="flex justify-between pb-2 border-b border-border">
                    <span className="text-muted-foreground">Port</span>
                    <span className="font-semibold">:{selectedServer.port}</span>
                  </div>
                  <div className="flex justify-between pb-2 border-b border-border">
                    <span className="text-muted-foreground">Players</span>
                    <span className="font-semibold">{selectedServer.players}/{selectedServer.maxPlayers}</span>
                  </div>
                  <div className="flex justify-between pb-2 border-b border-border">
                    <span className="text-muted-foreground">CPU</span>
                    <span className="font-semibold text-purple-400">{Math.round(selectedServer.cpu)}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Memory</span>
                    <span className="font-semibold text-orange-400">{selectedServer.memory}MB</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* New Server Modal */}
      {showNewServerModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="card max-w-md w-full border-primary/50">
            <h3 className="text-2xl font-bold mb-6">Create Server</h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Server Name</label>
                <input
                  type="text"
                  value={newServerName}
                  onChange={(e) => setNewServerName(e.target.value)}
                  placeholder="e.g., Survival..."
                  className="input-field text-sm"
                  autoFocus
                  onKeyPress={(e) => e.key === 'Enter' && handleAddServer()}
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  onClick={handleAddServer}
                  disabled={!newServerName.trim() || loading}
                  className="btn-primary flex-1"
                >
                  {loading ? '⏳ Creating...' : 'Create'}
                </button>
                <button
                  onClick={() => setShowNewServerModal(false)}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
