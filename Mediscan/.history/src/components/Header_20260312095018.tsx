'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isMoreOpen, setIsMoreOpen] = useState(false)
  const moreRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(event.target as Node)) {
        setIsMoreOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0 flex items-center gap-2">
              <svg width="36" height="36" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="40" height="40" rx="10" fill="url(#logo-grad)" />
                <path d="M20 8C13.373 8 8 13.373 8 20s5.373 12 12 12 12-5.373 12-12S26.627 8 20 8zm0 2a10 10 0 110 20 10 10 0 010-20z" fill="white" fillOpacity=".2" />
                <path d="M20 12a1.5 1.5 0 00-1.5 1.5v5h-5a1.5 1.5 0 000 3h5v5a1.5 1.5 0 003 0v-5h5a1.5 1.5 0 000-3h-5v-5A1.5 1.5 0 0020 12z" fill="white" />
                <circle cx="13" cy="14" r="2" fill="white" fillOpacity=".5" />
                <circle cx="27" cy="26" r="1.5" fill="white" fillOpacity=".4" />
                <defs><linearGradient id="logo-grad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse"><stop stopColor="#4f46e5" /><stop offset="1" stopColor="#7c3aed" /></linearGradient></defs>
              </svg>
              <span className="text-2xl font-extrabold text-gradient">mediScan</span>
            </Link>
          </div>

          <nav className="hidden lg:flex space-x-6">
            <Link href="/" className="text-gray-900 hover:text-primary-600 px-3 py-2 text-sm font-medium transition-colors">
              Home
            </Link>
            <Link href="/doctors" className="text-gray-900 hover:text-primary-600 px-3 py-2 text-sm font-medium transition-colors">
              Find Doctors
            </Link>
            <Link href="/health-scan" className="text-gray-900 hover:text-primary-600 px-3 py-2 text-sm font-medium transition-colors">
              Health Scan
            </Link>
            <Link href="/dashboard" className="text-gray-900 hover:text-primary-600 px-3 py-2 text-sm font-medium transition-colors">
              Dashboard
            </Link>
            <Link href="/appointments" className="text-gray-900 hover:text-primary-600 px-3 py-2 text-sm font-medium transition-colors">
              Appointments
            </Link>

            {/* More Dropdown */}
            <div className="relative" ref={moreRef}>
              <button
                onClick={() => setIsMoreOpen(!isMoreOpen)}
                className="text-gray-900 hover:text-primary-600 px-3 py-2 text-sm font-medium transition-colors inline-flex items-center"
              >
                More
                <svg className={`ml-1 w-4 h-4 transition-transform ${isMoreOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {isMoreOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50 max-h-[70vh] overflow-y-auto">
                  <Link href="/about" onClick={() => setIsMoreOpen(false)} className="flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors">
                    <span className="mr-3 text-lg">ℹ️</span>
                    <div><div className="font-medium">About Us</div><div className="text-xs text-gray-500">Our mission and ethics</div></div>
                  </Link>
                  <Link href="/health-tips" onClick={() => setIsMoreOpen(false)} className="flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors">
                    <span className="mr-3 text-lg">📰</span>
                    <div><div className="font-medium">Health Tips</div><div className="text-xs text-gray-500">Articles and wellness guides</div></div>
                  </Link>
                  <Link href="/mental-wellness" onClick={() => setIsMoreOpen(false)} className="flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors">
                    <span className="mr-3 text-lg">🧘</span>
                    <div><div className="font-medium">Mental Wellness</div><div className="text-xs text-gray-500">Breathing, mood, and self-care</div></div>
                  </Link>
                  <Link href="/bmi-calculator" onClick={() => setIsMoreOpen(false)} className="flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors">
                    <span className="mr-3 text-lg">📊</span>
                    <div><div className="font-medium">BMI Calculator</div><div className="text-xs text-gray-500">Check body mass index</div></div>
                  </Link>
                  <div className="border-t my-1"></div>
                  <p className="px-4 py-1 text-xs font-semibold text-gray-400 uppercase tracking-wider">Health Tools</p>
                  <Link href="/medication-tracker" onClick={() => setIsMoreOpen(false)} className="flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors">
                    <span className="mr-3 text-lg">💊</span>
                    <div><div className="font-medium">Medication Tracker</div><div className="text-xs text-gray-500">Track meds and reminders</div></div>
                  </Link>
                  <Link href="/calorie-counter" onClick={() => setIsMoreOpen(false)} className="flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors">
                    <span className="mr-3 text-lg">🍽️</span>
                    <div><div className="font-medium">Calorie Counter</div><div className="text-xs text-gray-500">Log meals and nutrition</div></div>
                  </Link>
                  <Link href="/wellness-tracker" onClick={() => setIsMoreOpen(false)} className="flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors">
                    <span className="mr-3 text-lg">📈</span>
                    <div><div className="font-medium">Wellness Tracker</div><div className="text-xs text-gray-500">Water, sleep and steps</div></div>
                  </Link>
                  <Link href="/health-risk" onClick={() => setIsMoreOpen(false)} className="flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors">
                    <span className="mr-3 text-lg">🏥</span>
                    <div><div className="font-medium">Health Risk Quiz</div><div className="text-xs text-gray-500">Personalized risk assessment</div></div>
                  </Link>
                  <Link href="/prescription-scanner" onClick={() => setIsMoreOpen(false)} className="flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors">
                    <span className="mr-3 text-lg">📷</span>
                    <div><div className="font-medium">Prescription Scanner</div><div className="text-xs text-gray-500">Scan and identify medications</div></div>
                  </Link>
                  <Link href="/lab-results" onClick={() => setIsMoreOpen(false)} className="flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors">
                    <span className="mr-3 text-lg">🧪</span>
                    <div><div className="font-medium">Lab Results</div><div className="text-xs text-gray-500">View test results and trends</div></div>
                  </Link>
                  <div className="border-t my-1"></div>
                  <Link href="/medical-records" onClick={() => setIsMoreOpen(false)} className="flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors">
                    <span className="mr-3 text-lg">📋</span>
                    <div><div className="font-medium">Medical Records</div><div className="text-xs text-gray-500">View and manage records</div></div>
                  </Link>
                  <Link href="/emergency" onClick={() => setIsMoreOpen(false)} className="flex items-center px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors">
                    <span className="mr-3 text-lg">🆘</span>
                    <div><div className="font-medium">Emergency SOS</div><div className="text-xs text-red-400">Emergency numbers and first aid</div></div>
                  </Link>
                </div>
              )}
            </div>
          </nav>

          <div className="hidden lg:flex items-center space-x-4">
            <Link href="/emergency" className="text-red-600 hover:text-red-700 px-3 py-2 text-sm font-medium transition-colors" title="Emergency SOS">
              🆘
            </Link>
            <Link href="/login" className="text-gray-900 hover:text-primary-600 px-3 py-2 text-sm font-medium transition-colors">
              Patient Login
            </Link>
            <Link href="/doctor-login" className="text-purple-700 hover:text-purple-600 px-3 py-2 text-sm font-medium transition-colors">
              Doctor Login
            </Link>
            <Link href="/signup" className="bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors">
              Sign Up
            </Link>
          </div>

          <div className="lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-900 hover:text-primary-600 focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="lg:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t">
              <p className="px-3 py-1 text-xs font-semibold text-gray-400 uppercase tracking-wider">Main</p>
              <Link href="/" onClick={() => setIsMenuOpen(false)} className="block text-gray-900 hover:text-primary-600 px-3 py-2 text-base font-medium">Home</Link>
              <Link href="/doctors" onClick={() => setIsMenuOpen(false)} className="block text-gray-900 hover:text-primary-600 px-3 py-2 text-base font-medium">Find Doctors</Link>
              <Link href="/health-scan" onClick={() => setIsMenuOpen(false)} className="block text-gray-900 hover:text-primary-600 px-3 py-2 text-base font-medium">Health Scan</Link>
              <Link href="/dashboard" onClick={() => setIsMenuOpen(false)} className="block text-gray-900 hover:text-primary-600 px-3 py-2 text-base font-medium">Dashboard</Link>
              <Link href="/appointments" onClick={() => setIsMenuOpen(false)} className="block text-gray-900 hover:text-primary-600 px-3 py-2 text-base font-medium">Appointments</Link>

              <div className="border-t my-2"></div>
              <p className="px-3 py-1 text-xs font-semibold text-gray-400 uppercase tracking-wider">Wellness</p>
              <Link href="/health-tips" onClick={() => setIsMenuOpen(false)} className="block text-gray-900 hover:text-primary-600 px-3 py-2 text-base font-medium">Health Tips</Link>
              <Link href="/mental-wellness" onClick={() => setIsMenuOpen(false)} className="block text-gray-900 hover:text-primary-600 px-3 py-2 text-base font-medium">Mental Wellness</Link>
              <Link href="/bmi-calculator" onClick={() => setIsMenuOpen(false)} className="block text-gray-900 hover:text-primary-600 px-3 py-2 text-base font-medium">BMI Calculator</Link>

              <div className="border-t my-2"></div>
              <p className="px-3 py-1 text-xs font-semibold text-gray-400 uppercase tracking-wider">Health Tools</p>
              <Link href="/medication-tracker" onClick={() => setIsMenuOpen(false)} className="block text-gray-900 hover:text-primary-600 px-3 py-2 text-base font-medium">💊 Medication Tracker</Link>
              <Link href="/calorie-counter" onClick={() => setIsMenuOpen(false)} className="block text-gray-900 hover:text-primary-600 px-3 py-2 text-base font-medium">🍽️ Calorie Counter</Link>
              <Link href="/wellness-tracker" onClick={() => setIsMenuOpen(false)} className="block text-gray-900 hover:text-primary-600 px-3 py-2 text-base font-medium">📈 Wellness Tracker</Link>
              <Link href="/health-risk" onClick={() => setIsMenuOpen(false)} className="block text-gray-900 hover:text-primary-600 px-3 py-2 text-base font-medium">🏥 Health Risk Quiz</Link>
              <Link href="/prescription-scanner" onClick={() => setIsMenuOpen(false)} className="block text-gray-900 hover:text-primary-600 px-3 py-2 text-base font-medium">📷 Prescription Scanner</Link>
              <Link href="/lab-results" onClick={() => setIsMenuOpen(false)} className="block text-gray-900 hover:text-primary-600 px-3 py-2 text-base font-medium">🧪 Lab Results</Link>

              <div className="border-t my-2"></div>
              <Link href="/medical-records" onClick={() => setIsMenuOpen(false)} className="block text-gray-900 hover:text-primary-600 px-3 py-2 text-base font-medium">Medical Records</Link>
              <Link href="/about" onClick={() => setIsMenuOpen(false)} className="block text-gray-900 hover:text-primary-600 px-3 py-2 text-base font-medium">About Us</Link>

              <div className="border-t my-2"></div>
              <Link href="/emergency" onClick={() => setIsMenuOpen(false)} className="block text-red-600 hover:text-red-700 px-3 py-2 text-base font-bold">🆘 Emergency SOS</Link>

              <div className="border-t pt-4 mt-2">
                <Link href="/login" onClick={() => setIsMenuOpen(false)} className="block text-gray-900 hover:text-primary-600 px-3 py-2 text-base font-medium">Patient Login (Aadhaar)</Link>
                <Link href="/doctor-login" onClick={() => setIsMenuOpen(false)} className="block text-purple-700 hover:text-purple-600 px-3 py-2 text-base font-medium">Doctor Login</Link>
                <Link href="/signup" onClick={() => setIsMenuOpen(false)} className="block bg-primary-600 text-white px-3 py-2 rounded-lg text-base font-medium hover:bg-primary-700 transition-colors mt-2 text-center">Sign Up</Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header