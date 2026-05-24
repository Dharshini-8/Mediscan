'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

interface ScanResult {
  medicationName: string
  dosage: string
  prescribedBy: string
  instructions: string
  warnings: string[]
  refillInfo: string
}

const PrescriptionScannerPage = () => {
  const [isScanning, setIsScanning] = useState(false)
  const [scanResult, setScanResult] = useState<ScanResult | null>(null)
  const [inputMode, setInputMode] = useState<'camera' | 'text'>('camera')
  const [textInput, setTextInput] = useState('')

  const mockScanResults: Record<string, ScanResult> = {
    amoxicillin: {
      medicationName: 'Amoxicillin',
      dosage: '500mg capsule — Take 1 capsule 3 times daily',
      prescribedBy: 'Dr. James Rodriguez',
      instructions: 'Take with or without food. Complete the full course even if feeling better. Space doses evenly (every 8 hours).',
      warnings: [
        'Do not take if allergic to penicillin or cephalosporins',
        'May reduce effectiveness of oral contraceptives',
        'Common side effects: nausea, diarrhea, rash',
        'Seek emergency help for severe allergic reaction (swelling, difficulty breathing)',
      ],
      refillInfo: 'No refills — antibiotics require a new prescription for each course.'
    },
    metformin: {
      medicationName: 'Metformin HCL',
      dosage: '500mg tablet — Take 1 tablet twice daily with meals',
      prescribedBy: 'Dr. David Okonkwo',
      instructions: 'Take with food to reduce stomach upset. Do not crush or chew extended-release tablets. Stay hydrated.',
      warnings: [
        'Avoid excessive alcohol — increased risk of lactic acidosis',
        'Report muscle pain, weakness, or difficulty breathing immediately',
        'May cause vitamin B12 deficiency with long-term use',
        'Inform your doctor before any surgery or imaging with contrast dye',
      ],
      refillInfo: '3 refills remaining. Next refill available: March 15, 2026.'
    },
    lisinopril: {
      medicationName: 'Lisinopril',
      dosage: '10mg tablet — Take 1 tablet once daily',
      prescribedBy: 'Dr. Sarah Chen',
      instructions: 'Take at the same time each day. Can be taken with or without food. Monitor blood pressure regularly.',
      warnings: [
        'May cause dizziness — stand up slowly from sitting/lying position',
        'Do NOT take if pregnant or planning to become pregnant',
        'Avoid potassium supplements and salt substitutes',
        'Report persistent dry cough or swelling of face/lips/tongue',
      ],
      refillInfo: '5 refills remaining. Next refill available: April 1, 2026.'
    },
  }

  const handleScan = () => {
    setIsScanning(true)
    setScanResult(null)

    setTimeout(() => {
      // Simulate OCR result — random from mock data
      const meds = Object.values(mockScanResults)
      const result = meds[Math.floor(Math.random() * meds.length)]
      setScanResult(result)
      setIsScanning(false)
    }, 3000)
  }

  const handleTextLookup = () => {
    if (!textInput.trim()) return
    setIsScanning(true)
    setScanResult(null)

    setTimeout(() => {
      const lower = textInput.toLowerCase()
      const found = Object.entries(mockScanResults).find(([key]) => lower.includes(key))
      if (found) {
        setScanResult(found[1])
      } else {
        setScanResult({
          medicationName: textInput,
          dosage: 'Information not found in database',
          prescribedBy: 'Unknown',
          instructions: 'We could not find detailed information for this medication. Please consult your pharmacist or doctor for proper instructions.',
          warnings: ['Always take medications exactly as prescribed', 'Do not share prescription medications with others', 'Store in a cool, dry place away from children'],
          refillInfo: 'Contact your pharmacy for refill information.'
        })
      }
      setIsScanning(false)
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-white">
      <Header />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">📷 Prescription Scanner</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Scan your prescription label or enter medication name to get detailed information, instructions, and safety warnings.
          </p>
        </div>

        {/* Input Mode Toggle */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-1 flex">
            <button onClick={() => setInputMode('camera')}
              className={`px-6 py-2.5 rounded-lg font-medium text-sm transition-colors ${
                inputMode === 'camera' ? 'bg-primary-600 text-white' : 'text-gray-600 hover:bg-gray-50'
              }`}>
              📷 Camera Scan
            </button>
            <button onClick={() => setInputMode('text')}
              className={`px-6 py-2.5 rounded-lg font-medium text-sm transition-colors ${
                inputMode === 'text' ? 'bg-primary-600 text-white' : 'text-gray-600 hover:bg-gray-50'
              }`}>
              ⌨️ Text Lookup
            </button>
          </div>
        </div>

        {/* Camera Mode */}
        {inputMode === 'camera' && (
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center mb-8">
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 mb-6 bg-gray-50 relative overflow-hidden">
              {isScanning ? (
                <div>
                  <div className="animate-pulse">
                    <div className="w-full h-1 bg-primary-500 absolute top-0 left-0 animate-scan" />
                  </div>
                  <svg className="w-16 h-16 text-primary-400 mx-auto mb-3 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <p className="text-primary-600 font-medium">Scanning prescription...</p>
                  <p className="text-xs text-gray-400 mt-1">Using OCR to read label text</p>
                </div>
              ) : (
                <div>
                  <svg className="w-16 h-16 text-gray-400 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <p className="text-gray-500 mb-2">Position prescription label in frame</p>
                  <p className="text-xs text-gray-400">Ensure good lighting and legible text</p>
                </div>
              )}
            </div>
            <button onClick={handleScan} disabled={isScanning}
              className="bg-primary-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-primary-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors">
              {isScanning ? 'Scanning...' : 'Start Scan'}
            </button>
          </div>
        )}

        {/* Text Mode */}
        {inputMode === 'text' && (
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <h3 className="font-bold text-gray-900 mb-4">Enter Medication Name</h3>
            <div className="flex space-x-3">
              <input type="text" value={textInput} onChange={e => setTextInput(e.target.value)}
                className="flex-1 border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                placeholder="e.g., Amoxicillin, Metformin, Lisinopril..."
                onKeyDown={e => e.key === 'Enter' && handleTextLookup()} />
              <button onClick={handleTextLookup} disabled={!textInput.trim() || isScanning}
                className="bg-primary-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary-700 disabled:bg-gray-300 transition-colors">
                {isScanning ? 'Looking up...' : 'Look Up'}
              </button>
            </div>
            <div className="mt-4">
              <p className="text-xs text-gray-500 mb-2">Quick lookup:</p>
              <div className="flex flex-wrap gap-2">
                {['Amoxicillin', 'Metformin', 'Lisinopril'].map(med => (
                  <button key={med} onClick={() => { setTextInput(med); }}
                    className="px-3 py-1 bg-gray-100 hover:bg-primary-50 hover:text-primary-600 rounded-full text-sm transition-colors">
                    {med}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Scan Results */}
        {scanResult && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{scanResult.medicationName}</h2>
                  <p className="text-sm text-gray-600 mt-1">Prescribed by {scanResult.prescribedBy}</p>
                </div>
                <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">Identified</span>
              </div>

              <div className="space-y-4">
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                  <h4 className="font-semibold text-blue-800 mb-1">💊 Dosage</h4>
                  <p className="text-sm text-blue-700">{scanResult.dosage}</p>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                  <h4 className="font-semibold text-green-800 mb-1">📋 Instructions</h4>
                  <p className="text-sm text-green-700">{scanResult.instructions}</p>
                </div>

                <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                  <h4 className="font-semibold text-red-800 mb-2">⚠️ Warnings</h4>
                  <ul className="space-y-1.5">
                    {scanResult.warnings.map((w, i) => (
                      <li key={i} className="text-sm text-red-700 flex items-start">
                        <span className="text-red-500 mr-2">&#8226;</span>{w}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                  <h4 className="font-semibold text-gray-800 mb-1">🔄 Refill Information</h4>
                  <p className="text-sm text-gray-700">{scanResult.refillInfo}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button onClick={() => setScanResult(null)} className="px-5 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors">
                Scan Another
              </button>
              <button className="px-5 py-2 border border-primary-600 text-primary-600 rounded-lg font-medium hover:bg-primary-50 transition-colors">
                Save to Records
              </button>
              <button className="px-5 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                Check Interactions
              </button>
            </div>
          </div>
        )}

        {/* Disclaimer */}
        <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-xl p-4">
          <p className="text-sm text-yellow-800">
            <strong>Disclaimer:</strong> This scanner provides general medication information for educational purposes only.
            Always follow your prescribing doctor&apos;s and pharmacist&apos;s specific instructions. Report side effects to your healthcare provider.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default PrescriptionScannerPage
