'use client';

import { useState, useEffect } from 'react';
import ClockWidget from '@/components/attendance/ClockWidget';
import AttendanceTable from '@/components/attendance/AttendanceTable';
import { AttendanceRecord } from '@/types';
import { useUserRole } from '@/lib/role-context';

export default function AttendancePage() {
  const { currentRole } = useUserRole();
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchRecords = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/attendance');
      const data = await res.json();
      setRecords(data);
    } catch (e) {
      console.error('Failed to load attendance logs:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in">
      <div>
        <h1 className="text-2xl font-extrabold text-white tracking-tight">Attendance & Time Kiosk</h1>
        <p className="text-xs text-slate-400 mt-1">
          Record daily clock-in timestamps, monitor attendance compliance, and view historical logs.
        </p>
      </div>

      {/* Interactive Clock Kiosk Widget */}
      <ClockWidget currentRole={currentRole} onClocked={fetchRecords} />

      {/* Log History Table */}
      {loading ? (
        <div className="py-12 text-center text-slate-400 text-xs">Loading attendance history...</div>
      ) : (
        <AttendanceTable records={records} />
      )}
    </div>
  );
}
