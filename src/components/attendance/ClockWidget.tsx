'use client';

import { useState, useEffect } from 'react';
import { Clock, LogIn, LogOut, CheckCircle, Loader2 } from 'lucide-react';
import { UserRole } from '@/types';
import { getCurrentUser } from '@/lib/session';

interface ClockWidgetProps {
  currentRole: UserRole;
  onClocked: () => void;
}

export default function ClockWidget({ currentRole, onClocked }: ClockWidgetProps) {
  const [time, setTime] = useState<string>('');
  const [dateStr, setDateStr] = useState<string>('');
  const [clockedIn, setClockedIn] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [notes, setNotes] = useState<string>('');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const currentUser = getCurrentUser(currentRole);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
      setDateStr(now.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleClock = async (type: 'CLOCK_IN' | 'CLOCK_OUT') => {
    setLoading(true);
    setStatusMsg(null);
    try {
      const res = await fetch('/api/attendance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          employeeId: currentUser.employeeId || 4,
          type,
          notes,
        }),
      });

      if (!res.ok) throw new Error('Failed to record attendance');

      setClockedIn(type === 'CLOCK_IN');
      setStatusMsg(type === 'CLOCK_IN' ? 'Successfully Clocked IN!' : 'Successfully Clocked OUT!');
      setNotes('');
      onClocked();
    } catch (err: any) {
      setStatusMsg(err.message || 'Error clocking attendance');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-900/80 border border-slate-800/80 rounded-2xl p-6 shadow-lg relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-brand-600/10 blur-3xl -z-0"></div>

      {/* Clock & User info */}
      <div className="flex items-center gap-5 z-10">
        <div className="h-16 w-16 rounded-2xl bg-gradient-to-tr from-brand-600 to-indigo-600 p-0.5 shadow-glow">
          <div className="h-full w-full bg-slate-950 rounded-[14px] flex flex-col items-center justify-center text-brand-400">
            <Clock className="h-7 w-7" />
          </div>
        </div>
        <div>
          <div className="text-2xl font-black text-white font-mono tracking-tight">{time || '00:00:00 AM'}</div>
          <p className="text-xs text-slate-400 font-medium">{dateStr}</p>
          <div className="flex items-center gap-2 mt-1">
            <img src={currentUser.avatar} alt={currentUser.name} className="h-4 w-4 rounded-full object-cover" />
            <span className="text-[11px] text-slate-300">Logging as <strong>{currentUser.name}</strong></span>
          </div>
        </div>
      </div>

      {/* Clock Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto z-10">
        <input
          type="text"
          placeholder="Add optional check-in/out note..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="px-3.5 py-2.5 bg-slate-950/80 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500 w-full sm:w-64"
        />

        <div className="flex items-center gap-2 w-full sm:w-auto">
          {!clockedIn ? (
            <button
              onClick={() => handleClock('CLOCK_IN')}
              disabled={loading}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-xs font-bold text-white shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 transition-all"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <LogIn className="h-4 w-4" />}
              <span>Clock In</span>
            </button>
          ) : (
            <button
              onClick={() => handleClock('CLOCK_OUT')}
              disabled={loading}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-xs font-bold text-white shadow-lg shadow-rose-500/20 flex items-center justify-center gap-2 transition-all"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <LogOut className="h-4 w-4" />}
              <span>Clock Out</span>
            </button>
          )}
        </div>
      </div>

      {statusMsg && (
        <div className="absolute bottom-2 left-6 text-[11px] text-emerald-400 font-semibold flex items-center gap-1">
          <CheckCircle className="h-3 w-3" /> {statusMsg}
        </div>
      )}
    </div>
  );
}
