'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Employee, AttendanceRecord } from '@/types';
import StatusBadge from '@/components/employees/StatusBadge';
import { hasPermission } from '@/lib/permissions';
import { useUserRole } from '@/lib/role-context';
import {
  ArrowLeft,
  Mail,
  Phone,
  Building,
  Briefcase,
  DollarSign,
  Calendar,
  Clock,
  ShieldCheck,
  Check,
  Loader2,
} from 'lucide-react';

export default function EmployeeProfilePage() {
  const { currentRole } = useUserRole();
  const params = useParams();
  const id = params?.id ? String(params.id) : '1';

  const [employee, setEmployee] = useState<Employee | null>(null);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const canEditStatus = hasPermission(currentRole, 'CHANGE_EMPLOYEE_STATUS');

  const fetchProfile = async () => {
    setLoading(true);
    try {
      const [empRes, attRes] = await Promise.all([
        fetch(`/api/employees/${id}`).then((r) => r.json()),
        fetch('/api/attendance').then((r) => r.json()),
      ]);

      setEmployee(empRes);
      setAttendance((attRes || []).filter((a: AttendanceRecord) => String(a.employeeId) === String(id)));
    } catch (err) {
      console.error('Failed to load profile:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, [id]);

  const handleStatusChange = async (newStatus: string) => {
    if (!canEditStatus) return;
    setUpdating(true);
    setStatusMsg(null);
    try {
      const res = await fetch(`/api/employees/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-user-role': currentRole,
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!res.ok) throw new Error('Status update failed');
      const updated = await res.json();
      setEmployee(updated);
      setStatusMsg(`Status updated to ${newStatus}`);
    } catch (e: any) {
      setStatusMsg(e.message || 'Error updating status');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="py-20 text-center text-slate-400 text-xs flex items-center justify-center gap-2">
        <Loader2 className="h-5 w-5 animate-spin text-brand-400" />
        Loading employee profile details...
      </div>
    );
  }

  if (!employee) {
    return (
      <div className="py-16 text-center text-slate-400 text-xs space-y-4">
        <p>Employee record not found.</p>
        <Link href="/employees" className="text-brand-400 underline">
          Return to Employee Directory
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* Back button */}
      <div>
        <Link
          href="/employees"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Employee Directory
        </Link>
      </div>

      {/* Main Profile Header Card */}
      <div className="bg-slate-900/80 border border-slate-800/80 rounded-3xl p-6 sm:p-8 shadow-lg relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-5 z-10">
          <img
            src={employee.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'}
            alt={employee.firstName}
            className="h-20 w-20 rounded-2xl object-cover ring-2 ring-brand-500/40 shadow-glow"
          />
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-extrabold text-white">
                {employee.firstName} {employee.lastName}
              </h1>
              <StatusBadge status={employee.status} />
            </div>
            <p className="text-xs text-brand-400 font-semibold mt-1">
              {employee.designationTitle || 'Staff'} • {employee.departmentName || 'General'}
            </p>
            <p className="text-xs text-slate-400 font-mono mt-0.5">{employee.employeeCode}</p>
          </div>
        </div>

        {/* Status Changer Quick Buttons (Admin & HR only) */}
        {canEditStatus && (
          <div className="space-y-2 z-10 bg-slate-950/80 p-4 rounded-2xl border border-slate-800">
            <p className="text-[11px] font-semibold text-slate-300 flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-brand-400" /> Admin/HR Status Controls
            </p>
            <div className="flex flex-wrap items-center gap-1.5">
              {['ACTIVE', 'ON_LEAVE', 'PROBATION', 'INACTIVE', 'TERMINATED'].map((st) => (
                <button
                  key={st}
                  onClick={() => handleStatusChange(st)}
                  disabled={updating || employee.status === st}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase transition-all ${
                    employee.status === st
                      ? 'bg-brand-600 text-white shadow-md'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-50'
                  }`}
                >
                  {st.replace('_', ' ')}
                </button>
              ))}
            </div>
            {statusMsg && (
              <p className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1 mt-1">
                <Check className="h-3 w-3" /> {statusMsg}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Grid details */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Info Card */}
        <div className="bg-slate-900/80 border border-slate-800/80 rounded-2xl p-6 shadow-lg space-y-4">
          <h3 className="text-sm font-bold text-white border-b border-slate-800 pb-3">Contact & Employment Info</h3>

          <div className="space-y-3 text-xs">
            <div className="flex items-center gap-3 text-slate-300">
              <Mail className="h-4 w-4 text-brand-400 shrink-0" />
              <span>{employee.email}</span>
            </div>
            <div className="flex items-center gap-3 text-slate-300">
              <Phone className="h-4 w-4 text-brand-400 shrink-0" />
              <span>{employee.phone || 'Not specified'}</span>
            </div>
            <div className="flex items-center gap-3 text-slate-300">
              <Building className="h-4 w-4 text-brand-400 shrink-0" />
              <span>{employee.departmentName || 'N/A'}</span>
            </div>
            <div className="flex items-center gap-3 text-slate-300">
              <Briefcase className="h-4 w-4 text-brand-400 shrink-0" />
              <span>{employee.designationTitle || 'N/A'}</span>
            </div>
            <div className="flex items-center gap-3 text-slate-300">
              <DollarSign className="h-4 w-4 text-emerald-400 shrink-0" />
              <span>${Number(employee.salary).toLocaleString()} / year</span>
            </div>
            <div className="flex items-center gap-3 text-slate-300">
              <Calendar className="h-4 w-4 text-brand-400 shrink-0" />
              <span>Joined on {employee.joinDate}</span>
            </div>
          </div>
        </div>

        {/* Personal Attendance History */}
        <div className="md:col-span-2 bg-slate-900/80 border border-slate-800/80 rounded-2xl p-6 shadow-lg space-y-4">
          <h3 className="text-sm font-bold text-white border-b border-slate-800 pb-3 flex items-center justify-between">
            <span>Attendance History Log</span>
            <span className="text-xs text-slate-400 font-normal">{attendance.length} Total Logs</span>
          </h3>

          <div className="space-y-2.5">
            {attendance.length > 0 ? (
              attendance.map((att) => (
                <div
                  key={att.id}
                  className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-3">
                    <Clock className="h-4 w-4 text-brand-400" />
                    <div>
                      <p className="font-semibold text-white">{att.date}</p>
                      <p className="text-[11px] text-slate-400">
                        In: {att.checkIn || '--:--'} | Out: {att.checkOut || '--:--'} ({att.workHours} hrs)
                      </p>
                    </div>
                  </div>
                  <StatusBadge status={att.status} />
                </div>
              ))
            ) : (
              <p className="text-slate-500 text-xs py-4 text-center">No personal attendance logs recorded yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
