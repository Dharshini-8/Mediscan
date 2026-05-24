'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

const Hero = () => {
  const [currentWord, setCurrentWord] = useState(0)
  const words = ['Healthcare', 'Wellness', 'Fitness', 'Life']

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord(prev => (prev + 1) % words.length)
    }, 2500)
    return () => clearInterval(interval)
  }, [words.length])

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-blue-50">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-100 rounded-full opacity-40 blur-3xl" />
        <div className="absolute bottom-0 -left-40 w-96 h-96 bg-blue-100 rounded-full opacity-30 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-primary-50 to-purple-50 rounded-full opacity-20 blur-3xl" />
        {/* Floating dots */}
        <div className="absolute top-20 left-[10%] w-3 h-3 bg-primary-300 rounded-full animate-bounce" style={{ animationDelay: '0s', animationDuration: '3s' }} />
        <div className="absolute top-40 right-[15%] w-2 h-2 bg-green-300 rounded-full animate-bounce" style={{ animationDelay: '0.5s', animationDuration: '4s' }} />
        <div className="absolute bottom-32 left-[20%] w-2.5 h-2.5 bg-purple-300 rounded-full animate-bounce" style={{ animationDelay: '1s', animationDuration: '3.5s' }} />
        <div className="absolute top-60 right-[30%] w-2 h-2 bg-cyan-300 rounded-full animate-bounce" style={{ animationDelay: '1.5s', animationDuration: '4.5s' }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center bg-primary-100 text-primary-700 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
              <span className="relative flex h-2 w-2 mr-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-600"></span>
              </span>
              AI-Powered Healthcare Platform
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-tight mb-6">
              Your Personal
              <span className="block">
                <span className="text-gradient">{words[currentWord]}</span>
              </span>
              <span className="block text-4xl md:text-5xl lg:text-6xl">Assistant</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-xl leading-relaxed">
              Connect with certified doctors, track your health with AI-powered tools,
              manage medications, and take control of your wellness journey — all from one platform.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Link href="/health-scan"
                className="group bg-primary-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-primary-700 transition-all shadow-lg shadow-primary-600/25 hover:shadow-xl hover:shadow-primary-600/30 hover:-translate-y-0.5 flex items-center justify-center">
                Start Health Scan
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link href="/doctors"
                className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-xl text-lg font-semibold hover:border-primary-400 hover:text-primary-600 hover:bg-primary-50 transition-all flex items-center justify-center">
                Find a Doctor
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <div className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                <span>HIPAA Compliant</span>
              </div>
              <div className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                <span>24/7 AI Support</span>
              </div>
              <div className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                <span>Free AI Tools</span>
              </div>
            </div>
          </div>

          {/* Right: Floating cards */}
          <div className="relative hidden lg:block">
            <div className="relative w-full h-[500px]">
              {/* Main health card */}
              <div className="absolute top-4 right-0 w-72 bg-white rounded-2xl shadow-xl p-6 border border-gray-100 hover:shadow-2xl transition-shadow duration-500">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-bold text-gray-900">Health Score</h4>
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">Excellent</span>
                </div>
                <div className="relative w-28 h-28 mx-auto mb-4">
                  <svg className="w-28 h-28 transform -rotate-90" viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="50" fill="none" stroke="#e5e7eb" strokeWidth="10" />
                    <circle cx="60" cy="60" r="50" fill="none" stroke="#4f46e5" strokeWidth="10" strokeLinecap="round" strokeDasharray="268 314" />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-bold text-gray-900">85</span>
                    <span className="text-xs text-gray-500">/100</span>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="bg-blue-50 rounded-lg py-2"><p className="text-xs text-gray-500">Heart</p><p className="text-sm font-bold text-blue-600">72</p></div>
                  <div className="bg-green-50 rounded-lg py-2"><p className="text-xs text-gray-500">Steps</p><p className="text-sm font-bold text-green-600">8.5K</p></div>
                  <div className="bg-purple-50 rounded-lg py-2"><p className="text-xs text-gray-500">Sleep</p><p className="text-sm font-bold text-purple-600">7.5h</p></div>
                </div>
              </div>

              {/* Appointment card */}
              <div className="absolute top-48 -left-4 w-64 bg-white rounded-2xl shadow-lg p-5 border border-gray-100 hover:shadow-xl transition-shadow duration-500">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-lg">👨‍⚕️</div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">Dr. Sarah Chen</p>
                    <p className="text-xs text-gray-500">Cardiologist</p>
                  </div>
                </div>
                <div className="bg-primary-50 rounded-lg p-3 flex items-center gap-3">
                  <div className="text-center">
                    <p className="text-lg font-bold text-primary-600">15</p>
                    <p className="text-xs text-primary-500">Mar</p>
                  </div>
                  <div className="border-l border-primary-200 pl-3">
                    <p className="text-sm font-medium text-gray-900">Checkup</p>
                    <p className="text-xs text-gray-500">10:30 AM · Video Call</p>
                  </div>
                </div>
              </div>

              {/* Medication reminder */}
              <div className="absolute bottom-16 right-12 w-56 bg-white rounded-2xl shadow-lg p-4 border border-gray-100 hover:shadow-xl transition-shadow duration-500">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-lg">💊</span>
                  <p className="font-semibold text-gray-900 text-sm">Medication Due</p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between bg-green-50 rounded-lg px-3 py-2">
                    <span className="text-xs font-medium text-gray-700">Vitamin D3</span>
                    <span className="text-xs text-green-600 font-medium">&#10003; Taken</span>
                  </div>
                  <div className="flex items-center justify-between bg-orange-50 rounded-lg px-3 py-2">
                    <span className="text-xs font-medium text-gray-700">Omega-3</span>
                    <span className="text-xs text-orange-600 font-medium">Due 2:00 PM</span>
                  </div>
                </div>
              </div>

              {/* AI chat bubble */}
              <div className="absolute bottom-0 left-10 w-48 bg-gradient-to-r from-primary-600 to-purple-600 rounded-2xl shadow-lg p-4 text-white">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm">🤖</span>
                  <p className="font-semibold text-sm">AI Assistant</p>
                </div>
                <p className="text-xs text-white/90 leading-relaxed">Your vitals look great today! Keep up the good hydration.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero