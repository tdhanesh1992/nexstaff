'use client';

import { useState } from 'react';
import { AttendanceRecord } from '@/types';
import StatusBadge from '../employees/StatusBadge';
import { Search, Calendar } from 'lucide-react';

interface AttendanceTableProps {
  records: AttendanceRecord[];
}

export default function AttendanceTable({ records }: AttendanceTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const filtered = records.filter((r) => {
    const matchesSearch =
      (r.employeeName && r.employeeName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (r.employeeCode && r.employeeCode.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (r.departmentName && r.departmentName.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatus = statusFilter === 'ALL' || r.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="bg-slate-900/80 border border-slate-800/80 rounded-2xl p-6 shadow-lg space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            Attendance History Log
            <span className="text-xs bg-slate-800 text-slate-300 font-normal px-2.5 py-0.5 rounded-full border border-slate-700">
              {filtered.length} Entries
            </span>
          </h3>
          <p className="text-xs text-slate-400">Daily check-in, check-out timestamps and hours logged</p>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="h-4 w-4 absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search employee..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-3 py-1.5 bg-slate-950/80 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500 w-48"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-1.5 bg-slate-950/80 border border-slate-800 rounded-xl text-xs text-slate-300 focus:outline-none"
          >
            <option value="ALL">All Statuses</option>
            <option value="PRESENT">Present</option>
            <option value="LATE">Late</option>
            <option value="ON_LEAVE">On Leave</option>
            <option value="ABSENT">Absent</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-slate-800">
        <table className="w-full text-left text-xs text-slate-300">
          <thead className="bg-slate-950 text-slate-400 uppercase font-semibold text-[10px] tracking-wider border-b border-slate-800">
            <tr>
              <th className="py-3.5 px-4">Date</th>
              <th className="py-3.5 px-4">Employee</th>
              <th className="py-3.5 px-4">Department</th>
              <th className="py-3.5 px-4">Clock In</th>
              <th className="py-3.5 px-4">Clock Out</th>
              <th className="py-3.5 px-4">Hours</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-4">Notes</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {filtered.length > 0 ? (
              filtered.map((record) => (
                <tr key={record.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-3.5 px-4 font-mono text-slate-400 flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-brand-400" />
                    {record.date}
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-white">
                    {record.employeeName}
                    <span className="block text-[10px] text-slate-500 font-mono font-normal">
                      {record.employeeCode}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-300">
                    {record.departmentName || 'General'}
                  </td>
                  <td className="py-3.5 px-4 font-mono font-semibold text-emerald-400">
                    {record.checkIn || '--:--'}
                  </td>
                  <td className="py-3.5 px-4 font-mono font-semibold text-rose-400">
                    {record.checkOut || '--:--'}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-white">
                    {record.workHours ? `${record.workHours} hrs` : '0 hrs'}
                  </td>
                  <td className="py-3.5 px-4">
                    <StatusBadge status={record.status} />
                  </td>
                  <td className="py-3.5 px-4 text-slate-400 italic max-w-xs truncate">
                    {record.notes || '-'}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} className="py-8 text-center text-slate-500 text-xs">
                  No attendance records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
