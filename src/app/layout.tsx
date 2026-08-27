'use client';

import { usePathname } from 'next/navigation';
import './globals.css';
import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import { RoleProvider, useUserRole } from '@/lib/role-context';
import LoginPage from './login/page';

function ShellContent({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, currentRole, setCurrentRole } = useUserRole();
  const pathname = usePathname();

  // If on login route or not authenticated, render Login Screen as the default screen!
  if (!isAuthenticated || pathname === '/login') {
    return <LoginPage />;
  }

  return (
    <div className="bg-slate-950 text-slate-100 flex min-h-screen antialiased selection:bg-brand-500 selection:text-white">
      {/* Navigation Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Shell Header with Role Switcher */}
        <Header currentRole={currentRole} onRoleChange={setCurrentRole} />

        {/* Page Content Container */}
        <main className="flex-1 p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-8">
          {children}
        </main>
      </div>
    </div>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <title>NexStaff Enterprise Employee Management System</title>
        <meta name="description" content="Enterprise EMS powered by Next.js & PostgreSQL" />
      </head>
      <body>
        <RoleProvider>
          <ShellContent>{children}</ShellContent>
        </RoleProvider>
      </body>
    </html>
  );
}
