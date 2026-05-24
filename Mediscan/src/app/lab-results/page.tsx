'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

interface LabResult {
  id: string
  testName: string
  date: string
  category: string
  results: { parameter: string; value: string; unit: string; normalRange: string; status: 'normal' | 'low' | 'high' }[]
  orderedBy: string
  lab: string
}

const LabResultsPage = () => {
  const [labResults, setLabResults] = useState<LabResult[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [categories, setCategories] = useState<string[]>([])
  const [expandedId, setExpandedId] = useState<string | null>(null)

  useEffect(() => {
    const fetchLabs = async () => {
      try {
        const params = selectedCategory !== 'all' ? `?category=${encodeURIComponent(selectedCategory)}` : ''
        const res = await fetch(`/api/lab-results${params}`)
        const data = await res.json()
        if (data.success) {
          setLabResults(data.data)
          if (data.categories) setCategories(data.categories)
        }
      } catch (error) {
        console.error('Failed to fetch labs:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchLabs()
  }, [selectedCategory])

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'normal': return 'bg-green-100 text-green-800'
      case 'low': return 'bg-blue-100 text-blue-800'
      case 'high': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const totalParams = labResults.reduce((sum, l) => sum + l.results.length, 0)
  const abnormalParams = labResults.reduce((sum, l) => sum + l.results.filter(r => r.status !== 'normal').length, 0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-white">
      <Header />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">🧪 Lab Results</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            View your lab test results with detailed breakdowns, normal ranges, and status indicators.
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 text-center">
            <p className="text-3xl font-bold text-primary-600">{labResults.length}</p>
            <p className="text-sm text-gray-600">Total Tests</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 text-center">
            <p className="text-3xl font-bold text-green-600">{totalParams - abnormalParams}</p>
            <p className="text-sm text-gray-600">Normal Results</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 text-center">
            <p className="text-3xl font-bold text-red-600">{abnormalParams}</p>
            <p className="text-sm text-gray-600">Flagged Results</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 text-center">
            <p className="text-3xl font-bold text-gray-600">{categories.length}</p>
            <p className="text-sm text-gray-600">Categories</p>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-6">
          <button onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedCategory === 'all' ? 'bg-primary-600 text-white' : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
            }`}>All</button>
          {categories.map(cat => (
            <button key={cat} onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedCategory === cat ? 'bg-primary-600 text-white' : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
              }`}>{cat}</button>
          ))}
        </div>

        {/* Lab Results */}
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-10 w-10 border-b-2 border-primary-600"></div>
            <p className="mt-3 text-gray-500">Loading lab results...</p>
          </div>
        ) : (
          <div className="space-y-4">
            {labResults.map(lab => (
              <div key={lab.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <button
                  onClick={() => setExpandedId(prev => prev === lab.id ? null : lab.id)}
                  className="w-full text-left p-5 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-bold text-gray-900">{lab.testName}</h3>
                      <p className="text-sm text-gray-500">{lab.date} · {lab.lab} · Ordered by {lab.orderedBy}</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">{lab.category}</span>
                      {lab.results.some(r => r.status !== 'normal') && (
                        <span className="px-2 py-1 bg-red-100 text-red-800 rounded-full text-xs font-medium">
                          {lab.results.filter(r => r.status !== 'normal').length} flagged
                        </span>
                      )}
                      <svg className={`w-5 h-5 text-gray-400 transition-transform ${expandedId === lab.id ? 'rotate-180' : ''}`}
                        fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </button>

                {expandedId === lab.id && (
                  <div className="border-t border-gray-200 p-5">
                    <table className="w-full">
                      <thead>
                        <tr className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                          <th className="pb-3">Parameter</th>
                          <th className="pb-3">Value</th>
                          <th className="pb-3">Unit</th>
                          <th className="pb-3">Normal Range</th>
                          <th className="pb-3">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {lab.results.map((r, i) => (
                          <tr key={i} className={r.status !== 'normal' ? 'bg-red-50/50' : ''}>
                            <td className="py-2.5 font-medium text-gray-900 text-sm">{r.parameter}</td>
                            <td className={`py-2.5 text-sm font-semibold ${r.status === 'high' ? 'text-red-600' : r.status === 'low' ? 'text-blue-600' : 'text-gray-900'}`}>
                              {r.value} {r.status === 'high' ? '↑' : r.status === 'low' ? '↓' : ''}
                            </td>
                            <td className="py-2.5 text-sm text-gray-600">{r.unit}</td>
                            <td className="py-2.5 text-sm text-gray-600">{r.normalRange}</td>
                            <td className="py-2.5">
                              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusBadge(r.status)}`}>
                                {r.status.charAt(0).toUpperCase() + r.status.slice(1)}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-4">
          <p className="text-sm text-blue-800">
            <strong>💡 Understanding your results:</strong> Values outside the normal range are flagged with ↑ (high) or ↓ (low).
            A single abnormal result does not necessarily indicate a problem. Discuss flagged results with your doctor
            who will consider your full health picture.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default LabResultsPage
