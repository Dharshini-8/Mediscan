'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

interface Appointment {
  id: number
  doctor: string
  specialty: string
  date: string
  time: string
  type: string
  status: 'upcoming' | 'completed' | 'cancelled'
  duration: string
  notes?: string
}

const availableDoctors = [
  { name: 'Dr. Sarah Chen', specialty: 'General Medicine' },
  { name: 'Dr. Michael Patel', specialty: 'Cardiology' },
  { name: 'Dr. Emily Rodriguez', specialty: 'Dermatology' },
  { name: 'Dr. James Wilson', specialty: 'Psychiatry' },
  { name: 'Dr. Lisa Thompson', specialty: 'Pediatrics' },
  { name: 'Dr. Robert Davis', specialty: 'Orthopedics' },
  { name: 'Dr. Aisha Khan', specialty: 'Neurology' },
  { name: 'Dr. David Kim', specialty: 'ENT' },
]

const timeSlots = [
  '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM'
]

const AppointmentsPage = () => {
  const [activeTab, setActiveTab] = useState('upcoming')
  const [showBookingModal, setShowBookingModal] = useState(false)
  const [bookingStep, setBookingStep] = useState(1)
  const [bookingSuccess, setBookingSuccess] = useState(false)

  const [selectedDoctor, setSelectedDoctor] = useState('')
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  const [selectedType, setSelectedType] = useState('Video Consultation')
  const [bookingNotes, setBookingNotes] = useState('')

  const [appointments, setAppointments] = useState<Appointment[]>([
    {
      id: 1,
      doctor: 'Dr. Sarah Chen',
      specialty: 'General Medicine',
      date: '2026-03-10',
      time: '10:00 AM',
      type: 'Video Consultation',
      status: 'upcoming',
      duration: '30 mins',
      notes: 'Annual health check-up'
    },
    {
      id: 2,
      doctor: 'Dr. Michael Patel',
      specialty: 'Cardiology',
      date: '2026-03-18',
      time: '2:30 PM',
      type: 'In-person Visit',
      status: 'upcoming',
      duration: '45 mins',
      notes: 'Follow-up on ECG results'
    },
    {
      id: 3,
      doctor: 'Dr. Emily Rodriguez',
      specialty: 'Dermatology',
      date: '2026-02-20',
      time: '9:15 AM',
      type: 'Video Consultation',
      status: 'completed',
      duration: '30 mins',
      notes: 'Skin rash consultation'
    },
    {
      id: 4,
      doctor: 'Dr. James Wilson',
      specialty: 'Psychiatry',
      date: '2026-02-15',
      time: '11:00 AM',
      type: 'Therapy Session',
      status: 'completed',
      duration: '60 mins',
      notes: 'Bi-weekly therapy session'
    },
    {
      id: 5,
      doctor: 'Dr. Lisa Thompson',
      specialty: 'Pediatrics',
      date: '2026-01-28',
      time: '3:00 PM',
      type: 'Follow-up',
      status: 'cancelled',
      duration: '30 mins',
      notes: 'Cancelled due to scheduling conflict'
    }
  ])

  const filteredAppointments = appointments.filter(apt => apt.status === activeTab)

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming': return 'bg-blue-100 text-blue-800'
      case 'completed': return 'bg-green-100 text-green-800'
      case 'cancelled': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getTypeIcon = (type: string) => {
    if (type.includes('Video')) return '📹'
    if (type.includes('In-person')) return '🏥'
    if (type.includes('Therapy')) return '🧠'
    return '📋'
  }

  const handleBookAppointment = () => {
    if (!selectedDoctor || !selectedDate || !selectedTime) return
    const doc = availableDoctors.find(d => d.name === selectedDoctor)
    const newApt: Appointment = {
      id: appointments.length + 1,
      doctor: selectedDoctor,
      specialty: doc?.specialty || '',
      date: selectedDate,
      time: selectedTime,
      type: selectedType,
      status: 'upcoming',
      duration: selectedType === 'Therapy Session' ? '60 mins' : '30 mins',
      notes: bookingNotes
    }
    setAppointments(prev => [...prev, newApt])
    setBookingSuccess(true)
  }

  const handleCancelAppointment = (id: number) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status: 'cancelled' as const } : a))
  }

  const resetBooking = () => {
    setShowBookingModal(false)
    setBookingStep(1)
    setBookingSuccess(false)
    setSelectedDoctor('')
    setSelectedDate('')
    setSelectedTime('')
    setSelectedType('Video Consultation')
    setBookingNotes('')
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr + 'T00:00:00')
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-1">My Appointments</h1>
            <p className="text-gray-500">Manage your healthcare appointments and consultations</p>
          </div>
          <button
            onClick={() => setShowBookingModal(true)}
            className="flex items-center gap-2 bg-primary-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-primary-700 transition-all shadow-md hover:shadow-lg"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            Book Appointment
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total', count: appointments.length, icon: '📊', bg: 'bg-purple-50 border-purple-200', text: 'text-purple-700' },
            { label: 'Upcoming', count: appointments.filter(a => a.status === 'upcoming').length, icon: '📅', bg: 'bg-blue-50 border-blue-200', text: 'text-blue-700' },
            { label: 'Completed', count: appointments.filter(a => a.status === 'completed').length, icon: '✅', bg: 'bg-green-50 border-green-200', text: 'text-green-700' },
            { label: 'Cancelled', count: appointments.filter(a => a.status === 'cancelled').length, icon: '❌', bg: 'bg-red-50 border-red-200', text: 'text-red-700' },
          ].map((card) => (
            <div key={card.label} className={`${card.bg} border rounded-xl p-4`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{card.label}</p>
                  <p className={`text-2xl font-bold ${card.text}`}>{card.count}</p>
                </div>
                <span className="text-2xl">{card.icon}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Tab Panel */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200">
          <div className="border-b border-gray-200">
            <nav className="flex px-6 gap-1">
              {[
                { id: 'upcoming', name: 'Upcoming', icon: '📅' },
                { id: 'completed', name: 'Completed', icon: '✅' },
                { id: 'cancelled', name: 'Cancelled', icon: '❌' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-3.5 px-4 text-sm font-medium transition-all border-b-2 ${
                    activeTab === tab.id
                      ? 'border-primary-500 text-primary-600 bg-primary-50/50'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  } rounded-t-lg`}
                >
                  <span className="mr-1.5">{tab.icon}</span>
                  {tab.name} ({appointments.filter(a => a.status === tab.id).length})
                </button>
              ))}
            </nav>
          </div>
          
          <div className="p-6">
            {filteredAppointments.length > 0 ? (
              <div className="space-y-4">
                {filteredAppointments.map(appointment => (
                  <div key={appointment.id} className="bg-white border border-gray-200 rounded-xl p-5 hover:border-primary-200 hover:shadow-md transition-all">
                    <div className="flex flex-col md:flex-row justify-between gap-4">
                      <div className="flex gap-4 flex-1">
                        {/* Doctor Avatar */}
                        <div className="w-14 h-14 bg-gradient-to-br from-primary-100 to-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                          <span className="text-2xl">{getTypeIcon(appointment.type)}</span>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1 flex-wrap">
                            <h3 className="text-base font-semibold text-gray-900">{appointment.doctor}</h3>
                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                              {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                            </span>
                          </div>
                          <p className="text-sm text-primary-600 font-medium mb-1">{appointment.specialty}</p>
                          <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-500">
                            <span className="flex items-center gap-1">📅 {formatDate(appointment.date)}</span>
                            <span className="flex items-center gap-1">🕐 {appointment.time}</span>
                            <span className="flex items-center gap-1">⏱️ {appointment.duration}</span>
                            <span className="flex items-center gap-1">{getTypeIcon(appointment.type)} {appointment.type}</span>
                          </div>
                          {appointment.notes && (
                            <p className="text-xs text-gray-400 mt-2 italic">📝 {appointment.notes}</p>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 flex-shrink-0">
                        {appointment.status === 'upcoming' && (
                          <>
                            <button className="bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors shadow-sm">
                              {appointment.type.includes('Video') ? '📹 Join Call' : '🏥 Check In'}
                            </button>
                            <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                              Reschedule
                            </button>
                            <button
                              onClick={() => handleCancelAppointment(appointment.id)}
                              className="border border-red-200 text-red-600 px-3 py-2 rounded-lg text-sm font-medium hover:bg-red-50 transition-colors"
                            >
                              Cancel
                            </button>
                          </>
                        )}
                        {appointment.status === 'completed' && (
                          <>
                            <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                              📄 View Notes
                            </button>
                            <button
                              onClick={() => setShowBookingModal(true)}
                              className="bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors shadow-sm"
                            >
                              Book Follow-up
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="text-5xl mb-4">{activeTab === 'upcoming' ? '📅' : activeTab === 'completed' ? '✅' : '❌'}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  No {activeTab} appointments
                </h3>
                <p className="text-gray-500 mb-6 max-w-sm mx-auto">
                  {activeTab === 'upcoming' 
                    ? 'You have no upcoming appointments scheduled. Book one to get started with your health journey.' 
                    : `No ${activeTab} appointments found.`}
                </p>
                {activeTab === 'upcoming' && (
                  <button
                    onClick={() => setShowBookingModal(true)}
                    className="bg-primary-600 text-white px-6 py-2.5 rounded-xl hover:bg-primary-700 transition-colors shadow-md"
                  >
                    Book Your First Appointment
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Booking Modal */}
        {showBookingModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden">
              {/* Modal Header */}
              <div className="bg-gradient-to-r from-primary-600 to-purple-600 p-5 text-white">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-xl font-bold">Book Appointment</h2>
                    {!bookingSuccess && <p className="text-white/80 text-sm">Step {bookingStep} of 2</p>}
                  </div>
                  <button onClick={resetBooking} className="text-white/80 hover:text-white rounded-lg p-1">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
                </div>
                {!bookingSuccess && (
                  <div className="flex gap-2 mt-3">
                    <div className={`h-1.5 flex-1 rounded-full ${bookingStep >= 1 ? 'bg-white' : 'bg-white/30'}`} />
                    <div className={`h-1.5 flex-1 rounded-full ${bookingStep >= 2 ? 'bg-white' : 'bg-white/30'}`} />
                  </div>
                )}
              </div>

              <div className="p-6">
                {bookingSuccess ? (
                  <div className="text-center py-6">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-3xl">✅</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Appointment Booked!</h3>
                    <p className="text-gray-500 mb-4">Your appointment with <strong className="text-gray-900">{selectedDoctor}</strong> has been confirmed.</p>
                    <div className="bg-gray-50 rounded-xl p-4 text-left mb-6 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Date</span>
                        <span className="text-gray-900 font-medium">{formatDate(selectedDate)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Time</span>
                        <span className="text-gray-900 font-medium">{selectedTime}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Type</span>
                        <span className="text-gray-900 font-medium">{selectedType}</span>
                      </div>
                    </div>
                    <button onClick={resetBooking} className="w-full bg-primary-600 text-white py-2.5 rounded-xl font-semibold hover:bg-primary-700 transition-colors">
                      Done
                    </button>
                  </div>
                ) : bookingStep === 1 ? (
                  <div className="space-y-5">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Select Doctor</label>
                      <select
                        value={selectedDoctor}
                        onChange={(e) => setSelectedDoctor(e.target.value)}
                        className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-gray-900 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      >
                        <option value="">Choose a doctor...</option>
                        {availableDoctors.map(d => (
                          <option key={d.name} value={d.name}>{d.name} — {d.specialty}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Consultation Type</label>
                      <div className="grid grid-cols-2 gap-3">
                        {['Video Consultation', 'In-person Visit', 'Follow-up', 'Therapy Session'].map(t => (
                          <button
                            key={t}
                            onClick={() => setSelectedType(t)}
                            className={`p-3 rounded-xl border-2 text-sm font-medium transition-all ${
                              selectedType === t
                                ? 'border-primary-500 bg-primary-50 text-primary-700'
                                : 'border-gray-200 text-gray-600 hover:border-gray-300'
                            }`}
                          >
                            {t.includes('Video') ? '📹' : t.includes('In-person') ? '🏥' : t.includes('Therapy') ? '🧠' : '📋'} {t}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Notes (optional)</label>
                      <textarea
                        value={bookingNotes}
                        onChange={(e) => setBookingNotes(e.target.value)}
                        rows={2}
                        placeholder="Describe your concern..."
                        className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-none"
                      />
                    </div>
                    <button
                      onClick={() => selectedDoctor && setBookingStep(2)}
                      disabled={!selectedDoctor}
                      className="w-full bg-primary-600 text-white py-2.5 rounded-xl font-semibold hover:bg-primary-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                    >
                      Continue to Schedule →
                    </button>
                  </div>
                ) : (
                  <div className="space-y-5">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Pick a Date</label>
                      <input
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        min="2026-03-01"
                        className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-gray-900 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Pick a Time Slot</label>
                      <div className="grid grid-cols-4 gap-2">
                        {timeSlots.map(slot => (
                          <button
                            key={slot}
                            onClick={() => setSelectedTime(slot)}
                            className={`p-2 rounded-lg text-xs font-medium border transition-all ${
                              selectedTime === slot
                                ? 'border-primary-500 bg-primary-50 text-primary-700'
                                : 'border-gray-200 text-gray-600 hover:border-gray-300'
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-4 space-y-2">
                      <h4 className="text-sm font-semibold text-gray-700 mb-1">Booking Summary</h4>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Doctor</span>
                        <span className="text-gray-900 font-medium">{selectedDoctor}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Type</span>
                        <span className="text-gray-900 font-medium">{selectedType}</span>
                      </div>
                      {selectedDate && (
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Date</span>
                          <span className="text-gray-900 font-medium">{formatDate(selectedDate)}</span>
                        </div>
                      )}
                      {selectedTime && (
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Time</span>
                          <span className="text-gray-900 font-medium">{selectedTime}</span>
                        </div>
                      )}
                    </div>
                    <div className="flex gap-3">
                      <button
                        onClick={() => setBookingStep(1)}
                        className="flex-1 border border-gray-300 text-gray-700 py-2.5 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
                      >
                        ← Back
                      </button>
                      <button
                        onClick={handleBookAppointment}
                        disabled={!selectedDate || !selectedTime}
                        className="flex-1 bg-primary-600 text-white py-2.5 rounded-xl font-semibold hover:bg-primary-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                      >
                        Confirm Booking
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>
      
      <Footer />
    </div>
  )
}

export default AppointmentsPage