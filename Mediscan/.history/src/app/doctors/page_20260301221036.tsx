'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

interface Doctor {
  id: number
  name: string
  specialty: string
  rating: number
  experience: number
  location: string
  consultationFee: number
  availability: string
  image: string
}

const DoctorsPage = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSpecialty, setSelectedSpecialty] = useState('')
  
  const doctors: Doctor[] = [
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      specialty: "General Medicine",
      rating: 4.9,
      experience: 12,
      location: "New York, NY",
      consultationFee: 150,
      availability: "Available Today",
      image: "/placeholder-doctor.jpg"
    },
    {
      id: 2,
      name: "Dr. Michael Chen",
      specialty: "Cardiology",
      rating: 4.8,
      experience: 15,
      location: "Los Angeles, CA",
      consultationFee: 200,
      availability: "Available Tomorrow",
      image: "/placeholder-doctor.jpg"
    },
    {
      id: 3,
      name: "Dr. Emily Rodriguez",
      specialty: "Dermatology",
      rating: 4.9,
      experience: 10,
      location: "Chicago, IL",
      consultationFee: 180,
      availability: "Available Today",
      image: "/placeholder-doctor.jpg"
    },
    {
      id: 4,
      name: "Dr. James Wilson",
      specialty: "Psychiatry",
      rating: 4.7,
      experience: 18,
      location: "Houston, TX",
      consultationFee: 175,
      availability: "Available Now",
      image: "/placeholder-doctor.jpg"
    },
    {
      id: 5,
      name: "Dr. Lisa Thompson",
      specialty: "Pediatrics",
      rating: 4.9,
      experience: 14,
      location: "Miami, FL",
      consultationFee: 160,
      availability: "Available Today",
      image: "/placeholder-doctor.jpg"
    },
    {
      id: 6,
      name: "Dr. Robert Davis",
      specialty: "Orthopedics",
      rating: 4.6,
      experience: 20,
      location: "Seattle, WA",
      consultationFee: 220,
      availability: "Available Tomorrow",
      image: "/placeholder-doctor.jpg"
    }
  ]

  const specialties = Array.from(new Set(doctors.map(doctor => doctor.specialty)))

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSpecialty = selectedSpecialty === '' || doctor.specialty === selectedSpecialty
    return matchesSearch && matchesSpecialty
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Find Certified Doctors
          </h1>
          <p className="text-xl text-gray-600">
            Connect with qualified healthcare professionals for video consultations
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search doctors or specialties
              </label>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                placeholder="Search by name or specialty..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Filter by specialty
              </label>
              <select
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="">All specialties</option>
                {specialties.map(specialty => (
                  <option key={specialty} value={specialty}>{specialty}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.map(doctor => (
            <div key={doctor.id} className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 p-6">
              <div className="flex items-center mb-4">
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mr-4">
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{doctor.name}</h3>
                  <p className="text-primary-600 font-medium">{doctor.specialty}</p>
                </div>
              </div>
              
              <div className="space-y-2 mb-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Rating:</span>
                  <div className="flex items-center">
                    <span className="text-yellow-500 mr-1">★</span>
                    <span className="font-medium text-gray-900">{doctor.rating}</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Experience:</span>
                  <span className="font-medium text-gray-900">{doctor.experience} years</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Location:</span>
                  <span className="font-medium text-gray-900">{doctor.location}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Consultation:</span>
                  <span className="font-medium text-gray-900">${doctor.consultationFee}</span>
                </div>
              </div>
              
              <div className="mb-4">
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                  doctor.availability.includes('Now') ? 'bg-green-100 text-green-800' :
                  doctor.availability.includes('Today') ? 'bg-blue-100 text-blue-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {doctor.availability}
                </span>
              </div>
              
              <div className="flex gap-2">
                <button className="flex-1 bg-primary-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-primary-700 transition-colors">
                  Book Consultation
                </button>
                <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
                  View Profile
                </button>
              </div>
            </div>
          ))}
        </div>
        
        {filteredDoctors.length === 0 && (
          <div className="text-center py-12">
            <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <h3 className="text-xl font-medium text-gray-900 mb-2">No doctors found</h3>
            <p className="text-gray-600">Try adjusting your search criteria or browse all doctors.</p>
          </div>
        )}
      </main>
      
      <Footer />
    </div>
  )
}

export default DoctorsPage