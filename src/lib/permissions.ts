import { UserRole } from '@/types';

export const PERMISSIONS = {
  ADD_EMPLOYEE: ['ADMIN', 'HR'] as UserRole[],
  EDIT_EMPLOYEE: ['ADMIN', 'HR'] as UserRole[],
  CHANGE_EMPLOYEE_STATUS: ['ADMIN', 'HR'] as UserRole[],
  ASSIGN_DESIGNATION: ['ADMIN', 'HR'] as UserRole[],
  MANAGE_DEPARTMENTS: ['ADMIN', 'HR'] as UserRole[],
  DELETE_EMPLOYEE: ['ADMIN'] as UserRole[],
  VIEW_EXECUTIVE_DASHBOARD: ['ADMIN', 'HR', 'MD'] as UserRole[],
  VIEW_ALL_REPORTS: ['ADMIN', 'HR', 'MD'] as UserRole[],
  CLOCK_ATTENDANCE: ['ADMIN', 'HR', 'MD', 'EMPLOYEE'] as UserRole[],
};

export function hasPermission(role: UserRole, action: keyof typeof PERMISSIONS): boolean {
  const allowedRoles = PERMISSIONS[action];
  return allowedRoles ? allowedRoles.includes(role) : false;
}

export function getRoleBadgeColor(role: UserRole): string {
  switch (role) {
    case 'ADMIN':
      return 'bg-purple-500/10 text-purple-400 border-purple-500/30';
    case 'HR':
      return 'bg-blue-500/10 text-blue-400 border-blue-500/30';
    case 'MD':
      return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
    case 'EMPLOYEE':
      return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
    default:
      return 'bg-slate-500/10 text-slate-400 border-slate-500/30';
  }
}
