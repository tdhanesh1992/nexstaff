import { NextResponse } from 'next/server';
import { getDepartments, getDesignations } from '@/lib/db';

export async function GET() {
  try {
    const departments = await getDepartments();
    const designations = await getDesignations();
    return NextResponse.json({ departments, designations });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to fetch departments' }, { status: 500 });
  }
}
