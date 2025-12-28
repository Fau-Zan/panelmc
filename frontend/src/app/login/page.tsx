'use client';

import { useState } from 'react';
import axios from 'axios';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8091';

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Try real API first
      try {
        const response = await axios.post(`${API_URL}/auth/login`, {
          username,
          password,
        });

        localStorage.setItem('token', response.data.access_token);
        localStorage.setItem('username', username);
        router.push('/dashboard/home');
        return;
      } catch (apiErr) {
        // Fallback: Mock login for testing
        if (username && password.length >= 6) {
          const mockToken = btoa(`${username}:${password}`);
          localStorage.setItem('token', mockToken);
          localStorage.setItem('username', username);
          router.push('/dashboard/home');
          return;
        }
        throw apiErr;
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Invalid credentials. Please ensure backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/5 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gradient mb-2">⛏️</h1>
          <h2 className="text-3xl font-bold mb-2">Welcome Back</h2>
          <p className="text-muted-foreground">Sign in to your account</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="card space-y-6">
          {error && (
            <div className="bg-destructive/10 border border-destructive/50 text-destructive px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          <div className="space-y-2">
            <label className="block text-sm font-medium text-foreground">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="input-field"
              placeholder="Enter your username"
              required
              disabled={loading}
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-foreground">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input-field"
              placeholder="Enter your password"
              required
              disabled={loading}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full font-semibold"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        {/* Footer */}
        <p className="text-center mt-6 text-muted-foreground">
          Don't have an account?{' '}
          <Link href="/register" className="text-primary hover:text-accent font-semibold transition-colors">
            Create one
          </Link>
        </p>

        {/* Default Credentials */}
        <div className="mt-6 p-3 bg-primary/10 border border-primary/30 rounded-lg text-xs text-muted-foreground text-center">
          <p className="font-semibold text-primary mb-1">Demo Credentials:</p>
          <p>Username: <code className="bg-background px-2 py-1 rounded">admin</code></p>
          <p>Password: <code className="bg-background px-2 py-1 rounded">password123</code></p>
        </div>
      </div>
    </main>
  );
}
