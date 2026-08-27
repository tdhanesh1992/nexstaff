'use client';

import { useState, useEffect } from 'react';
import { Department, Designation, Employee, EmployeeStatus, UserRole } from '@/types';
import { hasPermission } from '@/lib/permissions';
import { X, UserPlus, ShieldAlert, CheckCircle2, Loader2, Edit3 } from 'lucide-react';

interface EmployeeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  departments: Department[];
  designations: Designation[];
  currentRole: UserRole;
  editEmployee?: Employee | null;
}

export default function EmployeeModal({
  isOpen,
  onClose,
  onSuccess,
  departments,
  designations,
  currentRole,
  editEmployee,
}: EmployeeModalProps) {
  const isAllowed = hasPermission(currentRole, editEmployee ? 'EDIT_EMPLOYEE' : 'ADD_EMPLOYEE');

  const [formData, setFormData] = useState<{
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    departmentId: number;
    designationId: number;
    salary: number;
    status: EmployeeStatus;
    joinDate: string;
  }>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    departmentId: 1,
    designationId: 1,
    salary: 95000,
    status: 'ACTIVE',
    joinDate: new Date().toISOString().split('T')[0],
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Synchronize form state whenever modal opens or editEmployee changes!
  useEffect(() => {
    if (isOpen) {
      if (editEmployee) {
        setFormData({
          firstName: editEmployee.firstName || '',
          lastName: editEmployee.lastName || '',
          email: editEmployee.email || '',
          phone: editEmployee.phone || '',
          departmentId: editEmployee.departmentId ? Number(editEmployee.departmentId) : departments[0]?.id || 1,
          designationId: editEmployee.designationId ? Number(editEmployee.designationId) : designations[0]?.id || 1,
          salary: Number(editEmployee.salary) || 95000,
          status: editEmployee.status || 'ACTIVE',
          joinDate: editEmployee.joinDate || new Date().toISOString().split('T')[0],
        });
      } else {
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          departmentId: departments[0]?.id || 1,
          designationId: designations[0]?.id || 1,
          salary: 95000,
          status: 'ACTIVE',
          joinDate: new Date().toISOString().split('T')[0],
        });
      }
      setErrorMsg(null);
      setSuccessMsg(null);
    }
  }, [isOpen, editEmployee, departments, designations]);

  if (!isOpen) return null;

  const filteredDesignations = designations.filter(
    (d) => Number(d.departmentId) === Number(formData.departmentId)
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAllowed) {
      setErrorMsg(`Access Denied: Only Admin and HR roles can ${editEmployee ? 'edit' : 'add'} employees.`);
      return;
    }

    setLoading(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      const url = editEmployee ? `/api/employees/${editEmployee.id}` : '/api/employees';
      const method = editEmployee ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'x-user-role': currentRole,
        },
        body: JSON.stringify(formData),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.error || 'Failed to save employee');
      }

      setSuccessMsg(`Employee successfully ${editEmployee ? 'updated' : 'created'}!`);
      setTimeout(() => {
        onSuccess();
        onClose();
      }, 800);
    } catch (err: any) {
      setErrorMsg(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-2xl shadow-glass overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="px-6 py-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/90">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-brand-500/10 border border-brand-500/30 flex items-center justify-center text-brand-400">
              {editEmployee ? <Edit3 className="h-5 w-5" /> : <UserPlus className="h-5 w-5" />}
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">
                {editEmployee ? `Edit ${editEmployee.firstName} ${editEmployee.lastName}` : 'Add New Employee'}
              </h2>
              <p className="text-xs text-slate-400">Update employee details, role, salary & status</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="h-8 w-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-all"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* RBAC Restriction Alert if user role is not allowed */}
        {!isAllowed && (
          <div className="mx-6 mt-4 p-4 bg-rose-500/10 border border-rose-500/30 rounded-2xl flex items-start gap-3 text-rose-300 text-xs">
            <ShieldAlert className="h-5 w-5 text-rose-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Role Privilege Restriction ({currentRole})</p>
              <p className="mt-0.5 text-rose-300/80">
                You are currently viewing as <strong>{currentRole}</strong>. Adding or editing employees is strictly restricted to <strong>ADMIN</strong> or <strong>HR</strong> roles.
              </p>
            </div>
          </div>
        )}

        {/* Messages */}
        {errorMsg && (
          <div className="mx-6 mt-4 p-3 bg-rose-500/10 border border-rose-500/30 rounded-xl text-rose-400 text-xs font-medium">
            {errorMsg}
          </div>
        )}
        {successMsg && (
          <div className="mx-6 mt-4 p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-400 text-xs font-medium flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            {successMsg}
          </div>
        )}

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">First Name *</label>
              <input
                type="text"
                required
                disabled={!isAllowed}
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500 disabled:opacity-50"
                placeholder="e.g. Marcus"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Last Name *</label>
              <input
                type="text"
                required
                disabled={!isAllowed}
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500 disabled:opacity-50"
                placeholder="e.g. Vance"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Email Address *</label>
              <input
                type="email"
                required
                disabled={!isAllowed}
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500 disabled:opacity-50"
                placeholder="e.g. marcus@company.com"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Phone Number</label>
              <input
                type="text"
                disabled={!isAllowed}
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500 disabled:opacity-50"
                placeholder="+1 (555) 000-0000"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Department</label>
              <select
                disabled={!isAllowed}
                value={formData.departmentId}
                onChange={(e) => setFormData({ ...formData, departmentId: Number(e.target.value) })}
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-brand-500 disabled:opacity-50"
              >
                {departments.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name} ({d.code})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Role / Designation</label>
              <select
                disabled={!isAllowed}
                value={formData.designationId}
                onChange={(e) => setFormData({ ...formData, designationId: Number(e.target.value) })}
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-brand-500 disabled:opacity-50"
              >
                {filteredDesignations.length > 0
                  ? filteredDesignations.map((des) => (
                      <option key={des.id} value={des.id}>
                        {des.title}
                      </option>
                    ))
                  : designations.map((des) => (
                      <option key={des.id} value={des.id}>
                        {des.title}
                      </option>
                    ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Annual Salary ($)</label>
              <input
                type="number"
                disabled={!isAllowed}
                value={formData.salary}
                onChange={(e) => setFormData({ ...formData, salary: Number(e.target.value) })}
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500 disabled:opacity-50"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Employee Status</label>
              <select
                disabled={!isAllowed}
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as EmployeeStatus })}
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-brand-500 disabled:opacity-50"
              >
                <option value="ACTIVE">Active</option>
                <option value="PROBATION">Probation</option>
                <option value="ON_LEAVE">On Leave</option>
                <option value="INACTIVE">Inactive</option>
                <option value="TERMINATED">Terminated</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Join Date</label>
              <input
                type="date"
                disabled={!isAllowed}
                value={formData.joinDate}
                onChange={(e) => setFormData({ ...formData, joinDate: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-brand-500 disabled:opacity-50"
              />
            </div>
          </div>

          {/* Footer Actions */}
          <div className="pt-4 border-t border-slate-800 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-slate-700/60 text-xs font-semibold text-slate-300 hover:bg-slate-800 transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!isAllowed || loading}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-xs font-semibold text-white shadow-lg shadow-brand-500/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transition-all"
            >
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              {editEmployee ? 'Save Changes' : 'Create Employee'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
