# 🚀 NexStaff - Enterprise Employee Management System (EMS)

> A modern, full-featured **Employee Management System** built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and a **Direct PostgreSQL Database Backend** (`pg` pool queries).

---

## 🌟 Key Features

### 🔐 1. Authentication & Role-Based Access Control (RBAC)
- **Login Screen as Default View**: System requires authentication before accessing the dashboard or management modules.
- **Roles & Permissions**:
  - 👑 **Admin**: Full system management (Create/Edit employees, update status, assign roles, manage departments).
  - 💼 **HR Lead**: Talent management, employee CRUD operations, attendance logging & reports.
  - 📊 **MD (Managing Director)**: Executive dashboard analytics, read-only roster, and high-level reports.
  - 👤 **Employee**: Self-service attendance clocking, status view, and personal attendance history.
- **Perspective Switcher**: Header bar includes a role dropdown allowing instant real-time testing of different user role perspectives.

---

### 📊 2. Executive Dashboard & Analytics
- **KPI Metrics Cards**: Real-time tracking of Total Workforce, Active Personnel, Daily Attendance Rate %, On-Leave Count, and Total Payroll.
- **Interactive Visualizations (Recharts)**:
  - **Weekly Attendance Trends**: Stacked bar chart (Present vs Late vs On Leave).
  - **Department Headcount**: Interactive donut chart.
- **Operational Audit Log**: Live audit feed displaying recent administrative activities.

---

### 👥 3. Employee Directory & Status Management
- **Search & Multi-Filter**: Filter personnel by search string, status (`ACTIVE`, `PROBATION`, `ON_LEAVE`, `INACTIVE`, `TERMINATED`), department, or role.
- **Add / Edit Employee Modal**: Full support for updating employee details (First Name, Last Name, Email, Phone, Salary, Department, Designation, Status, Join Date).
- **Employee Profile Page**: Detailed individual profile with contact info, status controls (Admin/HR guarded), and attendance logs.

---

### ⏰ 4. Attendance Kiosk & Clock-In Engine
- **Digital Clock Kiosk**: Interactive Clock-In / Clock-Out widget with live time counter and check-in notes.
- **Automatic Late Detection**: Check-ins past 9:15 AM are automatically flagged as `LATE`.
- **Attendance Log Grid**: Historical table tracking Date, Check-In, Check-Out, Total Work Hours, and Status.

---

### 🏢 5. Department & Role Hierarchy
- Business unit breakdown (Engineering, HR, Product & Design, Sales & Marketing, Finance & Operations).
- Job designations mapped to salary grades (e.g. `Grade E1`, `Grade T4`, `Grade M2`).

---

### 📄 6. Report Generator & CSV Exporter
- Pre-configured reports:
  1. **Monthly Employee Attendance Summary**
  2. **Master Employee Roster Report**
  3. **Department Payroll & Headcount Report**
- One-click **CSV Export** and formatted **Print Preview** stylesheet.

---

## 🔑 Default Login Credentials

| Role | Username / Email | Password | Access Privileges |
| :--- | :--- | :--- | :--- |
| **System Admin** | `admin` | `admin` | Full CRUD & System Controls |
| **HR Lead** | `sophia.chen@company.com` | `password` | Employee CRUD & Attendance |
| **Managing Director (MD)** | `victoria.sterling@company.com` | `password` | Executive Dashboard & Read-Only |
| **Staff Developer** | `alex.wright@company.com` | `password` | Clock-In / Clock-Out Self Service |

*Note: Demo login preset buttons are also available on the Login page for one-click access.*

---

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router, TypeScript)
- **Database & Query Engine**: PostgreSQL via direct `pg` connection pooling (No ORM, pure SQL queries)
- **Styling & UI**: Tailwind CSS, CSS Modules, Lucide React Icons
- **Charts & Data Visualization**: Recharts
- **Utility Libraries**: `clsx`, `tailwind-merge`

---

## 📁 Repository Structure

```
├── sql/
│   ├── schema.sql                 # DDL for PostgreSQL tables
│   ├── seed.sql                   # SQL seed dataset
│   └── seed-runner.ts             # Database migration & seeder script
├── src/
│   ├── app/
│   │   ├── layout.tsx             # Root layout with RoleProvider
│   │   ├── page.tsx               # Executive Dashboard
│   │   ├── login/page.tsx         # Login Page
│   │   ├── employees/
│   │   │   ├── page.tsx           # Directory Table
│   │   │   └── [id]/page.tsx      # Employee Profile
│   │   ├── attendance/page.tsx    # Attendance Kiosk
│   │   ├── roles/page.tsx         # Departments & Designations
│   │   ├── reports/page.tsx       # Report Generator
│   │   └── api/                   # Direct SQL API endpoints
│   ├── components/
│   │   ├── layout/                # Sidebar, Header
│   │   ├── dashboard/             # StatCard, AttendanceChart, DeptPieChart
│   │   ├── employees/             # EmployeeTable, EmployeeModal, StatusBadge
│   │   ├── attendance/            # ClockWidget, AttendanceTable
│   │   └── reports/               # ReportViewer
│   ├── lib/
│   │   ├── db.ts                  # PostgreSQL pg Pool query engine & fallback store
│   │   ├── permissions.ts         # RBAC permission rules
│   │   └── role-context.tsx       # Session state management
│   └── types/index.ts             # Shared TypeScript definitions
├── .env.local                     # PostgreSQL connection configuration
├── README.md
└── package.json
```

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js 18+ and `npm` installed.
- (Optional) PostgreSQL database instance running locally or on Neon / Supabase.

### 2. Installation
```bash
# Clone the repository
git clone https://github.com/your-username/nexstaff-ems.git
cd nexstaff-ems

# Install dependencies
npm install
```

### 3. Environment Setup
Create a `.env.local` file in the root directory:
```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/employee_db
NEXT_PUBLIC_APP_NAME="NexStaff Enterprise EMS"
```

### 4. (Optional) Initialize & Seed PostgreSQL Database
If you have a live PostgreSQL database running:
```bash
npx tsx sql/seed-runner.ts
```

### 5. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📦 Production Build

To verify and generate an optimized production bundle:
```bash
npm run build
npm run start
```

---

## 📜 License

This project is open source and available under the [MIT License](LICENSE).
