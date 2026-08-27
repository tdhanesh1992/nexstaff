import { NextRequest, NextResponse } from 'next/server';
import { getEmployees, addEmployee } from '@/lib/db';
import { hasPermission } from '@/lib/permissions';
import { UserRole } from '@/types';

export async function GET() {
  try {
    const employees = await getEmployees();
    return NextResponse.json(employees);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to fetch employees' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const userRole = (req.headers.get('x-user-role') || 'ADMIN') as UserRole;

    // RBAC Security Check: Restrict Add Employee to Admin and HR roles
    if (!hasPermission(userRole, 'ADD_EMPLOYEE')) {
      return NextResponse.json(
        {
          error: `Permission Denied: User role '${userRole}' is not authorized to create employees. Required role: ADMIN or HR.`,
        },
        { status: 403 }
      );
    }

    if (!body.firstName || !body.lastName || !body.email) {
      return NextResponse.json({ error: 'First Name, Last Name, and Email are required.' }, { status: 400 });
    }

    const newEmployee = await addEmployee(body);
    return NextResponse.json(newEmployee, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to create employee' }, { status: 500 });
  }
}
