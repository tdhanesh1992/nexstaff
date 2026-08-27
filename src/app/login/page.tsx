'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ShieldCheck, Lock, User, Sparkles, ArrowRight, Loader2 } from 'lucide-react';
import { useUserRole } from '@/lib/role-context';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useUserRole();

  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e?: React.FormEvent, customUser?: string, customPass?: string) => {
    if (e) e.preventDefault();

    const u = customUser || username;
    const p = customPass || password;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: u, password: p }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Invalid credentials');
      }

      login(data.user);
      router.push('/');
    } catch (err: any) {
      setError(err.message || 'Failed to authenticate');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = (user: string, pass: string) => {
    setUsername(user);
    setPassword(pass);
    handleLogin(undefined, user, pass);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-600/15 rounded-full blur-3xl -z-0"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl -z-0"></div>

      <div className="w-full max-w-md bg-slate-900/90 border border-slate-800 rounded-3xl p-8 shadow-glass z-10 space-y-6">
        {/* Logo & Header */}
        <div className="text-center space-y-2">
          <div className="h-14 w-14 rounded-2xl bg-gradient-to-tr from-brand-600 via-indigo-500 to-purple-500 mx-auto flex items-center justify-center text-white shadow-glow">
            <ShieldCheck className="h-8 w-8" />
          </div>
          <h1 className="text-2xl font-black text-white tracking-tight flex items-center justify-center gap-1.5 pt-2">
            NexStaff EMS <Sparkles className="h-4 w-4 text-brand-400 fill-brand-400" />
          </h1>
          <p className="text-xs text-slate-400">Enterprise PostgreSQL Employee Management System</p>
        </div>

        {/* Credentials error alert */}
        {error && (
          <div className="p-3.5 bg-rose-500/10 border border-rose-500/30 rounded-xl text-rose-400 text-xs font-medium text-center">
            {error}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Username / Email Address
            </label>
            <div className="relative">
              <User className="h-4 w-4 absolute left-3.5 top-3 text-slate-400" />
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
                placeholder="e.g. admin or sophia.chen@company.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="h-4 w-4 absolute left-3.5 top-3 text-slate-400" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 font-bold text-xs text-white shadow-lg shadow-brand-500/25 flex items-center justify-center gap-2 transition-all"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
            <span>Sign In to EMS</span>
          </button>
        </form>

        {/* Demo Quick Logins */}
        <div className="pt-4 border-t border-slate-800 space-y-2">
          <p className="text-[11px] font-semibold text-slate-400 text-center uppercase tracking-wider">
            Quick Demo Credentials
          </p>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              onClick={() => handleDemoLogin('admin', 'admin')}
              className="p-2 rounded-xl bg-slate-800/70 hover:bg-slate-800 border border-slate-700/60 text-slate-200 text-left transition-colors flex items-center justify-between"
            >
              <div>
                <p className="font-bold text-brand-300">Admin</p>
                <p className="text-[10px] text-slate-400">admin / admin</p>
              </div>
            </button>
            <button
              onClick={() => handleDemoLogin('sophia.chen@company.com', 'password')}
              className="p-2 rounded-xl bg-slate-800/70 hover:bg-slate-800 border border-slate-700/60 text-slate-200 text-left transition-colors flex items-center justify-between"
            >
              <div>
                <p className="font-bold text-blue-300">HR Lead</p>
                <p className="text-[10px] text-slate-400">sophia... / password</p>
              </div>
            </button>
            <button
              onClick={() => handleDemoLogin('victoria.sterling@company.com', 'password')}
              className="p-2 rounded-xl bg-slate-800/70 hover:bg-slate-800 border border-slate-700/60 text-slate-200 text-left transition-colors flex items-center justify-between"
            >
              <div>
                <p className="font-bold text-amber-300">MD</p>
                <p className="text-[10px] text-slate-400">victoria... / password</p>
              </div>
            </button>
            <button
              onClick={() => handleDemoLogin('alex.wright@company.com', 'password')}
              className="p-2 rounded-xl bg-slate-800/70 hover:bg-slate-800 border border-slate-700/60 text-slate-200 text-left transition-colors flex items-center justify-between"
            >
              <div>
                <p className="font-bold text-emerald-300">Employee</p>
                <p className="text-[10px] text-slate-400">alex... / password</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
