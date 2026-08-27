import { NextRequest, NextResponse } from 'next/server';
import { getEmployeeById, updateEmployee } from '@/lib/db';
import { hasPermission } from '@/lib/permissions';
import { UserRole } from '@/types';

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = parseInt(params.id);
    const employee = await getEmployeeById(id);

    if (!employee) {
      return NextResponse.json({ error: 'Employee not found' }, { status: 404 });
    }

    return NextResponse.json(employee);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to fetch employee' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = parseInt(params.id);
    const body = await req.json();
    const userRole = (req.headers.get('x-user-role') || 'ADMIN') as UserRole;

    // Check if trying to update status or designation
    if (body.status && !hasPermission(userRole, 'CHANGE_EMPLOYEE_STATUS')) {
      return NextResponse.json(
        { error: `Permission Denied: User role '${userRole}' cannot change employee status.` },
        { status: 403 }
      );
    }

    if (body.designationId && !hasPermission(userRole, 'ASSIGN_DESIGNATION')) {
      return NextResponse.json(
        { error: `Permission Denied: User role '${userRole}' cannot reassign employee designation.` },
        { status: 403 }
      );
    }

    const updated = await updateEmployee(id, body);
    if (!updated) {
      return NextResponse.json({ error: 'Employee not found' }, { status: 404 });
    }

    return NextResponse.json(updated);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to update employee' }, { status: 500 });
  }
}
