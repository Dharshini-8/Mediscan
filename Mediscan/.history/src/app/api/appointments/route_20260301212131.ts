import { NextResponse } from 'next/server'
import { appointments, doctors } from '@/lib/database'

export async function GET() {
  return NextResponse.json({
    success: true,
    data: appointments,
    total: appointments.length
  })
}

export async function POST(request: Request) {
  const body = await request.json()
  const { doctorId, date, time, type, notes } = body

  const doctor = doctors.find(d => d.id === doctorId)
  if (!doctor) {
    return NextResponse.json({ success: false, error: 'Doctor not found' }, { status: 404 })
  }

  const newAppointment = {
    id: `apt-${String(appointments.length + 1).padStart(3, '0')}`,
    patientId: 'pat-001',
    doctorId,
    doctorName: doctor.name,
    specialty: doctor.specialty,
    date,
    time,
    status: 'upcoming' as const,
    type: type || 'in-person',
    notes: notes || '',
  }

  appointments.push(newAppointment)

  return NextResponse.json({ success: true, data: newAppointment }, { status: 201 })
}
