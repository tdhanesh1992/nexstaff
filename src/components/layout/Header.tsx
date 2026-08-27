'use client';

import { UserRole } from '@/types';
import { useUserRole } from '@/lib/role-context';
import { getRoleBadgeColor } from '@/lib/permissions';
import { Shield, ChevronDown, Bell, LogOut, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface HeaderProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
}

export default function Header({ currentRole, onRoleChange }: HeaderProps) {
  const { currentUser, logout } = useUserRole();
  const router = useRouter();
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const roles: { role: UserRole; label: string; desc: string }[] = [
    { role: 'ADMIN', label: 'System Admin', desc: 'Full system privileges & employee management' },
    { role: 'HR', label: 'HR Manager', desc: 'Talent management, employee add/edit & attendance' },
    { role: 'MD', label: 'Managing Director', desc: 'Executive dashboard analytics & read-only roster' },
    { role: 'EMPLOYEE', label: 'Staff Employee', desc: 'Self-service attendance clocking & personal view' },
  ];

  const user = currentUser || {
    name: 'System Administrator',
    email: 'admin@company.com',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150',
  };

  return (
    <header className="h-16 bg-slate-900/60 backdrop-blur-md border-b border-slate-800 px-6 flex items-center justify-between sticky top-0 z-20">
      {/* Search / Title area */}
      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400 bg-slate-800/50 px-3 py-1.5 rounded-lg border border-slate-800">
          <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
          <span>System Status: <strong className="text-slate-200">Online (Session Active)</strong></span>
        </div>
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-3">
        {/* Role Switcher Pill */}
        <div className="relative">
          <button
            onClick={() => setShowRoleDropdown(!showRoleDropdown)}
            className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/60 transition-all text-left"
          >
            <div className="flex items-center gap-1.5">
              <Shield className="h-4 w-4 text-brand-400" />
              <span className="text-xs text-slate-400">Role:</span>
              <span className={`text-xs font-semibold px-2 py-0.5 rounded border ${getRoleBadgeColor(currentRole)}`}>
                {currentRole}
              </span>
            </div>
            <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
          </button>

          {/* Role selector dropdown */}
          {showRoleDropdown && (
            <div className="absolute right-0 mt-2 w-72 bg-slate-900 border border-slate-800 rounded-2xl shadow-glass p-2 z-50 animate-in fade-in zoom-in-95">
              <div className="px-3 py-2 border-b border-slate-800 mb-1">
                <p className="text-xs font-bold text-slate-200 flex items-center gap-1">
                  <Sparkles className="h-3.5 w-3.5 text-brand-400" /> Switch Operational Perspective
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5">Test system behavior per role permissions</p>
              </div>
              <div className="space-y-1">
                {roles.map((r) => (
                  <button
                    key={r.role}
                    onClick={() => {
                      onRoleChange(r.role);
                      setShowRoleDropdown(false);
                    }}
                    className={`w-full text-left p-2.5 rounded-xl text-xs transition-all flex items-start gap-2.5 ${
                      currentRole === r.role
                        ? 'bg-brand-600/10 border border-brand-500/30 text-white font-medium'
                        : 'hover:bg-slate-800 text-slate-300'
                    }`}
                  >
                    <span className={`px-2 py-0.5 text-[10px] font-bold rounded border ${getRoleBadgeColor(r.role)}`}>
                      {r.role}
                    </span>
                    <div>
                      <p className="font-semibold text-slate-200">{r.label}</p>
                      <p className="text-[11px] text-slate-400 mt-0.5 leading-tight">{r.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User profile avatar & details */}
        <div className="flex items-center gap-3 pl-2 border-l border-slate-800">
          <img
            src={user.avatar || 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150'}
            alt={user.name}
            className="h-9 w-9 rounded-xl object-cover ring-2 ring-brand-500/30"
          />
          <div className="hidden md:block text-left">
            <p className="text-xs font-semibold text-white leading-snug">{user.name}</p>
            <p className="text-[11px] text-slate-400">{user.email}</p>
          </div>
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="h-9 px-3 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-400 text-xs font-semibold flex items-center gap-1.5 transition-all ml-1"
          title="Sign Out of EMS"
        >
          <LogOut className="h-4 w-4" />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  );
}
