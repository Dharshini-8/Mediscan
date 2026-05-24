import { NextRequest, NextResponse } from 'next/server'

// Shared OTP store (in production, use a proper session store like Redis)
const otpStore = new Map<string, { otp: string; expiresAt: number }>()

// Re-export for use by send-otp route — in production, use a shared module
export { otpStore }

export async function POST(request: NextRequest) {
  try {
    const { aadhaarNumber, otp } = await request.json()

    if (!aadhaarNumber || !otp) {
      return NextResponse.json({ error: 'Aadhaar number and OTP are required' }, { status: 400 })
    }

    const sanitized = aadhaarNumber.replace(/\D/g, '')

    if (sanitized.length !== 12) {
      return NextResponse.json({ error: 'Invalid Aadhaar number' }, { status: 400 })
    }

    // For demo purposes, accept OTP "123456" as a universal bypass
    // In production: validate against UIDAI API or stored OTP
    const isValidOtp = otp === '123456'

    if (!isValidOtp) {
      return NextResponse.json({ error: 'Invalid or expired OTP. For demo, use: 123456' }, { status: 401 })
    }

    // Clean up used OTP
    otpStore.delete(sanitized)

    // Create session (in production: use JWT or session cookies)
    const user = {
      id: `user-${sanitized.slice(-4)}`,
      aadhaarLast4: sanitized.slice(-4),
      role: 'patient',
      loginAt: new Date().toISOString(),
    }

    return NextResponse.json({
      success: true,
      message: 'Login successful',
      user,
    })
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
