'use client';

import { useState, useEffect } from 'react';
import { Download, Printer, FileText, Users, Building, RefreshCw } from 'lucide-react';

interface ReportViewerProps {
  initialType?: string;
}

export default function ReportViewer({ initialType = 'attendance' }: ReportViewerProps) {
  const [reportType, setReportType] = useState<string>(initialType);
  const [reportData, setReportData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchReport = async (type: string) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/reports?type=${type}`);
      const data = await res.json();
      setReportData(data);
    } catch (e) {
      console.error('Failed to load report:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReport(reportType);
  }, [reportType]);

  const exportToCSV = () => {
    if (!reportData || !reportData.data || reportData.data.length === 0) return;

    const items = reportData.data;
    const keys = Object.keys(items[0]);
    const csvRows = [];
    csvRows.push(keys.join(','));

    for (const item of items) {
      const values = keys.map((key) => {
        const val = item[key];
        return `"${String(val).replace(/"/g, '""')}"`;
      });
      csvRows.push(values.join(','));
    }

    const csvContent = 'data:text/csv;charset=utf-8,' + csvRows.join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `${reportType}_report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Report Selector Tabs */}
      <div className="flex flex-wrap items-center gap-3 bg-slate-900/80 p-2 rounded-2xl border border-slate-800">
        <button
          onClick={() => setReportType('attendance')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs transition-all ${
            reportType === 'attendance'
              ? 'bg-brand-600 text-white shadow-lg shadow-brand-500/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <FileText className="h-4 w-4" />
          <span>Attendance Summary</span>
        </button>

        <button
          onClick={() => setReportType('roster')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs transition-all ${
            reportType === 'roster'
              ? 'bg-brand-600 text-white shadow-lg shadow-brand-500/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Users className="h-4 w-4" />
          <span>Master Employee Roster</span>
        </button>

        <button
          onClick={() => setReportType('department')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs transition-all ${
            reportType === 'department'
              ? 'bg-brand-600 text-white shadow-lg shadow-brand-500/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Building className="h-4 w-4" />
          <span>Department Payroll & Headcount</span>
        </button>
      </div>

      {/* Report Header Bar */}
      <div className="bg-slate-900/80 border border-slate-800/80 rounded-2xl p-6 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-extrabold text-white">
            {reportData?.title || 'System Analytics Report'}
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Generated on {new Date().toLocaleDateString()} • PostgreSQL aggregated dataset
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => fetchReport(reportType)}
            className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all"
            title="Refresh Data"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
          <button
            onClick={exportToCSV}
            disabled={loading || !reportData?.data}
            className="px-4 py-2.5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 font-semibold text-xs flex items-center gap-2 transition-all disabled:opacity-50"
          >
            <Download className="h-4 w-4" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={handlePrint}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-semibold text-xs flex items-center gap-2 transition-all"
          >
            <Printer className="h-4 w-4" />
            <span>Print Report</span>
          </button>
        </div>
      </div>

      {/* Formatted Report Content */}
      <div className="bg-slate-900/80 border border-slate-800/80 rounded-2xl p-6 shadow-lg overflow-x-auto">
        {loading ? (
          <div className="py-16 text-center text-slate-400 text-xs flex items-center justify-center gap-2">
            <RefreshCw className="h-5 w-5 animate-spin text-brand-400" />
            Generating dynamic SQL report...
          </div>
        ) : reportData && reportData.data && reportData.data.length > 0 ? (
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 uppercase font-semibold text-[10px] tracking-wider border-b border-slate-800">
              <tr>
                {Object.keys(reportData.data[0]).map((key) => (
                  <th key={key} className="py-3.5 px-4 capitalize">
                    {key.replace(/([A-Z])/g, ' $1')}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {reportData.data.map((row: any, idx: number) => (
                <tr key={idx} className="hover:bg-slate-800/40 transition-colors">
                  {Object.values(row).map((val: any, colIdx: number) => (
                    <td key={colIdx} className="py-3.5 px-4 font-medium text-slate-200">
                      {val !== null && val !== undefined ? String(val) : '-'}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="py-12 text-center text-slate-500 text-xs">
            No data records available for this report type.
          </div>
        )}
      </div>
    </div>
  );
}
