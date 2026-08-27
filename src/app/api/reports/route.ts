import { NextRequest, NextResponse } from 'next/server';
import { getEmployees, getAttendanceRecords, getDepartments } from '@/lib/db';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const reportType = searchParams.get('type') || 'attendance';

    const employees = await getEmployees();
    const attendance = await getAttendanceRecords();
    const departments = await getDepartments();

    if (reportType === 'attendance') {
      const report = employees.map((emp) => {
        const empAttendance = attendance.filter((a) => a.employeeId === emp.id);
        const presentDays = empAttendance.filter((a) => a.status === 'PRESENT' || a.status === 'LATE').length;
        const lateDays = empAttendance.filter((a) => a.status === 'LATE').length;
        const totalHours = empAttendance.reduce((sum, a) => sum + (a.workHours || 0), 0);

        return {
          employeeCode: emp.employeeCode,
          name: `${emp.firstName} ${emp.lastName}`,
          department: emp.departmentName || 'N/A',
          designation: emp.designationTitle || 'N/A',
          totalLogs: empAttendance.length,
          presentDays,
          lateDays,
          totalWorkHours: Math.round(totalHours * 10) / 10,
          status: emp.status,
        };
      });
      return NextResponse.json({ type: 'attendance', title: 'Monthly Employee Attendance Summary', data: report });
    } else if (reportType === 'roster') {
      const report = employees.map((emp) => ({
        employeeCode: emp.employeeCode,
        name: `${emp.firstName} ${emp.lastName}`,
        email: emp.email,
        phone: emp.phone || 'N/A',
        department: emp.departmentName || 'Unassigned',
        designation: emp.designationTitle || 'Staff',
        salary: `$${Number(emp.salary).toLocaleString()}`,
        status: emp.status,
        joinDate: emp.joinDate,
      }));
      return NextResponse.json({ type: 'roster', title: 'Master Employee Roster Report', data: report });
    } else if (reportType === 'department') {
      const report = departments.map((dept) => {
        const deptEmployees = employees.filter((e) => e.departmentId === dept.id);
        const activeCount = deptEmployees.filter((e) => e.status === 'ACTIVE' || e.status === 'PROBATION').length;
        const totalDeptSalary = deptEmployees.reduce((sum, e) => sum + (Number(e.salary) || 0), 0);

        return {
          departmentCode: dept.code,
          departmentName: dept.name,
          totalHeadcount: deptEmployees.length,
          activeHeadcount: activeCount,
          totalMonthlyPayroll: `$${totalDeptSalary.toLocaleString()}`,
          averageSalary: deptEmployees.length > 0 ? `$${Math.round(totalDeptSalary / deptEmployees.length).toLocaleString()}` : '$0',
        };
      });
      return NextResponse.json({ type: 'department', title: 'Department Payroll & Headcount Report', data: report });
    }

    return NextResponse.json({ error: 'Invalid report type' }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to generate report' }, { status: 500 });
  }
}
