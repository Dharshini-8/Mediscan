'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const SignupPage = () => {
  const router = useRouter()
  const [role, setRole] = useState<'patient' | 'doctor'>('patient')

  // ─── Patient State ───
  const [patientStep, setPatientStep] = useState<'details' | 'otp' | 'success'>('details')
  const [patientData, setPatientData] = useState({
    firstName: '', lastName: '', aadhaarNumber: '', dateOfBirth: '', gender: '',
    phone: '', email: '', bloodGroup: '', emergencyContactName: '', emergencyContactPhone: '',
  })
  const [patientOtp, setPatientOtp] = useState('')

  // ─── Doctor State ───
  const [doctorStep, setDoctorStep] = useState<'details' | 'credentials' | 'success'>('details')
  const [doctorData, setDoctorData] = useState({
    fullName: '', registrationNumber: '', council: '', specialty: '', qualification: '',
    yearOfRegistration: '', hospital: '', experience: '', phone: '', email: '',
    password: '', confirmPassword: '', consultationFee: '', languages: '', bio: '',
  })

  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [acceptTerms, setAcceptTerms] = useState(false)

  // ─── Helpers ───
  const formatAadhaar = (v: string) => v.replace(/\D/g, '').slice(0, 12).replace(/(\d{4})(?=\d)/g, '$1 ')
  const validateAadhaar = (n: string) => n.length === 12 && !/^[01]/.test(n) && !/^(\d)\1{11}$/.test(n)

  const resetError = () => setError('')

  const handlePatientChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setPatientData(d => ({ ...d, [name]: name === 'aadhaarNumber' ? value.replace(/\D/g, '').slice(0, 12) : value }))
    resetError()
  }

  const handleDoctorChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setDoctorData(d => ({ ...d, [e.target.name]: e.target.value }))
    resetError()
  }

  // ─── Patient Handlers ───
  const handlePatientSendOtp = async (e: React.FormEvent) => {
    e.preventDefault(); resetError()
    if (!patientData.firstName || !patientData.lastName) { setError('Please enter your full name'); return }
    if (!validateAadhaar(patientData.aadhaarNumber)) { setError('Please enter a valid 12-digit Aadhaar number'); return }
    if (!patientData.dateOfBirth) { setError('Please enter your date of birth'); return }
    if (!acceptTerms) { setError('Please accept the terms and conditions'); return }
    setIsLoading(true)
    try {
      const res = await fetch('/api/auth/user/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(patientData) })
      const data = await res.json()
      if (res.ok) { setPatientStep('otp') } else { setError(data.error || 'Registration failed.') }
    } catch { setError('Network error.') } finally { setIsLoading(false) }
  }

  const handlePatientVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault(); resetError()
    if (patientOtp.length !== 6) { setError('Please enter the 6-digit OTP'); return }
    setIsLoading(true)
    try {
      const res = await fetch('/api/auth/user/verify-otp', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ aadhaarNumber: patientData.aadhaarNumber, otp: patientOtp }) })
      const data = await res.json()
      if (res.ok) { setPatientStep('success'); setTimeout(() => router.push('/login'), 3000) } else { setError(data.error || 'Invalid OTP.') }
    } catch { setError('Network error.') } finally { setIsLoading(false) }
  }

  // ─── Doctor Handlers ───
  const handleDoctorDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault(); resetError()
    if (!doctorData.fullName.trim()) { setError('Please enter your full name'); return }
    if (!doctorData.registrationNumber.trim()) { setError('Please enter your Medical Registration Number'); return }
    if (!doctorData.council) { setError('Please select your Medical Council'); return }
    if (!doctorData.specialty) { setError('Please select your specialty'); return }
    if (!doctorData.qualification.trim()) { setError('Please enter your qualification'); return }
    setDoctorStep('credentials')
  }

  const handleDoctorSignup = async (e: React.FormEvent) => {
    e.preventDefault(); resetError()
    if (!doctorData.email.trim()) { setError('Please enter your email'); return }
    if (!doctorData.password || doctorData.password.length < 8) { setError('Password must be at least 8 characters'); return }
    if (doctorData.password !== doctorData.confirmPassword) { setError('Passwords do not match'); return }
    if (!acceptTerms) { setError('Please accept the terms and conditions'); return }
    setIsLoading(true)
    try {
      const res = await fetch('/api/auth/doctor/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(doctorData) })
      const data = await res.json()
      if (res.ok) { setDoctorStep('success'); setTimeout(() => router.push('/login'), 3000) } else { setError(data.error || 'Registration failed.') }
    } catch { setError('Network error.') } finally { setIsLoading(false) }
  }

  const switchRole = (r: 'patient' | 'doctor') => {
    setRole(r); setError(''); setAcceptTerms(false)
    setPatientStep('details'); setPatientOtp('')
    setDoctorStep('details')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <Header />
      <main className="flex items-center justify-center px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-lg w-full space-y-6">
          {/* Title */}
          <div className="text-center">
            <div className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center mb-4 ${role === 'patient' ? 'bg-primary-100' : 'bg-purple-100'}`}>
              <svg className={`w-8 h-8 ${role === 'patient' ? 'text-primary-600' : 'text-purple-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-1">Join mediScan</h2>
            <p className="text-gray-600">Create your account to get started</p>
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

            {/* ═══════════════ PATIENT SIGNUP ═══════════════ */}
            {role === 'patient' && patientStep === 'details' && (
              <form onSubmit={handlePatientSendOtp} className="space-y-5">
                <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
                  <div className="flex items-center">
                    <svg className="w-5 h-5 text-orange-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                    <p className="text-xs text-orange-700">Aadhaar verification ensures only genuine users can access the platform</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="p-firstName" className="block text-sm font-medium text-gray-700 mb-1">First Name *</label>
                    <input id="p-firstName" name="firstName" type="text" required value={patientData.firstName} onChange={handlePatientChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500" placeholder="First name" />
                  </div>
                  <div>
                    <label htmlFor="p-lastName" className="block text-sm font-medium text-gray-700 mb-1">Last Name *</label>
                    <input id="p-lastName" name="lastName" type="text" required value={patientData.lastName} onChange={handlePatientChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500" placeholder="Last name" />
                  </div>
                </div>

                <div>
                  <label htmlFor="p-aadhaar" className="block text-sm font-medium text-gray-700 mb-1">Aadhaar Number *</label>
                  <input id="p-aadhaar" name="aadhaarNumber" type="text" inputMode="numeric" required
                    value={formatAadhaar(patientData.aadhaarNumber)} onChange={handlePatientChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 font-mono tracking-widest"
                    placeholder="XXXX XXXX XXXX" maxLength={14} />
                  <p className="mt-1 text-xs text-gray-500">Your 12-digit Aadhaar number for identity verification</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="p-dob" className="block text-sm font-medium text-gray-700 mb-1">Date of Birth *</label>
                    <input id="p-dob" name="dateOfBirth" type="date" required value={patientData.dateOfBirth} onChange={handlePatientChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500" />
                  </div>
                  <div>
                    <label htmlFor="p-gender" className="block text-sm font-medium text-gray-700 mb-1">Gender *</label>
                    <select id="p-gender" name="gender" required value={patientData.gender} onChange={handlePatientChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
                      <option value="">Select</option>
                      <option value="male">Male</option><option value="female">Female</option><option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="p-phone" className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                    <input id="p-phone" name="phone" type="tel" value={patientData.phone} onChange={handlePatientChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500" placeholder="+91 XXXXXXXXXX" />
                  </div>
                  <div>
                    <label htmlFor="p-email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input id="p-email" name="email" type="email" value={patientData.email} onChange={handlePatientChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500" placeholder="you@email.com" />
                  </div>
                </div>

                <div>
                  <label htmlFor="p-blood" className="block text-sm font-medium text-gray-700 mb-1">Blood Group</label>
                  <select id="p-blood" name="bloodGroup" value={patientData.bloodGroup} onChange={handlePatientChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
                    <option value="">Select</option>
                    <option value="A+">A+</option><option value="A-">A-</option><option value="B+">B+</option><option value="B-">B-</option>
                    <option value="AB+">AB+</option><option value="AB-">AB-</option><option value="O+">O+</option><option value="O-">O-</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="p-ecn" className="block text-sm font-medium text-gray-700 mb-1">Emergency Contact</label>
                    <input id="p-ecn" name="emergencyContactName" type="text" value={patientData.emergencyContactName} onChange={handlePatientChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500" placeholder="Contact name" />
                  </div>
                  <div>
                    <label htmlFor="p-ecp" className="block text-sm font-medium text-gray-700 mb-1">Emergency Phone</label>
                    <input id="p-ecp" name="emergencyContactPhone" type="tel" value={patientData.emergencyContactPhone} onChange={handlePatientChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500" placeholder="+91 XXXXXXXXXX" />
                  </div>
                </div>

                <div className="flex items-start">
                  <input id="p-terms" type="checkbox" checked={acceptTerms} onChange={e => setAcceptTerms(e.target.checked)}
                    className="h-4 w-4 mt-0.5 text-primary-600 focus:ring-primary-500 border-gray-300 rounded" />
                  <label htmlFor="p-terms" className="ml-2 block text-sm text-gray-700">
                    I agree to the <Link href="/terms" className="text-primary-600 hover:text-primary-500">Terms</Link>,{' '}
                    <Link href="/privacy" className="text-primary-600 hover:text-primary-500">Privacy Policy</Link>, and Aadhaar verification
                  </label>
                </div>

                {error && <div className="bg-red-50 border border-red-200 rounded-lg p-3"><p className="text-sm text-red-600">{error}</p></div>}

                <button type="submit" disabled={isLoading}
                  className="w-full flex justify-center py-3 px-4 rounded-lg text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors">
                  {isLoading ? <span className="flex items-center"><span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />Sending OTP...</span> : 'Register & Send OTP'}
                </button>
              </form>
            )}

            {role === 'patient' && patientStep === 'otp' && (
              <form onSubmit={handlePatientVerifyOtp} className="space-y-6">
                <div className="text-center mb-4">
                  <div className="inline-flex items-center bg-gray-100 rounded-full px-4 py-2">
                    <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    <span className="text-sm text-gray-700">OTP sent to Aadhaar: <span className="font-mono font-medium">XXXX XXXX {patientData.aadhaarNumber.slice(-4)}</span></span>
                  </div>
                </div>
                <div>
                  <label htmlFor="p-otp" className="block text-sm font-medium text-gray-700 mb-2">Enter OTP</label>
                  <input id="p-otp" type="text" inputMode="numeric" required value={patientOtp}
                    onChange={e => { setPatientOtp(e.target.value.replace(/\D/g, '').slice(0, 6)); resetError() }}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg text-center text-2xl tracking-[0.5em] font-mono focus:ring-2 focus:ring-primary-500"
                    placeholder="------" maxLength={6} />
                  <p className="mt-2 text-xs text-gray-500 text-center">Enter the 6-digit OTP sent to your Aadhaar-linked mobile</p>
                </div>
                {error && <div className="bg-red-50 border border-red-200 rounded-lg p-3"><p className="text-sm text-red-600">{error}</p></div>}
                <button type="submit" disabled={isLoading || patientOtp.length !== 6}
                  className="w-full flex justify-center py-3 px-4 rounded-lg text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors">
                  {isLoading ? <span className="flex items-center"><span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />Verifying...</span> : 'Verify & Complete'}
                </button>
                <button type="button" onClick={() => { setPatientStep('details'); setPatientOtp(''); resetError() }}
                  className="w-full text-sm text-primary-600 hover:text-primary-500 font-medium">← Back</button>
              </form>
            )}

            {role === 'patient' && patientStep === 'success' && (
              <div className="text-center py-8">
                <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Registration Successful!</h3>
                <p className="text-gray-600 mb-4">Your Aadhaar has been verified. Redirecting to login...</p>
                <div className="animate-pulse text-primary-600 text-sm">Redirecting...</div>
              </div>
            )}

            {/* ═══════════════ DOCTOR SIGNUP ═══════════════ */}
            {role === 'doctor' && doctorStep === 'details' && (
              <form onSubmit={handleDoctorDetailsSubmit} className="space-y-5">
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
                  <div className="flex items-center">
                    <svg className="w-5 h-5 text-purple-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                    <p className="text-xs text-purple-700">Your registration number will be verified against NMC/State Medical Council records</p>
                  </div>
                </div>

                <div>
                  <label htmlFor="d-name" className="block text-sm font-medium text-gray-700 mb-1">Full Name (as per MCI) *</label>
                  <input id="d-name" name="fullName" type="text" required value={doctorData.fullName} onChange={handleDoctorChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500" placeholder="Dr. Full Name" />
                </div>

                <div>
                  <label htmlFor="d-reg" className="block text-sm font-medium text-gray-700 mb-1">Medical Registration Number *</label>
                  <input id="d-reg" name="registrationNumber" type="text" required value={doctorData.registrationNumber} onChange={handleDoctorChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500" placeholder="e.g., MCI-12345" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="d-council" className="block text-sm font-medium text-gray-700 mb-1">Medical Council *</label>
                    <select id="d-council" name="council" required value={doctorData.council} onChange={handleDoctorChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500">
                      <option value="">Select</option>
                      <option value="NMC">NMC (National)</option><option value="APMC">Andhra Pradesh MC</option>
                      <option value="TNMC">Tamil Nadu MC</option><option value="KMC">Karnataka MC</option>
                      <option value="KPMC">Kerala MC</option><option value="MMC">Maharashtra MC</option>
                      <option value="DMC">Delhi MC</option><option value="UPMC">Uttar Pradesh MC</option>
                      <option value="WB">West Bengal MC</option><option value="OTHER">Other State MC</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="d-year" className="block text-sm font-medium text-gray-700 mb-1">Year of Registration</label>
                    <input id="d-year" name="yearOfRegistration" type="number" min="1950" max="2026" value={doctorData.yearOfRegistration} onChange={handleDoctorChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500" placeholder="e.g., 2015" />
                  </div>
                </div>

                <div>
                  <label htmlFor="d-spec" className="block text-sm font-medium text-gray-700 mb-1">Specialty *</label>
                  <select id="d-spec" name="specialty" required value={doctorData.specialty} onChange={handleDoctorChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500">
                    <option value="">Select Specialty</option>
                    <option value="General Practice">General Practice</option><option value="Cardiology">Cardiology</option>
                    <option value="Dermatology">Dermatology</option><option value="Endocrinology">Endocrinology</option>
                    <option value="Gastroenterology">Gastroenterology</option><option value="Neurology">Neurology</option>
                    <option value="Oncology">Oncology</option><option value="Ophthalmology">Ophthalmology</option>
                    <option value="Orthopedics">Orthopedics</option><option value="Pediatrics">Pediatrics</option>
                    <option value="Psychiatry">Psychiatry</option><option value="Pulmonology">Pulmonology</option>
                    <option value="Surgery">Surgery</option><option value="Urology">Urology</option><option value="Other">Other</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="d-qual" className="block text-sm font-medium text-gray-700 mb-1">Qualification *</label>
                    <input id="d-qual" name="qualification" type="text" required value={doctorData.qualification} onChange={handleDoctorChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500" placeholder="e.g., MBBS, MD" />
                  </div>
                  <div>
                    <label htmlFor="d-exp" className="block text-sm font-medium text-gray-700 mb-1">Experience (yrs)</label>
                    <input id="d-exp" name="experience" type="number" min="0" max="60" value={doctorData.experience} onChange={handleDoctorChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500" placeholder="e.g., 10" />
                  </div>
                </div>

                <div>
                  <label htmlFor="d-hosp" className="block text-sm font-medium text-gray-700 mb-1">Hospital / Clinic</label>
                  <input id="d-hosp" name="hospital" type="text" value={doctorData.hospital} onChange={handleDoctorChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500" placeholder="Current hospital or clinic" />
                </div>

                {error && <div className="bg-red-50 border border-red-200 rounded-lg p-3"><p className="text-sm text-red-600">{error}</p></div>}

                <button type="submit"
                  className="w-full flex justify-center py-3 px-4 rounded-lg text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 transition-colors">
                  Continue to Account Setup →
                </button>
              </form>
            )}

            {role === 'doctor' && doctorStep === 'credentials' && (
              <form onSubmit={handleDoctorSignup} className="space-y-5">
                <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                  <div className="flex items-center">
                    <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    <p className="text-xs text-green-700">Professional details saved. Now set up your login credentials.</p>
                  </div>
                </div>

                <div>
                  <label htmlFor="d-phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                  <input id="d-phone" name="phone" type="tel" required value={doctorData.phone} onChange={handleDoctorChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500" placeholder="+91 XXXXXXXXXX" />
                </div>

                <div>
                  <label htmlFor="d-email" className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                  <input id="d-email" name="email" type="email" required value={doctorData.email} onChange={handleDoctorChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500" placeholder="doctor@hospital.com" />
                </div>

                <div>
                  <label htmlFor="d-pass" className="block text-sm font-medium text-gray-700 mb-1">Password *</label>
                  <input id="d-pass" name="password" type="password" required value={doctorData.password} onChange={handleDoctorChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500" placeholder="Min 8 characters" />
                </div>

                <div>
                  <label htmlFor="d-cpass" className="block text-sm font-medium text-gray-700 mb-1">Confirm Password *</label>
                  <input id="d-cpass" name="confirmPassword" type="password" required value={doctorData.confirmPassword} onChange={handleDoctorChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500" placeholder="Re-enter password" />
                </div>

                <div>
                  <label htmlFor="d-bio" className="block text-sm font-medium text-gray-700 mb-1">Professional Bio</label>
                  <textarea id="d-bio" name="bio" rows={3} value={doctorData.bio} onChange={handleDoctorChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    placeholder="Brief description of your practice..." />
                </div>

                <div className="flex items-start">
                  <input id="d-terms" type="checkbox" checked={acceptTerms} onChange={e => setAcceptTerms(e.target.checked)}
                    className="h-4 w-4 mt-0.5 text-purple-600 focus:ring-purple-500 border-gray-300 rounded" />
                  <label htmlFor="d-terms" className="ml-2 block text-sm text-gray-700">
                    I confirm my Medical Registration Number is valid and agree to the{' '}
                    <Link href="/terms" className="text-purple-600 hover:text-purple-500">Terms</Link> &{' '}
                    <Link href="/privacy" className="text-purple-600 hover:text-purple-500">Privacy Policy</Link>
                  </label>
                </div>

                {error && <div className="bg-red-50 border border-red-200 rounded-lg p-3"><p className="text-sm text-red-600">{error}</p></div>}

                <button type="submit" disabled={isLoading}
                  className="w-full flex justify-center py-3 px-4 rounded-lg text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors">
                  {isLoading ? <span className="flex items-center"><span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />Registering...</span> : 'Complete Registration'}
                </button>
                <button type="button" onClick={() => { setDoctorStep('details'); resetError() }}
                  className="w-full text-sm text-purple-600 hover:text-purple-500 font-medium">← Back</button>
              </form>
            )}

            {role === 'doctor' && doctorStep === 'success' && (
              <div className="text-center py-8">
                <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Registration Submitted!</h3>
                <p className="text-gray-600 mb-2">Your details are being verified against NMC/SMC records.</p>
                <p className="text-sm text-gray-500 mb-4">You&apos;ll receive an email once your account is activated.</p>
                <div className="animate-pulse text-purple-600 text-sm">Redirecting to login...</div>
              </div>
            )}

            {/* Bottom Link */}
            {!((role === 'patient' && patientStep === 'success') || (role === 'doctor' && doctorStep === 'success')) && (
              <div className="mt-6 pt-6 border-t border-gray-200 text-center">
                <p className="text-sm text-gray-600">
                  Already have an account?{' '}
                  <Link href="/login" className="font-medium text-primary-600 hover:text-primary-500">Sign in here</Link>
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default SignupPage

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!formData.firstName || !formData.lastName) {
      setError('Please enter your full name')
      return
    }
    if (!validateAadhaar(formData.aadhaarNumber)) {
      setError('Please enter a valid 12-digit Aadhaar number')
      return
    }
    if (!formData.dateOfBirth) {
      setError('Please enter your date of birth')
      return
    }
    if (!acceptTerms) {
      setError('Please accept the terms and conditions')
      return
    }

    setIsLoading(true)

    try {
      const res = await fetch('/api/auth/user/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const data = await res.json()

      if (res.ok) {
        setStep('otp')
      } else {
        setError(data.error || 'Registration failed. Please try again.')
      }
    } catch {
      setError('Network error. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (otp.length !== 6) {
      setError('Please enter the 6-digit OTP')
      return
    }

    setIsLoading(true)

    try {
      const res = await fetch('/api/auth/user/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ aadhaarNumber: formData.aadhaarNumber, otp }),
      })
      const data = await res.json()

      if (res.ok) {
        setStep('success')
        setTimeout(() => router.push('/login'), 3000)
      } else {
        setError(data.error || 'Invalid OTP. Please try again.')
      }
    } catch {
      setError('Network error. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <Header />

      <main className="flex items-center justify-center px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-lg w-full space-y-8">
          <div className="text-center">
            <div className="mx-auto w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Patient Registration
            </h2>
            <p className="text-gray-600">
              Register with your Aadhaar for secure, verified healthcare access
            </p>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-center space-x-4">
            {['Details', 'Verify OTP', 'Done'].map((label, i) => (
              <div key={label} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  i === 0 && step === 'details' ? 'bg-primary-600 text-white' :
                  i === 1 && step === 'otp' ? 'bg-primary-600 text-white' :
                  i === 2 && step === 'success' ? 'bg-green-500 text-white' :
                  (i === 0 && (step === 'otp' || step === 'success')) || (i === 1 && step === 'success')
                    ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-500'
                }`}>
                  {((i === 0 && (step === 'otp' || step === 'success')) || (i === 1 && step === 'success')) ? '✓' : i + 1}
                </div>
                <span className="ml-2 text-sm text-gray-600 hidden sm:inline">{label}</span>
                {i < 2 && <div className="w-8 h-0.5 bg-gray-200 ml-4"></div>}
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">
            {step === 'details' && (
              <form onSubmit={handleSendOtp} className="space-y-5">
                {/* Aadhaar Banner */}
                <div className="bg-orange-50 border border-orange-200 rounded-lg p-3 mb-2">
                  <div className="flex items-center">
                    <svg className="w-5 h-5 text-orange-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    <p className="text-xs text-orange-700">Aadhaar verification ensures only genuine users can access the platform</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">First Name *</label>
                    <input id="firstName" name="firstName" type="text" required value={formData.firstName} onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500" placeholder="First name" />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">Last Name *</label>
                    <input id="lastName" name="lastName" type="text" required value={formData.lastName} onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500" placeholder="Last name" />
                  </div>
                </div>

                <div>
                  <label htmlFor="aadhaarNumber" className="block text-sm font-medium text-gray-700 mb-1">Aadhaar Number *</label>
                  <input id="aadhaarNumber" name="aadhaarNumber" type="text" inputMode="numeric" required
                    value={formatAadhaar(formData.aadhaarNumber)} onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 font-mono tracking-widest"
                    placeholder="XXXX XXXX XXXX" maxLength={14} />
                  <p className="mt-1 text-xs text-gray-500">Your 12-digit Aadhaar number for identity verification</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="dateOfBirth" className="block text-sm font-medium text-gray-700 mb-1">Date of Birth *</label>
                    <input id="dateOfBirth" name="dateOfBirth" type="date" required value={formData.dateOfBirth} onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500" />
                  </div>
                  <div>
                    <label htmlFor="gender" className="block text-sm font-medium text-gray-700 mb-1">Gender *</label>
                    <select id="gender" name="gender" required value={formData.gender} onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
                      <option value="">Select</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500" placeholder="+91 XXXXXXXXXX" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input id="email" name="email" type="email" value={formData.email} onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500" placeholder="your@email.com" />
                  </div>
                </div>

                <div>
                  <label htmlFor="bloodGroup" className="block text-sm font-medium text-gray-700 mb-1">Blood Group</label>
                  <select id="bloodGroup" name="bloodGroup" value={formData.bloodGroup} onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
                    <option value="">Select Blood Group</option>
                    <option value="A+">A+</option><option value="A-">A-</option>
                    <option value="B+">B+</option><option value="B-">B-</option>
                    <option value="AB+">AB+</option><option value="AB-">AB-</option>
                    <option value="O+">O+</option><option value="O-">O-</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="emergencyContactName" className="block text-sm font-medium text-gray-700 mb-1">Emergency Contact Name</label>
                    <input id="emergencyContactName" name="emergencyContactName" type="text" value={formData.emergencyContactName} onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500" placeholder="Contact name" />
                  </div>
                  <div>
                    <label htmlFor="emergencyContactPhone" className="block text-sm font-medium text-gray-700 mb-1">Emergency Contact Phone</label>
                    <input id="emergencyContactPhone" name="emergencyContactPhone" type="tel" value={formData.emergencyContactPhone} onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500" placeholder="+91 XXXXXXXXXX" />
                  </div>
                </div>

                <div className="flex items-start">
                  <input id="accept-terms" type="checkbox" checked={acceptTerms} onChange={(e) => setAcceptTerms(e.target.checked)}
                    className="h-4 w-4 mt-0.5 text-primary-600 focus:ring-primary-500 border-gray-300 rounded" />
                  <label htmlFor="accept-terms" className="ml-2 block text-sm text-gray-700">
                    I agree to the <Link href="/terms" className="text-primary-600 hover:text-primary-500">Terms of Service</Link>,{' '}
                    <Link href="/privacy" className="text-primary-600 hover:text-primary-500">Privacy Policy</Link>, and consent to Aadhaar-based verification
                  </label>
                </div>

                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                    <p className="text-sm text-red-600">{error}</p>
                  </div>
                )}

                <button type="submit" disabled={isLoading}
                  className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors">
                  {isLoading ? (
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Sending OTP...
                    </div>
                  ) : (
                    'Register & Send OTP'
                  )}
                </button>
              </form>
            )}

            {step === 'otp' && (
              <form onSubmit={handleVerifyOtp} className="space-y-6">
                <div className="text-center mb-4">
                  <div className="inline-flex items-center bg-gray-100 rounded-full px-4 py-2">
                    <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-sm text-gray-700">
                      OTP sent to Aadhaar: <span className="font-mono font-medium">XXXX XXXX {formData.aadhaarNumber.slice(-4)}</span>
                    </span>
                  </div>
                </div>

                <div>
                  <label htmlFor="otp" className="block text-sm font-medium text-gray-700 mb-2">Enter OTP</label>
                  <input id="otp" type="text" inputMode="numeric" required value={otp}
                    onChange={(e) => { setOtp(e.target.value.replace(/\D/g, '').slice(0, 6)); setError('') }}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-center text-2xl tracking-[0.5em] font-mono"
                    placeholder="------" maxLength={6} />
                  <p className="mt-2 text-xs text-gray-500 text-center">Enter the 6-digit OTP sent to your Aadhaar-linked mobile</p>
                </div>

                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                    <p className="text-sm text-red-600">{error}</p>
                  </div>
                )}

                <button type="submit" disabled={isLoading || otp.length !== 6}
                  className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors">
                  {isLoading ? (
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Verifying...
                    </div>
                  ) : (
                    'Verify & Complete Registration'
                  )}
                </button>

                <button type="button" onClick={() => { setStep('details'); setOtp(''); setError('') }}
                  className="w-full text-sm text-primary-600 hover:text-primary-500 font-medium">
                  ← Back to Details
                </button>
              </form>
            )}

            {step === 'success' && (
              <div className="text-center py-8">
                <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Registration Successful!</h3>
                <p className="text-gray-600 mb-4">Your Aadhaar has been verified. Redirecting to login...</p>
                <div className="animate-pulse text-primary-600 text-sm">Redirecting...</div>
              </div>
            )}

            {step !== 'success' && (
              <div className="mt-6 pt-6 border-t border-gray-200 text-center space-y-3">
                <p className="text-sm text-gray-600">
                  Already have an account?{' '}
                  <Link href="/login" className="font-medium text-primary-600 hover:text-primary-500">Sign in here</Link>
                </p>
                <p className="text-sm text-gray-600">
                  Are you a doctor?{' '}
                  <Link href="/doctor-signup" className="font-medium text-purple-600 hover:text-purple-500">Doctor Registration →</Link>
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default SignupPage