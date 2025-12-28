'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SettingsPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [theme, setTheme] = useState('dark');
  const [language, setLanguage] = useState('en');
  const [autoBackup, setAutoBackup] = useState(true);
  const [backupInterval, setBackupInterval] = useState('24');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }

    // Load settings from localStorage
    setUsername(localStorage.getItem('username') || 'Player');
    setEmail(localStorage.getItem('email') || 'player@example.com');
  }, [router]);

  const handleSave = async () => {
    setIsSaving(true);
    
    // Simulate saving
    setTimeout(() => {
      localStorage.setItem('username', username);
      localStorage.setItem('email', email);
      alert('Settings saved successfully!');
      setIsSaving(false);
    }, 1000);
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-card/50 backdrop-blur-xl sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-2xl font-bold">⚙️ Settings</h1>
          <p className="text-xs text-muted-foreground mt-0.5">Manage your preferences</p>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Section */}
        <div className="card mb-6">
          <h2 className="text-lg font-bold mb-6">👤 Profile</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="input-field w-full text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field w-full text-sm"
              />
            </div>
          </div>
        </div>

        {/* Preferences Section */}
        <div className="card mb-6">
          <h2 className="text-lg font-bold mb-6">🎨 Preferences</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Theme</label>
              <select value={theme} onChange={(e) => setTheme(e.target.value)} className="input-field w-full text-sm">
                <option value="dark">Dark (Default)</option>
                <option value="light">Light</option>
                <option value="auto">Auto</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Language</label>
              <select value={language} onChange={(e) => setLanguage(e.target.value)} className="input-field w-full text-sm">
                <option value="en">English</option>
                <option value="id">Bahasa Indonesia</option>
                <option value="es">Español</option>
                <option value="pt">Português</option>
              </select>
            </div>
          </div>
        </div>

        {/* Backup Settings */}
        <div className="card mb-6">
          <h2 className="text-lg font-bold mb-6">💾 Backup Settings</h2>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium">Automatic Backups</label>
                <p className="text-xs text-muted-foreground">Automatically backup servers</p>
              </div>
              <input
                type="checkbox"
                checked={autoBackup}
                onChange={(e) => setAutoBackup(e.target.checked)}
                className="w-5 h-5"
              />
            </div>

            {autoBackup && (
              <div>
                <label className="block text-sm font-medium mb-2">Backup Interval (hours)</label>
                <select value={backupInterval} onChange={(e) => setBackupInterval(e.target.value)} className="input-field w-full text-sm">
                  <option value="1">Every 1 hour</option>
                  <option value="6">Every 6 hours</option>
                  <option value="12">Every 12 hours</option>
                  <option value="24">Every 24 hours</option>
                  <option value="168">Weekly</option>
                </select>
              </div>
            )}
          </div>
        </div>

        {/* Danger Zone */}
        <div className="card border-destructive/50">
          <h2 className="text-lg font-bold mb-6">⚠️ Danger Zone</h2>

          <div className="space-y-3">
            <button className="w-full btn-secondary text-sm h-10">
              🔄 Reset All Servers
            </button>
            <button className="w-full bg-destructive/10 text-destructive hover:bg-destructive/20 rounded-lg text-sm h-10 transition-all">
              🗑️ Delete Account
            </button>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex gap-3 mt-8">
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="btn-primary flex-1 h-10"
          >
            {isSaving ? '💾 Saving...' : '💾 Save Settings'}
          </button>
        </div>
      </div>
    </main>
  );
}
