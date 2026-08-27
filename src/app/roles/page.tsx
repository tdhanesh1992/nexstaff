'use client';

import { useState, useEffect } from 'react';
import { Department, Designation } from '@/types';
import { hasPermission } from '@/lib/permissions';
import { useUserRole } from '@/lib/role-context';
import { Building2, Briefcase, ShieldAlert } from 'lucide-react';

export default function RolesPage() {
  const { currentRole } = useUserRole();
  const [departments, setDepartments] = useState<Department[]>([]);
  const [designations, setDesignations] = useState<Designation[]>([]);
  const [loading, setLoading] = useState(true);

  const canManage = hasPermission(currentRole, 'MANAGE_DEPARTMENTS');

  useEffect(() => {
    fetch('/api/departments')
      .then((r) => r.json())
      .then((data) => {
        setDepartments(data.departments || []);
        setDesignations(data.designations || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load roles:', err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in">
      <div>
        <h1 className="text-2xl font-extrabold text-white tracking-tight">Roles & Department Hierarchy</h1>
        <p className="text-xs text-slate-400 mt-1">
          Organizational structure, job designations, salary grades, and department mappings.
        </p>
      </div>

      {!canManage && (
        <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-2xl flex items-center gap-3 text-amber-300 text-xs">
          <ShieldAlert className="h-5 w-5 text-amber-400 shrink-0" />
          <span>
            Notice: Viewing as <strong>{currentRole}</strong> (Read-Only). Department and role configuration modifications are restricted to <strong>ADMIN</strong> and <strong>HR</strong> roles.
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Departments Column */}
        <div className="bg-slate-900/80 border border-slate-800/80 rounded-2xl p-6 shadow-lg space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Building2 className="h-5 w-5 text-brand-400" /> Business Departments
            </h2>
            <span className="text-xs text-slate-400">{departments.length} Units</span>
          </div>

          <div className="space-y-3">
            {departments.map((dept) => (
              <div
                key={dept.id}
                className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 hover:border-slate-700 transition-colors space-y-1"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-white text-xs">{dept.name}</h3>
                  <span className="px-2 py-0.5 rounded bg-slate-800 font-mono text-[10px] text-brand-400 font-bold">
                    {dept.code}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400">{dept.description}</p>
                <p className="text-[10px] text-slate-500 font-semibold pt-1">
                  {dept.employeeCount ?? 0} Assigned Personnel
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Designations Column */}
        <div className="bg-slate-900/80 border border-slate-800/80 rounded-2xl p-6 shadow-lg space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-indigo-400" /> Job Designations & Titles
            </h2>
            <span className="text-xs text-slate-400">{designations.length} Roles</span>
          </div>

          <div className="space-y-3">
            {designations.map((des) => (
              <div
                key={des.id}
                className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 hover:border-slate-700 transition-colors flex items-center justify-between"
              >
                <div>
                  <h3 className="font-semibold text-white text-xs">{des.title}</h3>
                  <p className="text-[11px] text-slate-400 mt-0.5">{des.departmentName || 'General'}</p>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 font-mono text-[10px] font-bold">
                  {des.salaryGrade || 'Grade T1'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
