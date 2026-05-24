'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

interface Medication {
  id: string
  name: string
  dosage: string
  frequency: string
  timeOfDay: string[]
  startDate: string
  endDate: string | null
  prescribedBy: string
  purpose: string
  sideEffects: string[]
  refillDate: string
  remaining: number
  active: boolean
}

const MedicationTrackerPage = () => {
  const [medications, setMedications] = useState<Medication[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'active' | 'inactive'>('all')
  const [showAddForm, setShowAddForm] = useState(false)
  const [newMed, setNewMed] = useState({ name: '', dosage: '', frequency: 'Once daily', timeOfDay: ['morning'], purpose: '', prescribedBy: '' })
  const [checkedToday, setCheckedToday] = useState<Record<string, boolean>>({})

  useEffect(() => {
    const fetchMeds = async () => {
      try {
        const params = filter === 'all' ? '' : `?active=${filter === 'active'}`
        const res = await fetch(`/api/medications${params}`)
        const data = await res.json()
        if (data.success) setMedications(data.data)
      } catch (error) {
        console.error('Failed to fetch medications:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchMeds()
  }, [filter])

  const handleAddMedication = async () => {
    try {
      const res = await fetch('/api/medications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newMed,
          startDate: new Date().toISOString().split('T')[0],
          endDate: null,
          sideEffects: [],
          refillDate: '',
          remaining: 30,
        })
      })
      const data = await res.json()
      if (data.success) {
        setMedications(prev => [...prev, data.data])
        setShowAddForm(false)
        setNewMed({ name: '', dosage: '', frequency: 'Once daily', timeOfDay: ['morning'], purpose: '', prescribedBy: '' })
      }
    } catch (error) {
      console.error('Failed to add medication:', error)
    }
  }

  const toggleCheck = (medId: string) => {
    setCheckedToday(prev => ({ ...prev, [medId]: !prev[medId] }))
  }

  const getTimeIcon = (time: string) => {
    switch (time) {
      case 'morning': return '🌅'
      case 'afternoon': return '☀️'
      case 'evening': return '🌆'
      case 'night': return '🌙'
      default: return '⏰'
    }
  }

  const activeMeds = medications.filter(m => m.active)
  const todayProgress = activeMeds.length > 0
    ? Math.round((Object.values(checkedToday).filter(Boolean).length / activeMeds.length) * 100)
    : 0

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white">
      <Header />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">💊 Medication Tracker</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Keep track of your medications, set reminders, and never miss a dose. Your health journey, organized.
          </p>
        </div>

        {/* Today's Progress */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">Today&apos;s Medications</h2>
            <div className="text-right">
              <span className="text-3xl font-bold text-primary-600">{todayProgress}%</span>
              <p className="text-xs text-gray-500">completed today</p>
            </div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
            <div className="bg-primary-600 h-3 rounded-full transition-all duration-500" style={{ width: `${todayProgress}%` }} />
          </div>

          {loading ? (
            <div className="text-center py-8">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
              <p className="mt-2 text-gray-500">Loading medications...</p>
            </div>
          ) : (
            <div className="space-y-3">
              {activeMeds.map(med => (
                <div key={med.id} className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                  checkedToday[med.id] ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'
                }`}>
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => toggleCheck(med.id)}
                      className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all ${
                        checkedToday[med.id] ? 'bg-green-500 border-green-500 text-white' : 'border-gray-300 hover:border-primary-500'
                      }`}
                    >
                      {checkedToday[med.id] && (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </button>
                    <div>
                      <p className={`font-semibold ${checkedToday[med.id] ? 'text-green-700 line-through' : 'text-gray-900'}`}>
                        {med.name} — {med.dosage}
                      </p>
                      <p className="text-sm text-gray-500">
                        {med.frequency} · {med.timeOfDay.map(t => `${getTimeIcon(t)} ${t}`).join(', ')}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500">{med.purpose}</p>
                    {med.remaining <= 10 && (
                      <p className="text-xs text-red-600 font-medium mt-1">⚠️ {med.remaining} pills left</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Filter + Add */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex space-x-2">
            {(['all', 'active', 'inactive'] as const).map(f => (
              <button key={f} onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filter === f ? 'bg-primary-600 text-white' : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
                }`}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
          <button onClick={() => setShowAddForm(!showAddForm)}
            className="bg-primary-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-primary-700 transition-colors"
          >
            + Add Medication
          </button>
        </div>

        {/* Add Form */}
        {showAddForm && (
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Add New Medication</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Medication Name</label>
                <input type="text" value={newMed.name} onChange={e => setNewMed({...newMed, name: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500" placeholder="e.g., Ibuprofen" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Dosage</label>
                <input type="text" value={newMed.dosage} onChange={e => setNewMed({...newMed, dosage: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500" placeholder="e.g., 200mg" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Frequency</label>
                <select value={newMed.frequency} onChange={e => setNewMed({...newMed, frequency: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500">
                  <option>Once daily</option><option>Twice daily</option><option>Three times daily</option><option>As needed</option><option>Weekly</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Purpose</label>
                <input type="text" value={newMed.purpose} onChange={e => setNewMed({...newMed, purpose: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500" placeholder="e.g., Pain relief" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Prescribed By</label>
                <input type="text" value={newMed.prescribedBy} onChange={e => setNewMed({...newMed, prescribedBy: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500" placeholder="e.g., Dr. Smith or Self" />
              </div>
            </div>
            <div className="flex justify-end space-x-3 mt-6">
              <button onClick={() => setShowAddForm(false)} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">Cancel</button>
              <button onClick={handleAddMedication} disabled={!newMed.name || !newMed.dosage}
                className="px-6 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 disabled:bg-gray-300 transition-colors">
                Save Medication
              </button>
            </div>
          </div>
        )}

        {/* Medication Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {medications.map(med => (
            <div key={med.id} className={`bg-white rounded-xl shadow-sm border p-5 ${!med.active ? 'opacity-60' : ''}`}>
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-bold text-gray-900">{med.name}</h3>
                  <p className="text-sm text-gray-600">{med.dosage} · {med.frequency}</p>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  med.active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'
                }`}>
                  {med.active ? 'Active' : 'Completed'}
                </span>
              </div>
              <div className="space-y-1 text-sm text-gray-600">
                <p><strong>Purpose:</strong> {med.purpose}</p>
                <p><strong>Prescribed by:</strong> {med.prescribedBy}</p>
                <p><strong>Schedule:</strong> {med.timeOfDay.map(t => `${getTimeIcon(t)} ${t}`).join(', ')}</p>
                <p><strong>Started:</strong> {med.startDate}{med.endDate ? ` — Ended: ${med.endDate}` : ''}</p>
                {med.sideEffects.length > 0 && (
                  <p><strong>Side effects:</strong> {med.sideEffects.join(', ')}</p>
                )}
                {med.active && med.remaining > 0 && (
                  <div className="mt-2">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span>Remaining: {med.remaining} pills</span>
                      {med.refillDate && <span>Refill by: {med.refillDate}</span>}
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                      <div className={`h-1.5 rounded-full ${med.remaining > 20 ? 'bg-green-500' : med.remaining > 10 ? 'bg-yellow-500' : 'bg-red-500'}`}
                        style={{ width: `${Math.min((med.remaining / 90) * 100, 100)}%` }} />
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Safety Notice */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-4">
          <p className="text-sm text-blue-800">
            <strong>💡 Reminder:</strong> Always take medications as prescribed by your healthcare provider.
            Do not adjust dosages without consulting your doctor. Store medications properly and check expiration dates regularly.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default MedicationTrackerPage
