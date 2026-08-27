-- Seed initial data for Employee Management System

-- 1. Departments
INSERT INTO departments (id, name, code, description) VALUES
(1, 'Executive Board', 'EXEC', 'C-Suite and Executive Leadership'),
(2, 'Engineering & Tech', 'ENG', 'Software Engineering, DevOps, and Infrastructure'),
(3, 'Human Resources', 'HR', 'Talent Acquisition, People Operations, and Compliance'),
(4, 'Product & Design', 'PROD', 'Product Strategy, UX/UI Design, and Research'),
(5, 'Sales & Marketing', 'MKT', 'Revenue Generation, Enterprise Sales, and Brand Marketing'),
(6, 'Finance & Operations', 'FIN', 'Financial Planning, Accounting, and Office Management')
ON CONFLICT (id) DO NOTHING;

-- 2. Designations
INSERT INTO designations (id, title, department_id, salary_grade) VALUES
(1, 'Managing Director', 1, 'Grade E1'),
(2, 'VP of Engineering', 2, 'Grade E2'),
(3, 'Senior Fullstack Engineer', 2, 'Grade T4'),
(4, 'Frontend Developer', 2, 'Grade T2'),
(5, 'Head of Human Resources', 3, 'Grade M2'),
(6, 'HR Operations Specialist', 3, 'Grade M1'),
(7, 'Lead Product Designer', 4, 'Grade P3'),
(8, 'Product Manager', 4, 'Grade P2'),
(9, 'Sales Manager', 5, 'Grade S3'),
(10, 'Senior Marketing Analyst', 5, 'Grade S2'),
(11, 'Chief Financial Officer', 6, 'Grade E2'),
(12, 'Financial Analyst', 6, 'Grade F2')
ON CONFLICT (id) DO NOTHING;

-- 3. Employees
INSERT INTO employees (id, employee_code, first_name, last_name, email, phone, department_id, designation_id, salary, status, join_date, avatar) VALUES
(1, 'EMP-1001', 'Victoria', 'Sterling', 'victoria.sterling@company.com', '+1 (555) 019-2831', 1, 1, 240000.00, 'ACTIVE', '2020-01-15', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150'),
(2, 'EMP-1002', 'Marcus', 'Vance', 'marcus.vance@company.com', '+1 (555) 014-9921', 2, 2, 195000.00, 'ACTIVE', '2021-03-10', 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150'),
(3, 'EMP-1003', 'Sophia', 'Chen', 'sophia.chen@company.com', '+1 (555) 012-7782', 3, 5, 160000.00, 'ACTIVE', '2021-06-01', 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150'),
(4, 'EMP-1004', 'Alexander', 'Wright', 'alex.wright@company.com', '+1 (555) 018-4429', 2, 3, 145000.00, 'ACTIVE', '2022-02-14', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'),
(5, 'EMP-1005', 'Elena', 'Rostova', 'elena.rostova@company.com', '+1 (555) 015-3390', 4, 7, 135000.00, 'ACTIVE', '2022-05-20', 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150'),
(6, 'EMP-1006', 'David', 'Kowalski', 'david.k@company.com', '+1 (555) 011-8843', 3, 6, 95000.00, 'ACTIVE', '2022-09-01', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150'),
(7, 'EMP-1007', 'Aisha', 'Patel', 'aisha.patel@company.com', '+1 (555) 016-5512', 2, 4, 110000.00, 'ACTIVE', '2023-01-10', 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150'),
(8, 'EMP-1008', 'James', 'O''Connor', 'james.oc@company.com', '+1 (555) 013-6623', 5, 9, 130000.00, 'ACTIVE', '2023-04-03', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150'),
(9, 'EMP-1009', 'Maya', 'Lin', 'maya.lin@company.com', '+1 (555) 017-9930', 4, 8, 125000.00, 'ON_LEAVE', '2023-07-15', 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150'),
(10, 'EMP-1010', 'Lucas', 'Mendez', 'lucas.mendez@company.com', '+1 (555) 019-1122', 6, 12, 105000.00, 'PROBATION', '2024-02-01', 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150')
ON CONFLICT (id) DO NOTHING;

-- 4. RBAC Users & Passwords
-- Admin User: username = 'admin', password = 'admin'
-- Other Users: username = email, password = 'password'
INSERT INTO users (id, name, username, email, password, role, employee_id, avatar) VALUES
(1, 'System Administrator', 'admin', 'admin@company.com', 'admin', 'ADMIN', 2, 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150'),
(2, 'Victoria Sterling (MD)', 'victoria.sterling@company.com', 'victoria.sterling@company.com', 'password', 'MD', 1, 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150'),
(3, 'Sophia Chen (HR Lead)', 'sophia.chen@company.com', 'sophia.chen@company.com', 'password', 'HR', 3, 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150'),
(4, 'Marcus Vance (VP Eng)', 'marcus.vance@company.com', 'marcus.vance@company.com', 'password', 'ADMIN', 2, 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150'),
(5, 'Alexander Wright (Dev)', 'alex.wright@company.com', 'alex.wright@company.com', 'password', 'EMPLOYEE', 4, 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150')
ON CONFLICT (id) DO NOTHING;

-- 5. Recent Attendance Logs
INSERT INTO attendance (employee_id, date, check_in, check_out, work_hours, status, notes) VALUES
(1, CURRENT_DATE, '08:45 AM', '05:30 PM', 8.75, 'PRESENT', 'Executive board sync'),
(2, CURRENT_DATE, '09:00 AM', '06:15 PM', 9.25, 'PRESENT', 'System architecture review'),
(3, CURRENT_DATE, '08:50 AM', '05:00 PM', 8.16, 'PRESENT', 'Interviews & HR processing'),
(4, CURRENT_DATE, '09:15 AM', '06:00 PM', 8.75, 'LATE', 'Traffic delay'),
(5, CURRENT_DATE, '08:55 AM', '05:30 PM', 8.58, 'PRESENT', 'Sprint design planning'),
(6, CURRENT_DATE, '09:00 AM', '05:00 PM', 8.00, 'PRESENT', 'Payroll processing'),
(7, CURRENT_DATE, '08:40 AM', '05:45 PM', 9.08, 'PRESENT', 'Feature implementation'),
(8, CURRENT_DATE, '09:05 AM', '06:00 PM', 8.91, 'PRESENT', 'Client demo meeting'),
(9, CURRENT_DATE, NULL, NULL, 0.00, 'ON_LEAVE', 'Annual medical leave'),
(10, CURRENT_DATE, '09:30 AM', '05:30 PM', 8.00, 'LATE', 'First week probation review')
ON CONFLICT DO NOTHING;

-- Reset Sequences if needed
SELECT setval('departments_id_seq', (SELECT MAX(id) FROM departments));
SELECT setval('designations_id_seq', (SELECT MAX(id) FROM designations));
SELECT setval('employees_id_seq', (SELECT MAX(id) FROM employees));
SELECT setval('users_id_seq', (SELECT MAX(id) FROM users));
