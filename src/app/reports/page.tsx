'use client';

import ReportViewer from '@/components/reports/ReportViewer';

export default function ReportsPage() {
  return (
    <div className="space-y-6 animate-in fade-in">
      <div>
        <h1 className="text-2xl font-extrabold text-white tracking-tight">Reports & Export Hub</h1>
        <p className="text-xs text-slate-400 mt-1">
          Generate comprehensive audit reports, employee rosters, attendance compliance logs, and export to CSV.
        </p>
      </div>

      <ReportViewer initialType="attendance" />
    </div>
  );
}
