import { Employee, Department, Designation, AttendanceRecord, User, LeaveRequest } from '@/types';

// In-memory data structures initialized with seed data
export const mockDepartments: Department[] = [
  { id: 1, name: 'Executive Board', code: 'EXEC', description: 'C-Suite and Executive Leadership', employeeCount: 1 },
  { id: 2, name: 'Engineering & Tech', code: 'ENG', description: 'Software Engineering, DevOps, Infrastructure', employeeCount: 3 },
  { id: 3, name: 'Human Resources', code: 'HR', description: 'Talent Acquisition, People Operations', employeeCount: 2 },
  { id: 4, name: 'Product & Design', code: 'PROD', description: 'Product Strategy, UX/UI Design', employeeCount: 2 },
  { id: 5, name: 'Sales & Marketing', code: 'MKT', description: 'Revenue Generation, Enterprise Sales', employeeCount: 1 },
  { id: 6, name: 'Finance & Operations', code: 'FIN', description: 'Financial Planning, Accounting', employeeCount: 1 },
];

export const mockDesignations: Designation[] = [
  { id: 1, title: 'Managing Director', departmentId: 1, departmentName: 'Executive Board', salaryGrade: 'Grade E1' },
  { id: 2, title: 'VP of Engineering', departmentId: 2, departmentName: 'Engineering & Tech', salaryGrade: 'Grade E2' },
  { id: 3, title: 'Senior Fullstack Engineer', departmentId: 2, departmentName: 'Engineering & Tech', salaryGrade: 'Grade T4' },
  { id: 4, title: 'Frontend Developer', departmentId: 2, departmentName: 'Engineering & Tech', salaryGrade: 'Grade T2' },
  { id: 5, title: 'Head of Human Resources', departmentId: 3, departmentName: 'Human Resources', salaryGrade: 'Grade M2' },
  { id: 6, title: 'HR Operations Specialist', departmentId: 3, departmentName: 'Human Resources', salaryGrade: 'Grade M1' },
  { id: 7, title: 'Lead Product Designer', departmentId: 4, departmentName: 'Product & Design', salaryGrade: 'Grade P3' },
  { id: 8, title: 'Product Manager', departmentId: 4, departmentName: 'Product & Design', salaryGrade: 'Grade P2' },
  { id: 9, title: 'Sales Manager', departmentId: 5, departmentName: 'Sales & Marketing', salaryGrade: 'Grade S3' },
  { id: 10, title: 'Senior Marketing Analyst', departmentId: 5, departmentName: 'Sales & Marketing', salaryGrade: 'Grade S2' },
  { id: 11, title: 'Chief Financial Officer', departmentId: 6, departmentName: 'Finance & Operations', salaryGrade: 'Grade E2' },
  { id: 12, title: 'Financial Analyst', departmentId: 6, departmentName: 'Finance & Operations', salaryGrade: 'Grade F2' },
];

export let mockEmployees: Employee[] = [
  { id: 1, employeeCode: 'EMP-1001', firstName: 'Victoria', lastName: 'Sterling', email: 'victoria.sterling@company.com', phone: '+1 (555) 019-2831', departmentId: 1, departmentName: 'Executive Board', designationId: 1, designationTitle: 'Managing Director', salary: 240000, status: 'ACTIVE', joinDate: '2020-01-15', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150' },
  { id: 2, employeeCode: 'EMP-1002', firstName: 'Marcus', lastName: 'Vance', email: 'marcus.vance@company.com', phone: '+1 (555) 014-9921', departmentId: 2, departmentName: 'Engineering & Tech', designationId: 2, designationTitle: 'VP of Engineering', salary: 195000, status: 'ACTIVE', joinDate: '2021-03-10', avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150' },
  { id: 3, employeeCode: 'EMP-1003', firstName: 'Sophia', lastName: 'Chen', email: 'sophia.chen@company.com', phone: '+1 (555) 012-7782', departmentId: 3, departmentName: 'Human Resources', designationId: 5, designationTitle: 'Head of Human Resources', salary: 160000, status: 'ACTIVE', joinDate: '2021-06-01', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150' },
  { id: 4, employeeCode: 'EMP-1004', firstName: 'Alexander', lastName: 'Wright', email: 'alex.wright@company.com', phone: '+1 (555) 018-4429', departmentId: 2, departmentName: 'Engineering & Tech', designationId: 3, designationTitle: 'Senior Fullstack Engineer', salary: 145000, status: 'ACTIVE', joinDate: '2022-02-14', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150' },
  { id: 5, employeeCode: 'EMP-1005', firstName: 'Elena', lastName: 'Rostova', email: 'elena.rostova@company.com', phone: '+1 (555) 015-3390', departmentId: 4, departmentName: 'Product & Design', designationId: 7, designationTitle: 'Lead Product Designer', salary: 135000, status: 'ACTIVE', joinDate: '2022-05-20', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150' },
  { id: 6, employeeCode: 'EMP-1006', firstName: 'David', lastName: 'Kowalski', email: 'david.k@company.com', phone: '+1 (555) 011-8843', departmentId: 3, departmentName: 'Human Resources', designationId: 6, designationTitle: 'HR Operations Specialist', salary: 95000, status: 'ACTIVE', joinDate: '2022-09-01', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150' },
  { id: 7, employeeCode: 'EMP-1007', firstName: 'Aisha', lastName: 'Patel', email: 'aisha.patel@company.com', phone: '+1 (555) 016-5512', departmentId: 2, departmentName: 'Engineering & Tech', designationId: 4, designationTitle: 'Frontend Developer', salary: 110000, status: 'ACTIVE', joinDate: '2023-01-10', avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150' },
  { id: 8, employeeCode: 'EMP-1008', firstName: 'James', lastName: 'O\'Connor', email: 'james.oc@company.com', phone: '+1 (555) 013-6623', departmentId: 5, departmentName: 'Sales & Marketing', designationId: 9, designationTitle: 'Sales Manager', salary: 130000, status: 'ACTIVE', joinDate: '2023-04-03', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150' },
  { id: 9, employeeCode: 'EMP-1009', firstName: 'Maya', lastName: 'Lin', email: 'maya.lin@company.com', phone: '+1 (555) 017-9930', departmentId: 4, departmentName: 'Product & Design', designationId: 8, designationTitle: 'Product Manager', salary: 125000, status: 'ON_LEAVE', joinDate: '2023-07-15', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150' },
  { id: 10, employeeCode: 'EMP-1010', firstName: 'Lucas', lastName: 'Mendez', email: 'lucas.mendez@company.com', phone: '+1 (555) 019-1122', departmentId: 6, departmentName: 'Finance & Operations', designationId: 12, designationTitle: 'Financial Analyst', salary: 105000, status: 'PROBATION', joinDate: '2024-02-01', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150' },
];

export const mockUsers: User[] = [
  { id: 1, name: 'System Administrator', username: 'admin', email: 'admin@company.com', password: 'admin', role: 'ADMIN', employeeId: 2, avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150' },
  { id: 2, name: 'Victoria Sterling', username: 'victoria.sterling@company.com', email: 'victoria.sterling@company.com', password: 'password', role: 'MD', employeeId: 1, avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150' },
  { id: 3, name: 'Sophia Chen', username: 'sophia.chen@company.com', email: 'sophia.chen@company.com', password: 'password', role: 'HR', employeeId: 3, avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150' },
  { id: 4, name: 'Marcus Vance', username: 'marcus.vance@company.com', email: 'marcus.vance@company.com', password: 'password', role: 'ADMIN', employeeId: 2, avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150' },
  { id: 5, name: 'Alexander Wright', username: 'alex.wright@company.com', email: 'alex.wright@company.com', password: 'password', role: 'EMPLOYEE', employeeId: 4, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150' },
];

const todayStr = new Date().toISOString().split('T')[0];

export let mockAttendance: AttendanceRecord[] = [
  { id: 1, employeeId: 1, employeeName: 'Victoria Sterling', employeeCode: 'EMP-1001', departmentName: 'Executive Board', date: todayStr, checkIn: '08:45 AM', checkOut: '05:30 PM', workHours: 8.75, status: 'PRESENT', notes: 'Executive sync' },
  { id: 2, employeeId: 2, employeeName: 'Marcus Vance', employeeCode: 'EMP-1002', departmentName: 'Engineering & Tech', date: todayStr, checkIn: '09:00 AM', checkOut: '06:15 PM', workHours: 9.25, status: 'PRESENT', notes: 'Architecture sync' },
  { id: 3, employeeId: 3, employeeName: 'Sophia Chen', employeeCode: 'EMP-1003', departmentName: 'Human Resources', date: todayStr, checkIn: '08:50 AM', checkOut: '05:00 PM', workHours: 8.16, status: 'PRESENT', notes: 'Interviews' },
  { id: 4, employeeId: 4, employeeName: 'Alexander Wright', employeeCode: 'EMP-1004', departmentName: 'Engineering & Tech', date: todayStr, checkIn: '09:15 AM', checkOut: '06:00 PM', workHours: 8.75, status: 'LATE', notes: 'Traffic delay' },
  { id: 5, employeeId: 5, employeeName: 'Elena Rostova', employeeCode: 'EMP-1005', departmentName: 'Product & Design', date: todayStr, checkIn: '08:55 AM', checkOut: '05:30 PM', workHours: 8.58, status: 'PRESENT', notes: 'Design sprint' },
  { id: 6, employeeId: 6, employeeName: 'David Kowalski', employeeCode: 'EMP-1006', departmentName: 'Human Resources', date: todayStr, checkIn: '09:00 AM', checkOut: '05:00 PM', workHours: 8.00, status: 'PRESENT', notes: 'Payroll processing' },
  { id: 7, employeeId: 7, employeeName: 'Aisha Patel', employeeCode: 'EMP-1007', departmentName: 'Engineering & Tech', date: todayStr, checkIn: '08:40 AM', checkOut: '05:45 PM', workHours: 9.08, status: 'PRESENT', notes: 'Sprint feature' },
  { id: 8, employeeId: 8, employeeName: 'James O\'Connor', employeeCode: 'EMP-1008', departmentName: 'Sales & Marketing', date: todayStr, checkIn: '09:05 AM', checkOut: '06:00 PM', workHours: 8.91, status: 'PRESENT', notes: 'Client call' },
  { id: 9, employeeId: 9, employeeName: 'Maya Lin', employeeCode: 'EMP-1009', departmentName: 'Product & Design', date: todayStr, checkIn: undefined, checkOut: undefined, workHours: 0, status: 'ON_LEAVE', notes: 'Approved leave' },
  { id: 10, employeeId: 10, employeeName: 'Lucas Mendez', employeeCode: 'EMP-1010', departmentName: 'Finance & Operations', date: todayStr, checkIn: '09:30 AM', checkOut: '05:30 PM', workHours: 8.00, status: 'LATE', notes: 'Probation review' },
];

export let mockLeaveRequests: LeaveRequest[] = [
  { id: 1, employeeId: 9, employeeName: 'Maya Lin', leaveType: 'Annual Leave', startDate: '2026-08-25', endDate: '2026-08-29', totalDays: 5, reason: 'Family vacation', status: 'APPROVED', createdAt: '2026-08-20' },
  { id: 2, employeeId: 4, employeeName: 'Alexander Wright', leaveType: 'Sick Leave', startDate: '2026-09-02', endDate: '2026-09-03', totalDays: 2, reason: 'Medical appointment', status: 'PENDING', createdAt: '2026-08-26' },
];
