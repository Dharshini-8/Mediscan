'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const DoctorSignupPage = () => {
  const router = useRouter()
  const [step, setStep] = useState<'details' | 'credentials' | 'success'>('details')
  const [formData, setFormData] = useState({
    fullName: '',
    registrationNumber: '',
    council: '',
    specialty: '',
    qualification: '',
    yearOfRegistration: '',
    hospital: '',
    experience: '',
    phone: '',
    email: '',
    password: '',
    confirmPassword: '',
    consultationFee: '',
    languages: '',
    bio: '',
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [acceptTerms, setAcceptTerms] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    setError('')
  }

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!formData.fullName.trim()) { setError('Please enter your full name'); return }
    if (!formData.registrationNumber.trim()) { setError('Please enter your Medical Registration Number'); return }
    if (!formData.council) { setError('Please select your Medical Council'); return }
    if (!formData.specialty) { setError('Please select your specialty'); return }
    if (!formData.qualification.trim()) { setError('Please enter your qualification'); return }

    setStep('credentials')
  }

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!formData.email.trim()) { setError('Please enter your email'); return }
    if (!formData.password) { setError('Please set a password'); return }
    if (formData.password.length < 8) { setError('Password must be at least 8 characters'); return }
    if (formData.password !== formData.confirmPassword) { setError('Passwords do not match'); return }
    if (!acceptTerms) { setError('Please accept the terms and conditions'); return }

    setIsLoading(true)

    try {
      const res = await fetch('/api/auth/doctor/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const data = await res.json()

      if (res.ok) {
        setStep('success')
        setTimeout(() => router.push('/doctor-login'), 3000)
      } else {
        setError(data.error || 'Registration failed. Please try again.')
      }
    } catch {
      setError('Network error. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-white">
      <Header />

      <main className="flex items-center justify-center px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-lg w-full space-y-8">
          <div className="text-center">
            <div className="mx-auto w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Doctor Registration
            </h2>
            <p className="text-gray-600">
              Register as a verified healthcare provider on mediScan
            </p>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-center space-x-4">
            {['Professional Info', 'Account Setup', 'Done'].map((label, i) => (
              <div key={label} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  i === 0 && step === 'details' ? 'bg-purple-600 text-white' :
                  i === 1 && step === 'credentials' ? 'bg-purple-600 text-white' :
                  i === 2 && step === 'success' ? 'bg-green-500 text-white' :
                  (i === 0 && (step === 'credentials' || step === 'success')) || (i === 1 && step === 'success')
                    ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-500'
                }`}>
                  {((i === 0 && (step === 'credentials' || step === 'success')) || (i === 1 && step === 'success')) ? '✓' : i + 1}
                </div>
                <span className="ml-2 text-sm text-gray-600 hidden sm:inline">{label}</span>
                {i < 2 && <div className="w-8 h-0.5 bg-gray-200 ml-4"></div>}
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">
            {step === 'details' && (
              <form onSubmit={handleDetailsSubmit} className="space-y-5">
                {/* Verification Banner */}
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-3 mb-2">
                  <div className="flex items-center">
                    <svg className="w-5 h-5 text-purple-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    <p className="text-xs text-purple-700">
                      Your registration number will be verified against NMC/State Medical Council records
                    </p>
                  </div>
                </div>

                <div>
                  <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1">Full Name (as per MCI) *</label>
                  <input id="fullName" name="fullName" type="text" required value={formData.fullName} onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    placeholder="Dr. Full Name" />
                </div>

                <div>
                  <label htmlFor="registrationNumber" className="block text-sm font-medium text-gray-700 mb-1">Medical Registration Number *</label>
                  <input id="registrationNumber" name="registrationNumber" type="text" required value={formData.registrationNumber} onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    placeholder="e.g., MCI-12345" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="council" className="block text-sm font-medium text-gray-700 mb-1">Medical Council *</label>
                    <select id="council" name="council" required value={formData.council} onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500">
                      <option value="">Select Council</option>
                      <option value="NMC">NMC (National)</option>
                      <option value="APMC">Andhra Pradesh MC</option>
                      <option value="TNMC">Tamil Nadu MC</option>
                      <option value="KMC">Karnataka MC</option>
                      <option value="KPMC">Kerala MC</option>
                      <option value="MMC">Maharashtra MC</option>
                      <option value="DMC">Delhi MC</option>
                      <option value="UPMC">Uttar Pradesh MC</option>
                      <option value="WB">West Bengal MC</option>
                      <option value="OTHER">Other State MC</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="yearOfRegistration" className="block text-sm font-medium text-gray-700 mb-1">Year of Registration</label>
                    <input id="yearOfRegistration" name="yearOfRegistration" type="number" min="1950" max="2026"
                      value={formData.yearOfRegistration} onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      placeholder="e.g., 2015" />
                  </div>
                </div>

                <div>
                  <label htmlFor="specialty" className="block text-sm font-medium text-gray-700 mb-1">Specialty *</label>
                  <select id="specialty" name="specialty" required value={formData.specialty} onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500">
                    <option value="">Select Specialty</option>
                    <option value="General Practice">General Practice</option>
                    <option value="Cardiology">Cardiology</option>
                    <option value="Dermatology">Dermatology</option>
                    <option value="Endocrinology">Endocrinology</option>
                    <option value="Gastroenterology">Gastroenterology</option>
                    <option value="Neurology">Neurology</option>
                    <option value="Oncology">Oncology</option>
                    <option value="Ophthalmology">Ophthalmology</option>
                    <option value="Orthopedics">Orthopedics</option>
                    <option value="Pediatrics">Pediatrics</option>
                    <option value="Psychiatry">Psychiatry</option>
                    <option value="Pulmonology">Pulmonology</option>
                    <option value="Radiology">Radiology</option>
                    <option value="Surgery">Surgery</option>
                    <option value="Urology">Urology</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="qualification" className="block text-sm font-medium text-gray-700 mb-1">Qualification *</label>
                    <input id="qualification" name="qualification" type="text" required value={formData.qualification} onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      placeholder="e.g., MBBS, MD" />
                  </div>
                  <div>
                    <label htmlFor="experience" className="block text-sm font-medium text-gray-700 mb-1">Experience (years)</label>
                    <input id="experience" name="experience" type="number" min="0" max="60" value={formData.experience} onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      placeholder="e.g., 10" />
                  </div>
                </div>

                <div>
                  <label htmlFor="hospital" className="block text-sm font-medium text-gray-700 mb-1">Hospital / Clinic</label>
                  <input id="hospital" name="hospital" type="text" value={formData.hospital} onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    placeholder="Current practicing hospital or clinic" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="consultationFee" className="block text-sm font-medium text-gray-700 mb-1">Consultation Fee (&#8377;)</label>
                    <input id="consultationFee" name="consultationFee" type="number" min="0" value={formData.consultationFee} onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      placeholder="e.g., 500" />
                  </div>
                  <div>
                    <label htmlFor="languages" className="block text-sm font-medium text-gray-700 mb-1">Languages</label>
                    <input id="languages" name="languages" type="text" value={formData.languages} onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      placeholder="e.g., English, Hindi" />
                  </div>
                </div>

                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                    <p className="text-sm text-red-600">{error}</p>
                  </div>
                )}

                <button type="submit"
                  className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition-colors">
                  Continue to Account Setup →
                </button>
              </form>
            )}

            {step === 'credentials' && (
              <form onSubmit={handleSignup} className="space-y-5">
                <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-2">
                  <div className="flex items-center">
                    <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <p className="text-xs text-green-700">
                      Professional details saved. Now set up your login credentials.
                    </p>
                  </div>
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                  <input id="phone" name="phone" type="tel" required value={formData.phone} onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    placeholder="+91 XXXXXXXXXX" />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                  <input id="email" name="email" type="email" required value={formData.email} onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    placeholder="doctor@hospital.com" />
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Password *</label>
                  <input id="password" name="password" type="password" required value={formData.password} onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    placeholder="Min 8 characters" />
                </div>

                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">Confirm Password *</label>
                  <input id="confirmPassword" name="confirmPassword" type="password" required value={formData.confirmPassword} onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    placeholder="Re-enter password" />
                </div>

                <div>
                  <label htmlFor="bio" className="block text-sm font-medium text-gray-700 mb-1">Professional Bio</label>
                  <textarea id="bio" name="bio" rows={3} value={formData.bio} onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    placeholder="Brief description of your practice and expertise..." />
                </div>

                <div className="flex items-start">
                  <input id="accept-terms-doc" type="checkbox" checked={acceptTerms} onChange={(e) => setAcceptTerms(e.target.checked)}
                    className="h-4 w-4 mt-0.5 text-purple-600 focus:ring-purple-500 border-gray-300 rounded" />
                  <label htmlFor="accept-terms-doc" className="ml-2 block text-sm text-gray-700">
                    I confirm that my Medical Registration Number is valid, and I agree to the{' '}
                    <Link href="/terms" className="text-purple-600 hover:text-purple-500">Terms of Service</Link> and{' '}
                    <Link href="/privacy" className="text-purple-600 hover:text-purple-500">Privacy Policy</Link>
                  </label>
                </div>

                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                    <p className="text-sm text-red-600">{error}</p>
                  </div>
                )}

                <button type="submit" disabled={isLoading}
                  className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors">
                  {isLoading ? (
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Registering...
                    </div>
                  ) : (
                    'Complete Registration'
                  )}
                </button>

                <button type="button" onClick={() => { setStep('details'); setError('') }}
                  className="w-full text-sm text-purple-600 hover:text-purple-500 font-medium">
                  ← Back to Professional Info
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
                <h3 className="text-xl font-bold text-gray-900 mb-2">Registration Submitted!</h3>
                <p className="text-gray-600 mb-2">Your application is being verified against NMC/SMC records.</p>
                <p className="text-sm text-gray-500 mb-4">You will receive an email once your account is verified and activated.</p>
                <div className="animate-pulse text-purple-600 text-sm">Redirecting to login...</div>
              </div>
            )}

            {step !== 'success' && (
              <div className="mt-6 pt-6 border-t border-gray-200 text-center space-y-3">
                <p className="text-sm text-gray-600">
                  Already registered?{' '}
                  <Link href="/doctor-login" className="font-medium text-purple-600 hover:text-purple-500">Doctor Login</Link>
                </p>
                <p className="text-sm text-gray-600">
                  Are you a patient?{' '}
                  <Link href="/signup" className="font-medium text-primary-600 hover:text-primary-500">Patient Registration →</Link>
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

export default DoctorSignupPage
