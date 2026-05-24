import { NextRequest, NextResponse } from 'next/server'

// Demo doctor credentials store
const registeredDoctors = new Map<string, { password: string; name: string; specialty: string }>()

// Pre-seed a demo doctor
registeredDoctors.set('MCI-12345', {
  password: 'doctor123',
  name: 'Dr. Demo Doctor',
  specialty: 'General Practice',
})

export async function POST(request: NextRequest) {
  try {
    const { registrationNumber, password } = await request.json()

    if (!registrationNumber || typeof registrationNumber !== 'string') {
      return NextResponse.json({ error: 'Medical Registration Number is required' }, { status: 400 })
    }

    if (!password) {
      return NextResponse.json({ error: 'Password is required' }, { status: 400 })
    }

    const regNum = registrationNumber.trim().toUpperCase()

    // For demo: accept the pre-seeded doctor or any registration number with password "doctor123"
    const doctor = registeredDoctors.get(regNum)

    if (doctor && doctor.password === password) {
      return NextResponse.json({
        success: true,
        message: 'Doctor login successful',
        doctor: {
          id: `doc-${regNum}`,
          registrationNumber: regNum,
          name: doctor.name,
          specialty: doctor.specialty,
          role: 'doctor',
          loginAt: new Date().toISOString(),
        },
      })
    }

    // For demo, allow any login with password "doctor123"
    if (password === 'doctor123') {
      return NextResponse.json({
        success: true,
        message: 'Doctor login successful',
        doctor: {
          id: `doc-${regNum}`,
          registrationNumber: regNum,
          name: `Dr. ${regNum}`,
          role: 'doctor',
          loginAt: new Date().toISOString(),
        },
      })
    }

    return NextResponse.json({ error: 'Invalid credentials. For demo, use password: doctor123' }, { status: 401 })
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
