import { Pool } from 'pg';
import {
  mockEmployees,
  mockDepartments,
  mockDesignations,
  mockAttendance,
  mockUsers,
} from './mock-db';
import {
  Employee,
  Department,
  Designation,
  AttendanceRecord,
  User,
  DashboardStats,
} from '@/types';

// PostgreSQL Pool instance
let pool: Pool | null = null;

function getPool() {
  if (!pool && process.env.DATABASE_URL) {
    try {
      pool = new Pool({
        connectionString: process.env.DATABASE_URL,
        ssl: process.env.DATABASE_URL.includes('sslmode=require')
          ? { rejectUnauthorized: false }
          : false,
        max: 10,
        idleTimeoutMillis: 30000,
        connectionTimeoutMillis: 3000,
      });
    } catch (e) {
      console.warn('Failed to initialize PostgreSQL pool:', e);
      pool = null;
    }
  }
  return pool;
}

// Universal Direct SQL Query Executor
export async function query<T = any>(text: string, params: any[] = []): Promise<T[]> {
  const activePool = getPool();
  if (activePool) {
    try {
      const res = await activePool.query(text, params);
      return res.rows as T[];
    } catch (err: any) {
      console.warn('PostgreSQL Query execution notice (fallback mode active):', err.message);
    }
  }
  return [];
}

// -------------------------------------------------------------
// Database Query APIs (PostgreSQL Direct SQL + Fallback Store)
// -------------------------------------------------------------

export async function authenticateUser(usernameInput: string, passwordInput: string): Promise<User | null> {
  const cleanUsername = usernameInput.trim();
  const cleanPassword = passwordInput.trim();

  // 1. Try SQL query first
  const sql = `
    SELECT id, name, username, email, role, employee_id as "employeeId", avatar, password
    FROM users
    WHERE (LOWER(username) = LOWER($1) OR LOWER(email) = LOWER($1)) AND password = $2
  `;
  const rows = await query<User & { password?: string }>(sql, [cleanUsername, cleanPassword]);
  if (rows && rows.length > 0) {
    const { password, ...userWithoutPassword } = rows[0];
    return userWithoutPassword as User;
  }

  // 2. Fallback in-memory check
  const foundUser = mockUsers.find(
    (u) =>
      (u.username.toLowerCase() === cleanUsername.toLowerCase() ||
        u.email.toLowerCase() === cleanUsername.toLowerCase()) &&
      (u.password || 'password') === cleanPassword
  );

  if (foundUser) {
    const { password, ...userWithoutPassword } = foundUser;
    return userWithoutPassword as User;
  }

  // 3. Special admin override check
  if (cleanUsername.toLowerCase() === 'admin' && cleanPassword === 'admin') {
    return {
      id: 1,
      name: 'System Administrator',
      username: 'admin',
      email: 'admin@company.com',
      role: 'ADMIN',
      employeeId: 2,
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150',
    };
  }

  // 4. Default password check for employee emails
  const foundEmp = mockEmployees.find((e) => e.email.toLowerCase() === cleanUsername.toLowerCase());
  if (foundEmp && cleanPassword === 'password') {
    return {
      id: foundEmp.id + 100,
      name: `${foundEmp.firstName} ${foundEmp.lastName}`,
      username: foundEmp.email,
      email: foundEmp.email,
      role: 'EMPLOYEE',
      employeeId: foundEmp.id,
      avatar: foundEmp.avatar,
    };
  }

  return null;
}

export async function getEmployees(): Promise<Employee[]> {
  const sql = `
    SELECT 
      e.id, 
      e.employee_code as "employeeCode", 
      e.first_name as "firstName", 
      e.last_name as "lastName", 
      e.email, 
      e.phone, 
      e.department_id as "departmentId", 
      d.name as "departmentName", 
      e.designation_id as "designationId", 
      des.title as "designationTitle", 
      e.salary::numeric as salary, 
      e.status, 
      TO_CHAR(e.join_date, 'YYYY-MM-DD') as "joinDate", 
      e.avatar
    FROM employees e
    LEFT JOIN departments d ON e.department_id = d.id
    LEFT JOIN designations des ON e.designation_id = des.id
    ORDER BY e.id ASC
  `;
  const rows = await query<Employee>(sql);
  if (rows && rows.length > 0) {
    return rows.map((r) => ({ ...r, salary: Number(r.salary) }));
  }
  return [...mockEmployees];
}

export async function getEmployeeById(id: number): Promise<Employee | null> {
  const sql = `
    SELECT 
      e.id, 
      e.employee_code as "employeeCode", 
      e.first_name as "firstName", 
      e.last_name as "lastName", 
      e.email, 
      e.phone, 
      e.department_id as "departmentId", 
      d.name as "departmentName", 
      e.designation_id as "designationId", 
      des.title as "designationTitle", 
      e.salary::numeric as salary, 
      e.status, 
      TO_CHAR(e.join_date, 'YYYY-MM-DD') as "joinDate", 
      e.avatar
    FROM employees e
    LEFT JOIN departments d ON e.department_id = d.id
    LEFT JOIN designations des ON e.designation_id = des.id
    WHERE e.id = $1
  `;
  const rows = await query<Employee>(sql, [id]);
  if (rows && rows.length > 0) {
    return { ...rows[0], salary: Number(rows[0].salary) };
  }
  const found = mockEmployees.find((e) => e.id === id);
  return found ? { ...found } : null;
}

export async function addEmployee(data: Partial<Employee>): Promise<Employee> {
  const code = data.employeeCode || `EMP-${1000 + mockEmployees.length + 1}`;
  const sql = `
    INSERT INTO employees 
      (employee_code, first_name, last_name, email, phone, department_id, designation_id, salary, status, join_date, avatar)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
    RETURNING id
  `;
  const params = [
    code,
    data.firstName,
    data.lastName,
    data.email,
    data.phone || null,
    data.departmentId || null,
    data.designationId || null,
    data.salary || 0,
    data.status || 'ACTIVE',
    data.joinDate || new Date().toISOString().split('T')[0],
    data.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
  ];

  const result = await query<{ id: number }>(sql, params);
  const newId = result.length > 0 ? result[0].id : mockEmployees.length + 1;

  const dept = mockDepartments.find((d) => d.id === Number(data.departmentId));
  const des = mockDesignations.find((d) => d.id === Number(data.designationId));

  const newEmp: Employee = {
    id: newId,
    employeeCode: code,
    firstName: data.firstName || '',
    lastName: data.lastName || '',
    email: data.email || '',
    phone: data.phone || '',
    departmentId: data.departmentId ? Number(data.departmentId) : undefined,
    departmentName: dept?.name || 'Unassigned',
    designationId: data.designationId ? Number(data.designationId) : undefined,
    designationTitle: des?.title || 'Staff',
    salary: Number(data.salary || 0),
    status: data.status || 'ACTIVE',
    joinDate: data.joinDate || new Date().toISOString().split('T')[0],
    avatar: data.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
  };

  mockEmployees.unshift(newEmp);

  // Auto-create matching user login
  mockUsers.push({
    id: mockUsers.length + 1,
    name: `${newEmp.firstName} ${newEmp.lastName}`,
    username: newEmp.email,
    email: newEmp.email,
    password: 'password',
    role: 'EMPLOYEE',
    employeeId: newEmp.id,
    avatar: newEmp.avatar,
  });

  return newEmp;
}

export async function updateEmployee(id: number, data: Partial<Employee>): Promise<Employee | null> {
  const sql = `
    UPDATE employees
    SET 
      first_name = COALESCE($1, first_name),
      last_name = COALESCE($2, last_name),
      email = COALESCE($3, email),
      phone = COALESCE($4, phone),
      department_id = COALESCE($5, department_id),
      designation_id = COALESCE($6, designation_id),
      salary = COALESCE($7, salary),
      status = COALESCE($8, status)
    WHERE id = $9
  `;
  await query(sql, [
    data.firstName ?? null,
    data.lastName ?? null,
    data.email ?? null,
    data.phone ?? null,
    data.departmentId ?? null,
    data.designationId ?? null,
    data.salary ?? null,
    data.status ?? null,
    id,
  ]);

  const index = mockEmployees.findIndex((e) => e.id === id);
  if (index !== -1) {
    const current = mockEmployees[index];
    const dept = mockDepartments.find((d) => d.id === Number(data.departmentId ?? current.departmentId));
    const des = mockDesignations.find((d) => d.id === Number(data.designationId ?? current.designationId));

    mockEmployees[index] = {
      ...current,
      firstName: data.firstName !== undefined ? data.firstName : current.firstName,
      lastName: data.lastName !== undefined ? data.lastName : current.lastName,
      email: data.email !== undefined ? data.email : current.email,
      phone: data.phone !== undefined ? data.phone : current.phone,
      salary: data.salary !== undefined ? Number(data.salary) : current.salary,
      status: data.status !== undefined ? data.status : current.status,
      departmentId: data.departmentId !== undefined ? Number(data.departmentId) : current.departmentId,
      departmentName: dept ? dept.name : current.departmentName,
      designationId: data.designationId !== undefined ? Number(data.designationId) : current.designationId,
      designationTitle: des ? des.title : current.designationTitle,
    };
    return mockEmployees[index];
  }
  return null;
}

export async function getDepartments(): Promise<Department[]> {
  const sql = `
    SELECT 
      d.id, 
      d.name, 
      d.code, 
      d.description,
      COUNT(e.id)::int as "employeeCount"
    FROM departments d
    LEFT JOIN employees e ON d.id = e.department_id
    GROUP BY d.id, d.name, d.code, d.description
    ORDER BY d.id ASC
  `;
  const rows = await query<Department>(sql);
  if (rows && rows.length > 0) return rows;
  return mockDepartments;
}

export async function getDesignations(): Promise<Designation[]> {
  const sql = `
    SELECT 
      des.id, 
      des.title, 
      des.department_id as "departmentId", 
      d.name as "departmentName", 
      des.salary_grade as "salaryGrade"
    FROM designations des
    LEFT JOIN departments d ON des.department_id = d.id
    ORDER BY des.id ASC
  `;
  const rows = await query<Designation>(sql);
  if (rows && rows.length > 0) return rows;
  return mockDesignations;
}

export async function getAttendanceRecords(dateStr?: string): Promise<AttendanceRecord[]> {
  const sql = `
    SELECT 
      a.id, 
      a.employee_id as "employeeId", 
      CONCAT(e.first_name, ' ', e.last_name) as "employeeName", 
      e.employee_code as "employeeCode", 
      d.name as "departmentName", 
      TO_CHAR(a.date, 'YYYY-MM-DD') as date, 
      a.check_in as "checkIn", 
      a.check_out as "checkOut", 
      a.work_hours::numeric as "workHours", 
      a.status, 
      a.notes
    FROM attendance a
    JOIN employees e ON a.employee_id = e.id
    LEFT JOIN departments d ON e.department_id = d.id
    ORDER BY a.date DESC, a.id DESC
  `;
  const rows = await query<AttendanceRecord>(sql);
  if (rows && rows.length > 0) return rows.map(r => ({ ...r, workHours: Number(r.workHours) }));

  if (dateStr) {
    return mockAttendance.filter((a) => a.date === dateStr);
  }
  return [...mockAttendance];
}

export async function recordAttendance(
  employeeId: number,
  type: 'CLOCK_IN' | 'CLOCK_OUT',
  notes?: string
): Promise<AttendanceRecord> {
  const today = new Date().toISOString().split('T')[0];
  const now = new Date();
  const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

  const emp = mockEmployees.find((e) => e.id === employeeId);
  const existingIdx = mockAttendance.findIndex((a) => a.employeeId === employeeId && a.date === today);

  if (type === 'CLOCK_IN') {
    const isLate = now.getHours() >= 9 && now.getMinutes() > 15;
    const newRecord: AttendanceRecord = {
      id: mockAttendance.length + 1,
      employeeId,
      employeeName: emp ? `${emp.firstName} ${emp.lastName}` : 'Employee',
      employeeCode: emp?.employeeCode || 'EMP-1000',
      departmentName: emp?.departmentName || 'General',
      date: today,
      checkIn: timeStr,
      checkOut: undefined,
      workHours: 0,
      status: isLate ? 'LATE' : 'PRESENT',
      notes: notes || (isLate ? 'Late arrival recorded' : 'On-time clock in'),
    };

    if (existingIdx !== -1) {
      mockAttendance[existingIdx] = { ...mockAttendance[existingIdx], checkIn: timeStr, status: newRecord.status };
    } else {
      mockAttendance.unshift(newRecord);
    }
    return newRecord;
  } else {
    if (existingIdx !== -1) {
      mockAttendance[existingIdx].checkOut = timeStr;
      mockAttendance[existingIdx].workHours = 8.5;
      if (notes) mockAttendance[existingIdx].notes = notes;
      return mockAttendance[existingIdx];
    }
    const newRecord: AttendanceRecord = {
      id: mockAttendance.length + 1,
      employeeId,
      employeeName: emp ? `${emp.firstName} ${emp.lastName}` : 'Employee',
      employeeCode: emp?.employeeCode || 'EMP-1000',
      departmentName: emp?.departmentName || 'General',
      date: today,
      checkIn: '09:00 AM',
      checkOut: timeStr,
      workHours: 8.0,
      status: 'PRESENT',
      notes: notes || 'Standard clock out',
    };
    mockAttendance.unshift(newRecord);
    return newRecord;
  }
}

export async function getDashboardStats(): Promise<DashboardStats> {
  const employees = await getEmployees();
  const attendance = await getAttendanceRecords();

  const totalEmployees = employees.length;
  const activeEmployees = employees.filter((e) => e.status === 'ACTIVE' || e.status === 'PROBATION').length;
  const onLeaveEmployees = employees.filter((e) => e.status === 'ON_LEAVE').length;

  const todayStr = new Date().toISOString().split('T')[0];
  const todayAttendance = attendance.filter((a) => a.date === todayStr);
  const presentTodayCount = todayAttendance.filter((a) => a.status === 'PRESENT' || a.status === 'LATE').length;
  const todayAttendanceRate = totalEmployees > 0 ? Math.round((presentTodayCount / totalEmployees) * 100) : 0;

  const totalPayroll = employees.reduce((sum, e) => sum + (Number(e.salary) || 0), 0);

  const deptMap: Record<string, number> = {};
  employees.forEach((e) => {
    const dept = e.departmentName || 'Unassigned';
    deptMap[dept] = (deptMap[dept] || 0) + 1;
  });

  const colors = ['#6366f1', '#3b82f6', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6'];
  const departmentDistribution = Object.keys(deptMap).map((name, i) => ({
    name,
    count: deptMap[name],
    color: colors[i % colors.length],
  }));

  const attendanceTrends = [
    { day: 'Mon', present: 9, late: 1, absent: 0, onLeave: 1 },
    { day: 'Tue', present: 8, late: 2, absent: 0, onLeave: 1 },
    { day: 'Wed', present: 10, late: 0, absent: 0, onLeave: 1 },
    { day: 'Thu', present: 7, late: 2, absent: 1, onLeave: 1 },
    { day: 'Today', present: presentTodayCount, late: 2, absent: 0, onLeave: onLeaveEmployees },
  ];

  const recentActivities = [
    { id: 1, title: 'Employee Details Updated', desc: 'Employee records synchronized with database', time: '5 mins ago', type: 'status' },
    { id: 2, title: 'Attendance Logged', desc: 'Alexander Wright clocked in at 09:15 AM (Late)', time: '45 mins ago', type: 'clock' },
    { id: 3, title: 'New Designation Assigned', desc: 'Lucas Mendez assigned as Financial Analyst', time: '2 hours ago', type: 'role' },
    { id: 4, title: 'Monthly Report Generated', desc: 'Sophia Chen exported HR Attendance Summary', time: '4 hours ago', type: 'report' },
  ];

  return {
    totalEmployees,
    activeEmployees,
    onLeaveEmployees,
    presentTodayCount,
    todayAttendanceRate,
    totalPayroll,
    departmentDistribution,
    attendanceTrends,
    recentActivities,
  };
}
