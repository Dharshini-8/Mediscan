'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

interface MedicalRecord {
  id: number
  title: string
  date: string
  doctor: string
  type: 'lab-result' | 'prescription' | 'imaging' | 'visit-note' | 'vaccination'
  status: 'normal' | 'abnormal' | 'pending'
  summary: string
}

const MedicalRecordsPage = () => {
  const [selectedType, setSelectedType] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const records: MedicalRecord[] = [
    {
      id: 1,
      title: 'Complete Blood Count (CBC)',
      date: '2024-03-10',
      doctor: 'Dr. Sarah Johnson',
      type: 'lab-result',
      status: 'normal',
      summary: 'All values within normal range. Hemoglobin: 14.2 g/dL, WBC: 7,500/mcL, Platelets: 250,000/mcL'
    },
    {
      id: 2,
      title: 'Lisinopril 10mg Prescription',
      date: '2024-03-08',
      doctor: 'Dr. Michael Chen',
      type: 'prescription',
      status: 'normal',
      summary: 'Blood pressure medication. Take once daily in the morning. Refills: 3 remaining.'
    },
    {
      id: 3,
      title: 'Chest X-Ray',
      date: '2024-02-28',
      doctor: 'Dr. Emily Rodriguez',
      type: 'imaging',
      status: 'normal',
      summary: 'No acute cardiopulmonary abnormalities. Heart size normal. Lungs are clear bilaterally.'
    },
    {
      id: 4,
      title: 'Annual Physical Examination',
      date: '2024-02-15',
      doctor: 'Dr. Sarah Johnson',
      type: 'visit-note',
      status: 'normal',
      summary: 'Overall health: Good. BMI: 23.4. Blood pressure: 120/78. All routine screenings up to date.'
    },
    {
      id: 5,
      title: 'COVID-19 Booster Vaccination',
      date: '2024-01-20',
      doctor: 'Dr. Lisa Thompson',
      type: 'vaccination',
      status: 'normal',
      summary: 'Updated COVID-19 booster administered. No adverse reactions. Next scheduled: 12 months.'
    },
    {
      id: 6,
      title: 'Lipid Panel',
      date: '2024-01-15',
      doctor: 'Dr. Michael Chen',
      type: 'lab-result',
      status: 'abnormal',
      summary: 'Total Cholesterol: 215 mg/dL (slightly elevated). LDL: 140 mg/dL. HDL: 52 mg/dL. Triglycerides: 160 mg/dL. Dietary changes recommended.'
    },
    {
      id: 7,
      title: 'Flu Vaccination',
      date: '2023-10-01',
      doctor: 'Dr. Lisa Thompson',
      type: 'vaccination',
      status: 'normal',
      summary: 'Annual influenza vaccination administered. Quadrivalent vaccine.'
    },
    {
      id: 8,
      title: 'Thyroid Function Test',
      date: '2024-03-12',
      doctor: 'Dr. Sarah Johnson',
      type: 'lab-result',
      status: 'pending',
      summary: 'Results pending. Expected availability: 2-3 business days.'
    },
  ]

  const typeIcons: Record<string, string> = {
    'lab-result': '🧪',
    'prescription': '💊',
    'imaging': '🩻',
    'visit-note': '📋',
    'vaccination': '💉',
  }

  const typeLabels: Record<string, string> = {
    'lab-result': 'Lab Result',
    'prescription': 'Prescription',
    'imaging': 'Imaging',
    'visit-note': 'Visit Note',
    'vaccination': 'Vaccination',
  }

  const statusStyles: Record<string, string> = {
    'normal': 'bg-green-100 text-green-800',
    'abnormal': 'bg-red-100 text-red-800',
    'pending': 'bg-yellow-100 text-yellow-800',
  }

  const filteredRecords = records.filter(record => {
    const matchesType = selectedType === 'all' || record.type === selectedType
    const matchesSearch = record.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.doctor.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.summary.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesType && matchesSearch
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Medical Records</h1>
          <p className="text-gray-600">Securely view and manage all your health records in one place</p>
        </div>

        {/* Privacy Banner */}
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-8 flex items-start">
          <span className="text-2xl mr-3">🔒</span>
          <div>
            <p className="text-sm text-green-800 font-medium">Your records are encrypted and secure</p>
            <p className="text-xs text-green-700">All medical records are protected with AES-256 encryption and are HIPAA compliant. Only you and your authorized healthcare providers can access this data.</p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Search records</label>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                placeholder="Search by title, doctor, or keywords..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Record type</label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="all">All Types</option>
                <option value="lab-result">Lab Results</option>
                <option value="prescription">Prescriptions</option>
                <option value="imaging">Imaging</option>
                <option value="visit-note">Visit Notes</option>
                <option value="vaccination">Vaccinations</option>
              </select>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          {['lab-result', 'prescription', 'imaging', 'visit-note', 'vaccination'].map(type => (
            <button
              key={type}
              onClick={() => setSelectedType(selectedType === type ? 'all' : type)}
              className={`p-4 rounded-xl text-center transition-all ${
                selectedType === type ? 'bg-primary-600 text-white shadow-lg' : 'bg-white text-gray-700 shadow-sm hover:shadow-md'
              }`}
            >
              <div className="text-2xl mb-1">{typeIcons[type]}</div>
              <div className="text-xs font-medium">{typeLabels[type]}</div>
              <div className="text-lg font-bold">{records.filter(r => r.type === type).length}</div>
            </button>
          ))}
        </div>

        {/* Records List */}
        <div className="space-y-4">
          {filteredRecords.map(record => (
            <div key={record.id} className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow border border-gray-100">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center mb-2">
                    <span className="text-xl mr-3">{typeIcons[record.type]}</span>
                    <h3 className="text-lg font-semibold text-gray-900">{record.title}</h3>
                    <span className={`ml-3 px-2 py-0.5 rounded-full text-xs font-medium ${statusStyles[record.status]}`}>
                      {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-2">{record.summary}</p>
                  <div className="flex items-center space-x-4 text-xs text-gray-500">
                    <span className="flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {record.date}
                    </span>
                    <span className="flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      {record.doctor}
                    </span>
                    <span className="px-2 py-0.5 bg-gray-100 rounded-full">{typeLabels[record.type]}</span>
                  </div>
                </div>
                <div className="flex space-x-2 ml-4">
                  <button className="p-2 text-gray-400 hover:text-primary-600 transition-colors" title="View Details">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </button>
                  <button className="p-2 text-gray-400 hover:text-primary-600 transition-colors" title="Download">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </button>
                  <button className="p-2 text-gray-400 hover:text-primary-600 transition-colors" title="Share with Doctor">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredRecords.length === 0 && (
          <div className="text-center py-12 bg-white rounded-2xl">
            <span className="text-4xl mb-4 block">📄</span>
            <h3 className="text-xl font-medium text-gray-900 mb-2">No records found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}

export default MedicalRecordsPage
