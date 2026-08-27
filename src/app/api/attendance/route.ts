import { NextRequest, NextResponse } from 'next/server';
import { getAttendanceRecords, recordAttendance } from '@/lib/db';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const date = searchParams.get('date') || undefined;
    const records = await getAttendanceRecords(date);
    return NextResponse.json(records);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to fetch attendance' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { employeeId, type, notes } = body;

    if (!employeeId || !type) {
      return NextResponse.json({ error: 'employeeId and type (CLOCK_IN or CLOCK_OUT) are required.' }, { status: 400 });
    }

    const record = await recordAttendance(Number(employeeId), type, notes);
    return NextResponse.json(record);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to record attendance' }, { status: 500 });
  }
}
