'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Employee, Department, UserRole } from '@/types';
import StatusBadge from './StatusBadge';
import { hasPermission } from '@/lib/permissions';
import { Search, Filter, Edit2, Eye, UserPlus, Lock } from 'lucide-react';

interface EmployeeTableProps {
  employees: Employee[];
  departments: Department[];
  currentRole: UserRole;
  onOpenAddModal: () => void;
  onOpenEditModal: (employee: Employee) => void;
}

export default function EmployeeTable({
  employees,
  departments,
  currentRole,
  onOpenAddModal,
  onOpenEditModal,
}: EmployeeTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState<string>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');

  const canAdd = hasPermission(currentRole, 'ADD_EMPLOYEE');
  const canEdit = hasPermission(currentRole, 'EDIT_EMPLOYEE');

  const filtered = employees.filter((emp) => {
    const matchesSearch =
      `${emp.firstName} ${emp.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.employeeCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (emp.designationTitle && emp.designationTitle.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesDept = selectedDept === 'ALL' || String(emp.departmentId) === selectedDept;
    const matchesStatus = selectedStatus === 'ALL' || emp.status === selectedStatus;

    return matchesSearch && matchesDept && matchesStatus;
  });

  return (
    <div className="bg-slate-900/80 border border-slate-800/80 rounded-2xl p-6 shadow-lg space-y-6">
      {/* Header controls bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            Employee Directory
            <span className="text-xs bg-slate-800 text-slate-300 font-normal px-2.5 py-0.5 rounded-full border border-slate-700">
              {filtered.length} Total
            </span>
          </h2>
          <p className="text-xs text-slate-400">Manage personnel, edit designations, and update statuses</p>
        </div>

        {/* Action Button: Add Employee */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenAddModal}
            className={`px-4 py-2.5 rounded-xl font-semibold text-xs transition-all flex items-center gap-2 shadow-lg ${
              canAdd
                ? 'bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white shadow-brand-500/20'
                : 'bg-slate-800 text-slate-400 cursor-not-allowed border border-slate-700/60'
            }`}
          >
            {canAdd ? <UserPlus className="h-4 w-4" /> : <Lock className="h-4 w-4 text-amber-400" />}
            <span>Add Employee</span>
            {!canAdd && <span className="text-[10px] text-amber-400 font-mono">(Admin/HR Only)</span>}
          </button>
        </div>
      </div>

      {/* Filter and Search controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
        {/* Search input */}
        <div className="relative">
          <Search className="h-4 w-4 absolute left-3.5 top-3 text-slate-400" />
          <input
            type="text"
            placeholder="Search by name, email, code or role..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-950/80 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
          />
        </div>

        {/* Department Filter */}
        <div className="flex items-center gap-2 bg-slate-950/80 border border-slate-800 rounded-xl px-3 py-1">
          <Filter className="h-4 w-4 text-slate-400 shrink-0" />
          <select
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
            className="w-full bg-transparent text-xs text-slate-300 focus:outline-none py-1.5"
          >
            <option value="ALL">All Departments</option>
            {departments.map((d) => (
              <option key={d.id} value={d.id} className="bg-slate-900 text-white">
                {d.name}
              </option>
            ))}
          </select>
        </div>

        {/* Status Filter */}
        <div className="flex items-center gap-2 bg-slate-950/80 border border-slate-800 rounded-xl px-3 py-1">
          <Filter className="h-4 w-4 text-slate-400 shrink-0" />
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="w-full bg-transparent text-xs text-slate-300 focus:outline-none py-1.5"
          >
            <option value="ALL">All Statuses</option>
            <option value="ACTIVE" className="bg-slate-900 text-white">Active</option>
            <option value="PROBATION" className="bg-slate-900 text-white">Probation</option>
            <option value="ON_LEAVE" className="bg-slate-900 text-white">On Leave</option>
            <option value="INACTIVE" className="bg-slate-900 text-white">Inactive</option>
            <option value="TERMINATED" className="bg-slate-900 text-white">Terminated</option>
          </select>
        </div>
      </div>

      {/* Data Table */}
      <div className="overflow-x-auto rounded-xl border border-slate-800">
        <table className="w-full text-left text-xs text-slate-300">
          <thead className="bg-slate-950 text-slate-400 uppercase font-semibold text-[10px] tracking-wider border-b border-slate-800">
            <tr>
              <th className="py-3.5 px-4">Employee</th>
              <th className="py-3.5 px-4">Department</th>
              <th className="py-3.5 px-4">Role / Designation</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-4">Join Date</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {filtered.length > 0 ? (
              filtered.map((emp) => (
                <tr key={emp.id} className="hover:bg-slate-800/40 transition-colors group">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={emp.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'}
                        alt={emp.firstName}
                        className="h-9 w-9 rounded-xl object-cover ring-1 ring-slate-700"
                      />
                      <div>
                        <p className="font-semibold text-white group-hover:text-brand-300 transition-colors">
                          {emp.firstName} {emp.lastName}
                        </p>
                        <p className="text-[11px] text-slate-400 font-mono">{emp.employeeCode} • {emp.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 font-medium text-slate-300">
                    {emp.departmentName || 'Unassigned'}
                  </td>
                  <td className="py-3.5 px-4 font-medium text-brand-400">
                    {emp.designationTitle || 'Staff Member'}
                  </td>
                  <td className="py-3.5 px-4">
                    <StatusBadge status={emp.status} />
                  </td>
                  <td className="py-3.5 px-4 text-slate-400 font-mono">
                    {emp.joinDate}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/employees/${emp.id}`}
                        className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all"
                        title="View Profile"
                      >
                        <Eye className="h-3.5 w-3.5" />
                      </Link>
                      {canEdit && (
                        <button
                          onClick={() => onOpenEditModal(emp)}
                          className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all"
                          title="Edit Employee / Status"
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="py-8 text-center text-slate-500 text-xs">
                  No employees found matching filter criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
