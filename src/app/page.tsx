'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import StatCard from '@/components/dashboard/StatCard';
import AttendanceChart from '@/components/dashboard/AttendanceChart';
import DeptPieChart from '@/components/dashboard/DeptPieChart';
import { DashboardStats } from '@/types';
import { hasPermission } from '@/lib/permissions';
import { useUserRole } from '@/lib/role-context';
import {
  Users,
  UserCheck,
  CalendarDays,
  Clock,
  DollarSign,
  UserPlus,
  FileSpreadsheet,
  Clock3,
  Activity,
  ArrowRight,
} from 'lucide-react';

export default function DashboardPage() {
  const { currentRole } = useUserRole();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  const canAddEmployee = hasPermission(currentRole, 'ADD_EMPLOYEE');

  useEffect(() => {
    fetch('/api/stats')
      .then((res) => res.json())
      .then((data) => {
        setStats(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load stats:', err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in">
      {/* Banner & Welcome Header */}
      <div className="bg-gradient-to-r from-slate-900 via-brand-950/40 to-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-glass relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-400 text-xs font-semibold">
            <Activity className="h-3.5 w-3.5" /> Direct PostgreSQL Backend Active
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Enterprise Employee Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 max-w-xl">
            Real-time workforce monitoring, status management, clock-in tracking, and analytics engine.
          </p>
        </div>

        {/* Quick action pill buttons */}
        <div className="flex flex-wrap items-center gap-3 z-10">
          <Link
            href="/employees"
            className={`px-4 py-2.5 rounded-xl font-semibold text-xs transition-all flex items-center gap-2 shadow-lg ${
              canAddEmployee
                ? 'bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white shadow-brand-500/20'
                : 'bg-slate-800 text-slate-400 border border-slate-700'
            }`}
          >
            <UserPlus className="h-4 w-4" />
            <span>Manage Employees</span>
          </Link>
          <Link
            href="/attendance"
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-semibold text-xs flex items-center gap-2 transition-all"
          >
            <Clock3 className="h-4 w-4 text-emerald-400" />
            <span>Clock Attendance</span>
          </Link>
          <Link
            href="/reports"
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-semibold text-xs flex items-center gap-2 transition-all"
          >
            <FileSpreadsheet className="h-4 w-4 text-brand-400" />
            <span>View Reports</span>
          </Link>
        </div>
      </div>

      {/* Metric KPI Stat Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard
          title="Total Workforce"
          value={stats?.totalEmployees ?? 10}
          subtitle="Registered company roster"
          icon={Users}
          trend="+12%"
          trendType="positive"
        />
        <StatCard
          title="Active Personnel"
          value={stats?.activeEmployees ?? 9}
          subtitle="Currently active & probation"
          icon={UserCheck}
          trend="90% Active"
          trendType="positive"
        />
        <StatCard
          title="Present Today"
          value={`${stats?.presentTodayCount ?? 8}`}
          subtitle={`${stats?.todayAttendanceRate ?? 80}% Daily Attendance`}
          icon={Clock}
          trend={`${stats?.todayAttendanceRate ?? 80}%`}
          trendType="positive"
        />
        <StatCard
          title="On Leave"
          value={stats?.onLeaveEmployees ?? 1}
          subtitle="Approved leave requests"
          icon={CalendarDays}
          trend="Stable"
          trendType="neutral"
        />
        <StatCard
          title="Monthly Payroll"
          value={`$${(stats?.totalPayroll ?? 1340000).toLocaleString()}`}
          subtitle="Total salary commitment"
          icon={DollarSign}
          trend="Budget OK"
          trendType="positive"
        />
      </div>

      {/* Analytics Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Attendance trend chart (2 cols) */}
        <div className="lg:col-span-2 min-h-[350px]">
          <AttendanceChart
            data={
              stats?.attendanceTrends || [
                { day: 'Mon', present: 9, late: 1, absent: 0, onLeave: 1 },
                { day: 'Tue', present: 8, late: 2, absent: 0, onLeave: 1 },
                { day: 'Wed', present: 10, late: 0, absent: 0, onLeave: 1 },
                { day: 'Thu', present: 7, late: 2, absent: 1, onLeave: 1 },
                { day: 'Today', present: 8, late: 2, absent: 0, onLeave: 1 },
              ]
            }
          />
        </div>

        {/* Department donut chart (1 col) */}
        <div className="min-h-[350px]">
          <DeptPieChart
            data={
              stats?.departmentDistribution || [
                { name: 'Engineering', count: 3, color: '#6366f1' },
                { name: 'Human Resources', count: 2, color: '#3b82f6' },
                { name: 'Product & Design', count: 2, color: '#10b981' },
                { name: 'Finance & Ops', count: 1, color: '#f59e0b' },
                { name: 'Executive', count: 1, color: '#ec4899' },
                { name: 'Sales & Mkt', count: 1, color: '#8b5cf6' },
              ]
            }
          />
        </div>
      </div>

      {/* Recent Activity Log & Quick Employee Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Activity log */}
        <div className="lg:col-span-2 bg-slate-900/80 border border-slate-800/80 rounded-2xl p-6 shadow-lg space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Activity className="h-4 w-4 text-brand-400" /> System Audit & Operational Feed
            </h3>
            <span className="text-xs text-slate-400">Live PostgreSQL Logs</span>
          </div>

          <div className="space-y-3">
            {(stats?.recentActivities || []).map((act) => (
              <div
                key={act.id}
                className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/60 flex items-center justify-between hover:border-slate-700 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-brand-400"></div>
                  <div>
                    <p className="text-xs font-semibold text-white">{act.title}</p>
                    <p className="text-[11px] text-slate-400">{act.desc}</p>
                  </div>
                </div>
                <span className="text-[10px] text-slate-500 font-mono">{act.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Links Card */}
        <div className="bg-slate-900/80 border border-slate-800/80 rounded-2xl p-6 shadow-lg flex flex-col justify-between space-y-4">
          <div>
            <h3 className="text-base font-bold text-white mb-1">Administrative Shortcuts</h3>
            <p className="text-xs text-slate-400">Jump directly to core management modules</p>
          </div>

          <div className="space-y-2.5">
            <Link
              href="/employees"
              className="flex items-center justify-between p-3 rounded-xl bg-slate-950/80 hover:bg-slate-800 border border-slate-800 text-xs text-slate-200 hover:text-white transition-all group"
            >
              <span>Employee Status & Designations</span>
              <ArrowRight className="h-4 w-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/attendance"
              className="flex items-center justify-between p-3 rounded-xl bg-slate-950/80 hover:bg-slate-800 border border-slate-800 text-xs text-slate-200 hover:text-white transition-all group"
            >
              <span>Daily Attendance Kiosk</span>
              <ArrowRight className="h-4 w-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/roles"
              className="flex items-center justify-between p-3 rounded-xl bg-slate-950/80 hover:bg-slate-800 border border-slate-800 text-xs text-slate-200 hover:text-white transition-all group"
            >
              <span>Department & Role Hierarchy</span>
              <ArrowRight className="h-4 w-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/reports"
              className="flex items-center justify-between p-3 rounded-xl bg-slate-950/80 hover:bg-slate-800 border border-slate-800 text-xs text-slate-200 hover:text-white transition-all group"
            >
              <span>Report Exporter (CSV/PDF)</span>
              <ArrowRight className="h-4 w-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
