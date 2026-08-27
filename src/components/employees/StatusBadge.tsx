import { EmployeeStatus, AttendanceStatus } from '@/types';

interface StatusBadgeProps {
  status: EmployeeStatus | AttendanceStatus | string;
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const getStyle = (st: string) => {
    switch (st) {
      case 'ACTIVE':
      case 'PRESENT':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      case 'LATE':
      case 'PROBATION':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      case 'ON_LEAVE':
      case 'HALF_DAY':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/30';
      case 'INACTIVE':
      case 'ABSENT':
        return 'bg-slate-500/10 text-slate-400 border-slate-500/30';
      case 'TERMINATED':
      case 'REJECTED':
        return 'bg-rose-500/10 text-rose-400 border-rose-500/30';
      case 'APPROVED':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      case 'PENDING':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      default:
        return 'bg-slate-500/10 text-slate-400 border-slate-500/30';
    }
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold border uppercase tracking-wider ${getStyle(status)}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current mr-1.5"></span>
      {status.replace('_', ' ')}
    </span>
  );
}
