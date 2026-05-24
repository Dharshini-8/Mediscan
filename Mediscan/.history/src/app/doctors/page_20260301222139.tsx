'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'

interface Doctor {
  id: number
  name: string
  specialty: string
  rating: number
  reviews: number
  experience: number
  location: string
  consultationFee: number
  availability: string
  education: string
  languages: string[]
  patients: number
  about: string
  avatar: string
}

const DoctorsPage = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSpecialty, setSelectedSpecialty] = useState('')
  const [viewProfile, setViewProfile] = useState<Doctor | null>(null)
  
  const doctors: Doctor[] = [
    {
      id: 1,
      name: "Dr. Sarah Chen",
      specialty: "General Medicine",
      rating: 4.9,
      reviews: 342,
      experience: 12,
      location: "New York, NY",
      consultationFee: 150,
      availability: "Available Now",
      education: "MD, Harvard Medical School",
      languages: ["English", "Mandarin"],
      patients: 8500,
      about: "Board-certified internist specializing in preventive medicine and chronic disease management. Known for her patient-centered approach and thorough diagnostics.",
      avatar: "👩‍⚕️"
    },
    {
      id: 2,
      name: "Dr. Michael Patel",
      specialty: "Cardiology",
      rating: 4.8,
      reviews: 287,
      experience: 15,
      location: "Los Angeles, CA",
      consultationFee: 200,
      availability: "Available Today",
      education: "MD, Johns Hopkins University",
      languages: ["English", "Hindi", "Gujarati"],
      patients: 6200,
      about: "Expert in interventional cardiology with over 15 years of experience. Specializes in heart failure management, arrhythmias, and preventive cardiology.",
      avatar: "👨‍⚕️"
    },
    {
      id: 3,
      name: "Dr. Emily Rodriguez",
      specialty: "Dermatology",
      rating: 4.9,
      reviews: 415,
      experience: 10,
      location: "Chicago, IL",
      consultationFee: 180,
      availability: "Available Today",
      education: "MD, Stanford University",
      languages: ["English", "Spanish"],
      patients: 12000,
      about: "Award-winning dermatologist specializing in medical and cosmetic dermatology. Expert in skin cancer screening, acne treatment, and anti-aging procedures.",
      avatar: "👩‍⚕️"
    },
    {
      id: 4,
      name: "Dr. James Wilson",
      specialty: "Psychiatry",
      rating: 4.7,
      reviews: 198,
      experience: 18,
      location: "Houston, TX",
      consultationFee: 175,
      availability: "Available Tomorrow",
      education: "MD, Yale School of Medicine",
      languages: ["English"],
      patients: 4500,
      about: "Compassionate psychiatrist with expertise in anxiety disorders, depression, PTSD, and substance abuse. Combines medication management with talk therapy.",
      avatar: "👨‍⚕️"
    },
    {
      id: 5,
      name: "Dr. Lisa Thompson",
      specialty: "Pediatrics",
      rating: 4.9,
      reviews: 523,
      experience: 14,
      location: "Miami, FL",
      consultationFee: 160,
      availability: "Available Now",
      education: "MD, University of Pennsylvania",
      languages: ["English", "French"],
      patients: 15000,
      about: "Dedicated pediatrician loved by both children and families. Specializes in developmental pediatrics, vaccinations, and childhood nutrition.",
      avatar: "👩‍⚕️"
    },
    {
      id: 6,
      name: "Dr. Robert Davis",
      specialty: "Orthopedics",
      rating: 4.6,
      reviews: 176,
      experience: 20,
      location: "Seattle, WA",
      consultationFee: 220,
      availability: "Available Today",
      education: "MD, Columbia University",
      languages: ["English"],
      patients: 7800,
      about: "Orthopedic surgeon specializing in sports medicine, joint replacements, and minimally invasive procedures. Team physician for several professional sports teams.",
      avatar: "👨‍⚕️"
    },
    {
      id: 7,
      name: "Dr. Aisha Khan",
      specialty: "Neurology",
      rating: 4.8,
      reviews: 231,
      experience: 13,
      location: "Boston, MA",
      consultationFee: 210,
      availability: "Available Tomorrow",
      education: "MD, Mayo Clinic School of Medicine",
      languages: ["English", "Urdu", "Arabic"],
      patients: 5400,
      about: "Neurologist specializing in headaches, migraines, epilepsy, and neurodegenerative diseases. Uses cutting-edge diagnostic tools and personalized treatment plans.",
      avatar: "👩‍⚕️"
    },
    {
      id: 8,
      name: "Dr. David Kim",
      specialty: "ENT",
      rating: 4.7,
      reviews: 189,
      experience: 11,
      location: "San Francisco, CA",
      consultationFee: 190,
      availability: "Available Now",
      education: "MD, UCLA School of Medicine",
      languages: ["English", "Korean"],
      patients: 6800,
      about: "ENT specialist with expertise in sinus conditions, hearing disorders, and sleep apnea. Known for his minimally invasive surgical techniques.",
      avatar: "👨‍⚕️"
    }
  ]

  const specialties = Array.from(new Set(doctors.map(doctor => doctor.specialty)))

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSpecialty = selectedSpecialty === '' || doctor.specialty === selectedSpecialty
    return matchesSearch && matchesSpecialty
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Page Header */}
        <div className="text-center mb-10">
          <span className="inline-block px-4 py-1.5 bg-primary-50 text-primary-600 rounded-full text-sm font-medium mb-4">🩺 Our Medical Team</span>
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Find & Book Certified Doctors
          </h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Connect with top-rated healthcare professionals for video or in-person consultations
          </p>
        </div>

        {/* Search & Filter */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
                Search
              </label>
              <div className="relative">
                <svg className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full border border-gray-300 rounded-xl pl-10 pr-4 py-2.5 text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Search by name, specialty, or location..."
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
                Specialty
              </label>
              <select
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
                className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-gray-900 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="">All specialties</option>
                {specialties.map(specialty => (
                  <option key={specialty} value={specialty}>{specialty}</option>
                ))}
              </select>
            </div>
          </div>
          <p className="text-xs text-gray-400 mt-3">Showing {filteredDoctors.length} of {doctors.length} doctors</p>
        </div>

        {/* Doctor Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredDoctors.map(doctor => (
            <div key={doctor.id} className="bg-white rounded-xl border border-gray-200 hover:border-primary-200 hover:shadow-lg transition-all duration-300 overflow-hidden">
              <div className="p-5">
                {/* Top row: avatar + info */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-100 to-purple-100 rounded-xl flex items-center justify-center text-3xl flex-shrink-0">
                    {doctor.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-lg font-bold text-gray-900">{doctor.name}</h3>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        doctor.availability.includes('Now') ? 'bg-green-100 text-green-700' :
                        doctor.availability.includes('Today') ? 'bg-blue-100 text-blue-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {doctor.availability}
                      </span>
                    </div>
                    <p className="text-primary-600 font-semibold text-sm">{doctor.specialty}</p>
                    <p className="text-gray-400 text-xs mt-0.5">{doctor.education}</p>
                  </div>
                </div>

                {/* About */}
                <p className="text-sm text-gray-500 mb-4 line-clamp-2">{doctor.about}</p>

                {/* Stats row */}
                <div className="grid grid-cols-4 gap-3 mb-4">
                  <div className="text-center bg-gray-50 rounded-lg py-2">
                    <div className="flex items-center justify-center gap-0.5">
                      <span className="text-yellow-500 text-sm">★</span>
                      <span className="font-bold text-gray-900 text-sm">{doctor.rating}</span>
                    </div>
                    <p className="text-[10px] text-gray-400">{doctor.reviews} reviews</p>
                  </div>
                  <div className="text-center bg-gray-50 rounded-lg py-2">
                    <span className="font-bold text-gray-900 text-sm">{doctor.experience}y</span>
                    <p className="text-[10px] text-gray-400">Experience</p>
                  </div>
                  <div className="text-center bg-gray-50 rounded-lg py-2">
                    <span className="font-bold text-gray-900 text-sm">{(doctor.patients / 1000).toFixed(1)}k</span>
                    <p className="text-[10px] text-gray-400">Patients</p>
                  </div>
                  <div className="text-center bg-gray-50 rounded-lg py-2">
                    <span className="font-bold text-gray-900 text-sm">${doctor.consultationFee}</span>
                    <p className="text-[10px] text-gray-400">Per visit</p>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md">📍 {doctor.location}</span>
                  {doctor.languages.map(lang => (
                    <span key={lang} className="text-xs bg-purple-50 text-purple-600 px-2 py-0.5 rounded-md">🗣 {lang}</span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex gap-2">
                  <Link href="/appointments" className="flex-1 bg-primary-600 text-white py-2.5 rounded-xl font-semibold text-sm text-center hover:bg-primary-700 transition-colors shadow-sm">
                    Book Consultation
                  </Link>
                  <button
                    onClick={() => setViewProfile(doctor)}
                    className="px-4 py-2.5 border border-gray-300 rounded-xl text-gray-700 text-sm font-medium hover:bg-gray-50 transition-colors"
                  >
                    View Profile
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {filteredDoctors.length === 0 && (
          <div className="text-center py-16">
            <span className="text-5xl mb-4 block">🔍</span>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No doctors found</h3>
            <p className="text-gray-500">Try adjusting your search criteria or browse all doctors.</p>
          </div>
        )}
      </main>

      {/* Doctor Profile Modal */}
      {viewProfile && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            {/* Header */}
            <div className="bg-gradient-to-r from-primary-600 to-purple-600 p-6 text-white">
              <div className="flex justify-between items-start">
                <div className="flex gap-4 items-center">
                  <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center text-3xl">
                    {viewProfile.avatar}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">{viewProfile.name}</h2>
                    <p className="text-white/80">{viewProfile.specialty}</p>
                    <p className="text-white/60 text-sm">{viewProfile.education}</p>
                  </div>
                </div>
                <button onClick={() => setViewProfile(null)} className="text-white/80 hover:text-white p-1">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
            </div>
            {/* Body */}
            <div className="p-6 overflow-y-auto">
              <div className="grid grid-cols-4 gap-3 mb-6">
                <div className="text-center bg-primary-50 rounded-xl py-3">
                  <div className="text-lg font-bold text-primary-700">★ {viewProfile.rating}</div>
                  <p className="text-xs text-gray-500">{viewProfile.reviews} reviews</p>
                </div>
                <div className="text-center bg-green-50 rounded-xl py-3">
                  <div className="text-lg font-bold text-green-700">{viewProfile.experience}y</div>
                  <p className="text-xs text-gray-500">Experience</p>
                </div>
                <div className="text-center bg-purple-50 rounded-xl py-3">
                  <div className="text-lg font-bold text-purple-700">{(viewProfile.patients / 1000).toFixed(1)}k</div>
                  <p className="text-xs text-gray-500">Patients</p>
                </div>
                <div className="text-center bg-orange-50 rounded-xl py-3">
                  <div className="text-lg font-bold text-orange-700">${viewProfile.consultationFee}</div>
                  <p className="text-xs text-gray-500">Per visit</p>
                </div>
              </div>

              <div className="mb-4">
                <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wide mb-2">About</h4>
                <p className="text-sm text-gray-700 leading-relaxed">{viewProfile.about}</p>
              </div>

              <div className="mb-4">
                <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wide mb-2">Details</h4>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Location</span>
                    <span className="text-gray-900 font-medium">{viewProfile.location}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Languages</span>
                    <span className="text-gray-900 font-medium">{viewProfile.languages.join(', ')}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Availability</span>
                    <span className={`font-medium ${
                      viewProfile.availability.includes('Now') ? 'text-green-600' :
                      viewProfile.availability.includes('Today') ? 'text-blue-600' : 'text-yellow-600'
                    }`}>{viewProfile.availability}</span>
                  </div>
                </div>
              </div>

              <Link
                href="/appointments"
                className="block w-full bg-primary-600 text-white py-3 rounded-xl font-semibold text-center hover:bg-primary-700 transition-colors shadow-md"
              >
                Book Consultation — ${viewProfile.consultationFee}
              </Link>
            </div>
          </div>
        </div>
      )}
      
      <Footer />
    </div>
  )
}

export default DoctorsPage