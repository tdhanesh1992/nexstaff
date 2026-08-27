export type UserRole = 'ADMIN' | 'HR' | 'MD' | 'EMPLOYEE';

export type EmployeeStatus = 'ACTIVE' | 'INACTIVE' | 'ON_LEAVE' | 'PROBATION' | 'TERMINATED';

export type AttendanceStatus = 'PRESENT' | 'LATE' | 'ABSENT' | 'HALF_DAY' | 'ON_LEAVE';

export interface Department {
  id: number;
  name: string;
  code: string;
  description?: string;
  employeeCount?: number;
}

export interface Designation {
  id: number;
  title: string;
  departmentId: number;
  departmentName?: string;
  salaryGrade?: string;
}

export interface Employee {
  id: number;
  employeeCode: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  departmentId?: number;
  departmentName?: string;
  designationId?: number;
  designationTitle?: string;
  salary: number;
  status: EmployeeStatus;
  joinDate: string;
  avatar?: string;
}

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  role: UserRole;
  employeeId?: number;
  avatar?: string;
  password?: string;
}

export interface AttendanceRecord {
  id: number;
  employeeId: number;
  employeeName?: string;
  employeeCode?: string;
  departmentName?: string;
  date: string;
  checkIn?: string;
  checkOut?: string;
  workHours: number;
  status: AttendanceStatus;
  notes?: string;
}

export interface LeaveRequest {
  id: number;
  employeeId: number;
  employeeName?: string;
  leaveType: string;
  startDate: string;
  endDate: string;
  totalDays: number;
  reason: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  createdAt: string;
}

export interface DashboardStats {
  totalEmployees: number;
  activeEmployees: number;
  onLeaveEmployees: number;
  presentTodayCount: number;
  todayAttendanceRate: number;
  totalPayroll: number;
  departmentDistribution: { name: string; count: number; color: string }[];
  attendanceTrends: { day: string; present: number; late: number; absent: number; onLeave: number }[];
  recentActivities: { id: number; title: string; desc: string; time: string; type: string }[];
}
