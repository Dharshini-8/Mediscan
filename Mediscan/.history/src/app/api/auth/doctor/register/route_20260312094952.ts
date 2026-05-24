import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { fullName, registrationNumber, council, specialty, qualification, email, password } = body

    if (!fullName || typeof fullName !== 'string' || !fullName.trim()) {
      return NextResponse.json({ error: 'Full name is required' }, { status: 400 })
    }

    if (!registrationNumber || typeof registrationNumber !== 'string' || !registrationNumber.trim()) {
      return NextResponse.json({ error: 'Medical Registration Number is required' }, { status: 400 })
    }

    if (!council) {
      return NextResponse.json({ error: 'Medical Council is required' }, { status: 400 })
    }

    if (!specialty) {
      return NextResponse.json({ error: 'Specialty is required' }, { status: 400 })
    }

    if (!qualification || typeof qualification !== 'string' || !qualification.trim()) {
      return NextResponse.json({ error: 'Qualification is required' }, { status: 400 })
    }

    if (!email || typeof email !== 'string' || !email.includes('@')) {
      return NextResponse.json({ error: 'Valid email is required' }, { status: 400 })
    }

    if (!password || typeof password !== 'string' || password.length < 8) {
      return NextResponse.json({ error: 'Password must be at least 8 characters' }, { status: 400 })
    }

    // In production: verify registration number against NMC/SMC API
    // In production: hash password before storing
    // In production: check for duplicate registration

    const doctor = {
      id: `doc-${Date.now()}`,
      fullName: fullName.trim(),
      registrationNumber: registrationNumber.trim().toUpperCase(),
      council,
      specialty,
      qualification: qualification.trim(),
      email: email.trim().toLowerCase(),
      status: 'pending_verification',
      registeredAt: new Date().toISOString(),
    }

    console.log('[Demo] Doctor registered:', doctor)

    return NextResponse.json({
      success: true,
      message: 'Registration successful. Your account is pending NMC/SMC verification.',
      doctor: {
        id: doctor.id,
        name: doctor.fullName,
        registrationNumber: doctor.registrationNumber,
        status: doctor.status,
      },
    })
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
