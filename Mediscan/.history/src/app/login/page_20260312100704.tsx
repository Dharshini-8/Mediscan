'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const LoginPage = () => {
  const router = useRouter()
  const [role, setRole] = useState<'patient' | 'doctor'>('patient')

  // ─── Patient State ───
  const [patientStep, setPatientStep] = useState<'aadhaar' | 'otp'>('aadhaar')
  const [aadhaarNumber, setAadhaarNumber] = useState('')
  const [patientOtp, setPatientOtp] = useState('')
  const [maskedAadhaar, setMaskedAadhaar] = useState('')

  // ─── Doctor State ───
  const [doctorData, setDoctorData] = useState({ registrationNumber: '', password: '' })

  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  // ─── Helpers ───
  const formatAadhaar = (v: string) => v.replace(/\D/g, '').slice(0, 12).replace(/(\d{4})(?=\d)/g, '$1 ')
  const validateAadhaar = (n: string) => n.length === 12 && !/^[01]/.test(n) && !/^(\d)\1{11}$/.test(n)
  const resetError = () => setError('')

  const switchRole = (r: 'patient' | 'doctor') => {
    setRole(r); resetError()
    setPatientStep('aadhaar'); setAadhaarNumber(''); setPatientOtp('')
    setDoctorData({ registrationNumber: '', password: '' })
  }

  // ─── Patient Handlers ───
  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault(); resetError()
    if (!validateAadhaar(aadhaarNumber)) { setError('Please enter a valid 12-digit Aadhaar number'); return }
    setIsLoading(true)
    try {
      const res = await fetch('/api/auth/user/send-otp', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ aadhaarNumber }) })
      const data = await res.json()
      if (res.ok) { setMaskedAadhaar(`XXXX XXXX ${aadhaarNumber.slice(-4)}`); setPatientStep('otp') }
      else { setError(data.error || 'Failed to send OTP.') }
    } catch { setError('Network error.') } finally { setIsLoading(false) }
  }

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault(); resetError()
    if (patientOtp.length !== 6) { setError('Please enter the 6-digit OTP'); return }
    setIsLoading(true)
    try {
      const res = await fetch('/api/auth/user/verify-otp', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ aadhaarNumber, otp: patientOtp }) })
      const data = await res.json()
      if (res.ok) { router.push('/dashboard') } else { setError(data.error || 'Invalid OTP.') }
    } catch { setError('Network error.') } finally { setIsLoading(false) }
  }

  // ─── Doctor Handler ───
  const handleDoctorLogin = async (e: React.FormEvent) => {
    e.preventDefault(); resetError()
    if (!doctorData.registrationNumber.trim()) { setError('Please enter your Medical Registration Number'); return }
    if (!doctorData.password) { setError('Please enter your password'); return }
    setIsLoading(true)
    try {
      const res = await fetch('/api/auth/doctor/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(doctorData) })
      const data = await res.json()
      if (res.ok) { router.push('/dashboard') } else { setError(data.error || 'Invalid credentials.') }
    } catch { setError('Network error.') } finally { setIsLoading(false) }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <Header />
      <main className="flex items-center justify-center px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-md w-full space-y-6">
          {/* Title */}
          <div className="text-center">
            <div className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center mb-4 ${role === 'patient' ? 'bg-primary-100' : 'bg-purple-100'}`}>
              <svg className={`w-8 h-8 ${role === 'patient' ? 'text-primary-600' : 'text-purple-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-1">Sign in to mediScan</h2>
            <p className="text-gray-600">Access your healthcare dashboard securely</p>
          </div>

          {/* Role Tabs */}
          <div className="bg-gray-100 rounded-xl p-1 flex">
            <button onClick={() => switchRole('patient')}
              className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${role === 'patient' ? 'bg-white shadow text-primary-700' : 'text-gray-500 hover:text-gray-700'}`}>
              🧑 Patient (Aadhaar)
            </button>
            <button onClick={() => switchRole('doctor')}
              className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${role === 'doctor' ? 'bg-white shadow text-purple-700' : 'text-gray-500 hover:text-gray-700'}`}>
              🩺 Doctor (NMC/SMC)
            </button>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">

            {/* ═══════════════ PATIENT LOGIN ═══════════════ */}
            {role === 'patient' && (
              <>
                <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6">
                  <div className="flex items-start">
                    <svg className="w-5 h-5 text-orange-500 mt-0.5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    <div>
                      <p className="text-sm font-medium text-orange-800">Aadhaar Verified Login</p>
                      <p className="text-xs text-orange-600 mt-1">OTP-based verification prevents unauthorized access and ensures patient safety.</p>
                    </div>
                  </div>
                </div>

                {patientStep === 'aadhaar' ? (
                  <form onSubmit={handleSendOtp} className="space-y-6">
                    <div>
                      <label htmlFor="aadhaar" className="block text-sm font-medium text-gray-700 mb-2">Aadhaar Number</label>
                      <div className="relative">
                        <input id="aadhaar" type="text" inputMode="numeric" required
                          value={formatAadhaar(aadhaarNumber)}
                          onChange={e => { setAadhaarNumber(e.target.value.replace(/\D/g, '').slice(0, 12)); resetError() }}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-lg tracking-widest font-mono"
                          placeholder="XXXX XXXX XXXX" maxLength={14} />
                        <div className="absolute right-3 top-1/2 -translate-y-1/2">
                          <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
                          </svg>
                        </div>
                      </div>
                      <p className="mt-1 text-xs text-gray-500">Enter your 12-digit Aadhaar number linked to your mobile</p>
                    </div>

                    {error && <div className="bg-red-50 border border-red-200 rounded-lg p-3"><p className="text-sm text-red-600">{error}</p></div>}

                    <button type="submit" disabled={isLoading || aadhaarNumber.length !== 12}
                      className="w-full flex justify-center py-3 px-4 rounded-lg text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors">
                      {isLoading ? <span className="flex items-center"><span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />Sending OTP...</span> : 'Send OTP'}
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleVerifyOtp} className="space-y-6">
                    <div className="text-center mb-4">
                      <div className="inline-flex items-center bg-gray-100 rounded-full px-4 py-2">
                        <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        <span className="text-sm text-gray-700">OTP sent to Aadhaar: <span className="font-mono font-medium">{maskedAadhaar}</span></span>
                      </div>
                    </div>
                    <div>
                      <label htmlFor="otp" className="block text-sm font-medium text-gray-700 mb-2">Enter OTP</label>
                      <input id="otp" type="text" inputMode="numeric" required value={patientOtp}
                        onChange={e => { setPatientOtp(e.target.value.replace(/\D/g, '').slice(0, 6)); resetError() }}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg text-center text-2xl tracking-[0.5em] font-mono focus:ring-2 focus:ring-primary-500"
                        placeholder="------" maxLength={6} />
                      <p className="mt-2 text-xs text-gray-500 text-center">Enter the 6-digit OTP sent to your Aadhaar-linked mobile</p>
                    </div>

                    {error && <div className="bg-red-50 border border-red-200 rounded-lg p-3"><p className="text-sm text-red-600">{error}</p></div>}

                    <button type="submit" disabled={isLoading || patientOtp.length !== 6}
                      className="w-full flex justify-center py-3 px-4 rounded-lg text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors">
                      {isLoading ? <span className="flex items-center"><span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />Verifying...</span> : 'Verify & Login'}
                    </button>
                    <button type="button" onClick={() => { setPatientStep('aadhaar'); setPatientOtp(''); resetError() }}
                      className="w-full text-sm text-primary-600 hover:text-primary-500 font-medium">← Change Aadhaar Number</button>
                  </form>
                )}
              </>
            )}

            {/* ═══════════════ DOCTOR LOGIN ═══════════════ */}
            {role === 'doctor' && (
              <>
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-6">
                  <div className="flex items-start">
                    <svg className="w-5 h-5 text-purple-500 mt-0.5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    <div>
                      <p className="text-sm font-medium text-purple-800">Verified Doctor Access</p>
                      <p className="text-xs text-purple-600 mt-1">Login with your NMC/State Medical Council Registration Number.</p>
                    </div>
                  </div>
                </div>

                <form onSubmit={handleDoctorLogin} className="space-y-6">
                  <div>
                    <label htmlFor="regNum" className="block text-sm font-medium text-gray-700 mb-2">Medical Registration Number</label>
                    <div className="relative">
                      <input id="regNum" type="text" required value={doctorData.registrationNumber}
                        onChange={e => { setDoctorData(d => ({ ...d, registrationNumber: e.target.value })); resetError() }}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                        placeholder="e.g., MCI-12345 or KMC/2020/12345" />
                      <div className="absolute right-3 top-1/2 -translate-y-1/2">
                        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                        </svg>
                      </div>
                    </div>
                    <p className="mt-1 text-xs text-gray-500">Your registration number from NMC or State Medical Council</p>
                  </div>

                  <div>
                    <label htmlFor="docPass" className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                    <input id="docPass" type="password" required value={doctorData.password}
                      onChange={e => { setDoctorData(d => ({ ...d, password: e.target.value })); resetError() }}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      placeholder="Enter your password" />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <input id="remember-doc" type="checkbox" className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded" />
                      <label htmlFor="remember-doc" className="ml-2 block text-sm text-gray-700">Remember me</label>
                    </div>
                  </div>

                  {error && <div className="bg-red-50 border border-red-200 rounded-lg p-3"><p className="text-sm text-red-600">{error}</p></div>}

                  <button type="submit" disabled={isLoading}
                    className="w-full flex justify-center py-3 px-4 rounded-lg text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors">
                    {isLoading ? <span className="flex items-center"><span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />Signing in...</span> : 'Sign in as Doctor'}
                  </button>
                </form>
              </>
            )}

            {/* Bottom Link */}
            <div className="mt-6 pt-6 border-t border-gray-200 text-center">
              <p className="text-sm text-gray-600">
                Don&apos;t have an account?{' '}
                <Link href="/signup" className="font-medium text-primary-600 hover:text-primary-500">Sign up for free</Link>
              </p>
            </div>
          </div>

          {/* Security Info */}
          <div className="text-center">
            <div className="inline-flex items-center text-xs text-gray-500">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              Your data is encrypted and securely handled
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default LoginPage