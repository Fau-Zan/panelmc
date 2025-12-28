'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface BackupItem {
  id: string;
  name: string;
  serverId: string;
  serverName: string;
  size: string;
  date: string;
}

export default function BackupsPage() {
  const router = useRouter();
  const [backups, setBackups] = useState<BackupItem[]>([
    {
      id: '1',
      name: 'survival-2025-12-28-10-30',
      serverId: '1',
      serverName: 'Survival Server',
      size: '245.3 MB',
      date: '2025-12-28 10:30',
    },
    {
      id: '2',
      name: 'survival-2025-12-27-10-30',
      serverId: '1',
      serverName: 'Survival Server',
      size: '242.1 MB',
      date: '2025-12-27 10:30',
    },
    {
      id: '3',
      name: 'creative-2025-12-28-10-30',
      serverId: '2',
      serverName: 'Creative Server',
      size: '128.5 MB',
      date: '2025-12-28 10:30',
    },
  ]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
    }
  }, [router]);

  const handleDownload = (backupId: string) => {
    alert(`Downloading backup ${backupId}...`);
  };

  const handleRestore = (backupId: string) => {
    if (confirm('Are you sure you want to restore this backup? This will overwrite current data.')) {
      alert(`Restoring backup ${backupId}...`);
    }
  };

  const handleDelete = (backupId: string) => {
    if (confirm('Delete this backup?')) {
      setBackups(backups.filter(b => b.id !== backupId));
    }
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-card/50 backdrop-blur-xl sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-2xl font-bold">💾 Backups</h1>
          <p className="text-xs text-muted-foreground mt-0.5">Manage server backups</p>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {[
            { label: 'Total Backups', value: backups.length, icon: '💾' },
            { label: 'Total Size', value: '615.9 MB', icon: '📊' },
            { label: 'Last Backup', value: '28 Dec 10:30', icon: '⏰' },
          ].map((stat, idx) => (
            <div key={idx} className="card">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">{stat.label}</p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                </div>
                <div className="text-3xl opacity-60">{stat.icon}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Backups List */}
        <div className="card">
          <h2 className="text-xl font-bold mb-6">All Backups</h2>

          {backups.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">No backups yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {backups.map(backup => (
                <div key={backup.id} className="border border-border rounded-lg p-4 hover:border-primary/50 transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-bold text-lg">{backup.name}</h3>
                      <p className="text-xs text-muted-foreground">{backup.serverName}</p>
                    </div>
                    <div className="text-right text-sm">
                      <p className="font-semibold">{backup.size}</p>
                      <p className="text-xs text-muted-foreground">{backup.date}</p>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-3 border-t border-border">
                    <button
                      onClick={() => handleDownload(backup.id)}
                      className="btn-secondary text-xs flex-1"
                    >
                      ⬇️ Download
                    </button>
                    <button
                      onClick={() => handleRestore(backup.id)}
                      className="btn-primary text-xs flex-1"
                    >
                      🔄 Restore
                    </button>
                    <button
                      onClick={() => handleDelete(backup.id)}
                      className="px-4 py-2 bg-destructive/10 text-destructive hover:bg-destructive/20 rounded-lg text-xs"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
