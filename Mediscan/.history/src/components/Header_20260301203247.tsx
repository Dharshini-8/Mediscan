'use client'

import { useState } from 'react'
import Link from 'next/link'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <span className="text-2xl font-bold text-gradient">mediScan</span>
            </div>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="text-gray-900 hover:text-primary-600 px-3 py-2 text-sm font-medium">
              Home
            </Link>
            <Link href="/doctors" className="text-gray-900 hover:text-primary-600 px-3 py-2 text-sm font-medium">
              Find Doctors
            </Link>
            <Link href="/health-scan" className="text-gray-900 hover:text-primary-600 px-3 py-2 text-sm font-medium">
              Health Scan
            </Link>
            <Link href="/dashboard" className="text-gray-900 hover:text-primary-600 px-3 py-2 text-sm font-medium">
              Dashboard
            </Link>
            <Link href="/appointments" className="text-gray-900 hover:text-primary-600 px-3 py-2 text-sm font-medium">
              Appointments
            </Link>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <Link href="/login" className="text-gray-900 hover:text-primary-600 px-3 py-2 text-sm font-medium">
              Login
            </Link>
            <Link href="/signup" className="bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors">
              Sign Up
            </Link>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-900 hover:text-primary-600 focus:outline-none focus:text-primary-600"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t">
              <Link href="/" className="block text-gray-900 hover:text-primary-600 px-3 py-2 text-base font-medium">
                Home
              </Link>
              <Link href="/doctors" className="block text-gray-900 hover:text-primary-600 px-3 py-2 text-base font-medium">
                Find Doctors
              </Link>
              <Link href="/health-scan" className="block text-gray-900 hover:text-primary-600 px-3 py-2 text-base font-medium">
                Health Scan
              </Link>
              <Link href="/dashboard" className="block text-gray-900 hover:text-primary-600 px-3 py-2 text-base font-medium">
                Dashboard
              </Link>
              <Link href="/appointments" className="block text-gray-900 hover:text-primary-600 px-3 py-2 text-base font-medium">
                Appointments
              </Link>
              <div className="border-t pt-4">
                <Link href="/login" className="block text-gray-900 hover:text-primary-600 px-3 py-2 text-base font-medium">
                  Login
                </Link>
                <Link href="/signup" className="block bg-primary-600 text-white px-3 py-2 rounded-lg text-base font-medium hover:bg-primary-700 transition-colors mt-2">
                  Sign Up
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header