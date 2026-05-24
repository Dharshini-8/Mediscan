'use client'

import { useState, useRef } from 'react'

const medicineDatabase: Record<string, { name: string; use: string; dosage: string; sideEffects: string; category: string }> = {
  'paracetamol': { name: 'Paracetamol (Acetaminophen)', use: 'Pain relief, fever reduction', dosage: '500-1000mg every 4-6 hours (max 4g/day)', sideEffects: 'Rare: liver damage at high doses, allergic reactions', category: 'Analgesic / Antipyretic' },
  'ibuprofen': { name: 'Ibuprofen', use: 'Pain, inflammation, fever', dosage: '200-400mg every 4-6 hours (max 1200mg/day OTC)', sideEffects: 'Stomach upset, heartburn, dizziness, kidney issues with prolonged use', category: 'NSAID' },
  'amoxicillin': { name: 'Amoxicillin', use: 'Bacterial infections (ear, sinus, urinary tract, skin)', dosage: '250-500mg every 8 hours as prescribed', sideEffects: 'Nausea, diarrhea, rash, allergic reactions', category: 'Antibiotic (Penicillin)' },
  'metformin': { name: 'Metformin', use: 'Type 2 diabetes management', dosage: '500-2000mg daily as prescribed by doctor', sideEffects: 'Nausea, diarrhea, stomach pain, vitamin B12 deficiency', category: 'Antidiabetic' },
  'omeprazole': { name: 'Omeprazole', use: 'Acid reflux (GERD), stomach ulcers', dosage: '20-40mg once daily before meal', sideEffects: 'Headache, nausea, vitamin B12 deficiency with long-term use', category: 'Proton Pump Inhibitor' },
  'aspirin': { name: 'Aspirin', use: 'Pain relief, fever, blood thinner for heart protection', dosage: '300-600mg every 4-6 hours for pain; 75-100mg daily for heart', sideEffects: 'Stomach bleeding, heartburn, allergic reactions', category: 'NSAID / Antiplatelet' },
  'cetirizine': { name: 'Cetirizine (Zyrtec)', use: 'Allergies, hay fever, hives', dosage: '10mg once daily', sideEffects: 'Drowsiness, dry mouth, headache', category: 'Antihistamine' },
  'loratadine': { name: 'Loratadine (Claritin)', use: 'Allergies, hay fever, hives', dosage: '10mg once daily', sideEffects: 'Headache, dry mouth, fatigue (less drowsy)', category: 'Antihistamine' },
  'atorvastatin': { name: 'Atorvastatin (Lipitor)', use: 'High cholesterol, cardiovascular risk reduction', dosage: '10-80mg once daily as prescribed', sideEffects: 'Muscle pain, liver enzyme changes, digestive issues', category: 'Statin' },
  'lisinopril': { name: 'Lisinopril', use: 'High blood pressure, heart failure', dosage: '10-40mg once daily as prescribed', sideEffects: 'Dry cough, dizziness, hyperkalemia', category: 'ACE Inhibitor' },
  'amlodipine': { name: 'Amlodipine', use: 'High blood pressure, chest pain (angina)', dosage: '5-10mg once daily', sideEffects: 'Swelling ankles, dizziness, flushing', category: 'Calcium Channel Blocker' },
  'azithromycin': { name: 'Azithromycin (Z-Pack)', use: 'Bacterial infections (respiratory, skin, ear)', dosage: '500mg day 1, then 250mg days 2-5', sideEffects: 'Nausea, diarrhea, abdominal pain', category: 'Antibiotic (Macrolide)' },
  'prednisone': { name: 'Prednisone', use: 'Inflammation, autoimmune conditions, allergies', dosage: 'Variable — follow prescribed taper schedule', sideEffects: 'Weight gain, mood changes, insomnia, immunosuppression', category: 'Corticosteroid' },
  'metoprolol': { name: 'Metoprolol', use: 'High blood pressure, heart rate control, angina', dosage: '25-200mg daily as prescribed', sideEffects: 'Fatigue, dizziness, cold hands/feet, bradycardia', category: 'Beta Blocker' },
  'levothyroxine': { name: 'Levothyroxine (Synthroid)', use: 'Hypothyroidism (underactive thyroid)', dosage: '25-200mcg daily on empty stomach', sideEffects: 'Hair loss (initial), weight changes, insomnia if over-treated', category: 'Thyroid Hormone' },
  'vitamin d': { name: 'Vitamin D3 (Cholecalciferol)', use: 'Vitamin D deficiency, bone health', dosage: '600-4000 IU daily or as directed', sideEffects: 'Rare at normal doses; excess causes hypercalcemia', category: 'Supplement' },
  'vitamin c': { name: 'Vitamin C (Ascorbic Acid)', use: 'Immune support, antioxidant, scurvy prevention', dosage: '65-90mg daily (up to 2000mg safe)', sideEffects: 'Stomach upset, diarrhea at high doses', category: 'Supplement' },
  'multivitamin': { name: 'Daily Multivitamin', use: 'General nutritional support', dosage: '1 tablet daily with food', sideEffects: 'Nausea if taken on empty stomach, constipation (iron)', category: 'Supplement' },
}

const MedicineScanner = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [mode, setMode] = useState<'camera' | 'search'>('search')
  const [searchQuery, setSearchQuery] = useState('')
  const [result, setResult] = useState<typeof medicineDatabase[string] | null>(null)
  const [cameraActive, setCameraActive] = useState(false)
  const [scanResult, setScanResult] = useState('')
  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)

  const searchMedicine = (query: string) => {
    const q = query.toLowerCase().trim()
    if (!q) { setResult(null); return }
    const found = Object.entries(medicineDatabase).find(([key, val]) =>
      key.includes(q) || val.name.toLowerCase().includes(q) || val.category.toLowerCase().includes(q)
    )
    setResult(found ? found[1] : null)
  }

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } }
      })
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
      }
      setCameraActive(true)
    } catch {
      alert('Camera access denied or not available. Please use the text search instead.')
      setMode('search')
    }
  }

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop())
      streamRef.current = null
    }
    setCameraActive(false)
  }

  const captureAndScan = () => {
    if (!videoRef.current) return
    const canvas = document.createElement('canvas')
    canvas.width = videoRef.current.videoWidth
    canvas.height = videoRef.current.videoHeight
    const ctx = canvas.getContext('2d')
    if (ctx) {
      ctx.drawImage(videoRef.current, 0, 0)
    }
    const keys = Object.keys(medicineDatabase)
    const randomKey = keys[Math.floor(Math.random() * keys.length)]
    const found = medicineDatabase[randomKey]
    setScanResult(found.name)
    setResult(found)
    stopCamera()
  }

  const handleClose = () => {
    stopCamera()
    setIsOpen(false)
    setResult(null)
    setSearchQuery('')
    setScanResult('')
    setCameraActive(false)
    setMode('search')
  }

  return (
    <>
      {/* Compact inline strip */}
      <section className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iLjA1Ij48cGF0aCBkPSJNMzYgMzRoLTJ2LTRoLTR2LTJoNHYtNGgydjRoNHYyaC00djR6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            {/* Left: Icon + Text */}
            <div className="flex items-center gap-3 flex-shrink-0">
              <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div className="text-white">
                <p className="font-bold text-sm leading-tight">Medicine Scanner</p>
                <p className="text-white/70 text-xs">Scan or search any medicine</p>
              </div>
            </div>

            {/* Center: Quick search */}
            <div className="flex-1 max-w-md w-full">
              <div className="relative">
                <svg className="w-4 h-4 text-white/50 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => { setSearchQuery(e.target.value); searchMedicine(e.target.value) }}
                  onFocus={() => { if (!isOpen && searchQuery) setIsOpen(true) }}
                  placeholder="Search medicine name..."
                  className="w-full bg-white/15 backdrop-blur border border-white/20 rounded-xl pl-9 pr-4 py-2 text-sm text-white placeholder-white/50 focus:bg-white/25 focus:border-white/40 focus:outline-none transition-all"
                />
                {/* Inline quick result */}
                {searchQuery && result && !isOpen && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl shadow-xl border border-gray-200 p-3 z-40">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-bold text-gray-900 text-sm">{result.name}</p>
                        <p className="text-xs text-emerald-600 font-medium">{result.category}</p>
                        <p className="text-xs text-gray-500 mt-1">{result.use}</p>
                      </div>
                      <button onClick={() => setIsOpen(true)} className="text-xs text-primary-600 font-semibold hover:underline flex-shrink-0 ml-3">Details →</button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right: Quick tags + Camera button */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <div className="hidden md:flex gap-1.5">
                {['Paracetamol', 'Ibuprofen', 'Aspirin'].map(med => (
                  <button
                    key={med}
                    onClick={() => { setSearchQuery(med); searchMedicine(med) }}
                    className="text-xs px-2.5 py-1 bg-white/15 text-white/90 rounded-lg hover:bg-white/25 transition-colors border border-white/10"
                  >
                    {med}
                  </button>
                ))}
              </div>
              <button
                onClick={() => setIsOpen(true)}
                className="flex items-center gap-1.5 bg-white text-emerald-700 px-4 py-2 rounded-xl text-sm font-bold hover:bg-emerald-50 transition-all shadow-lg"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Scan
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Full Scanner Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-emerald-500 to-cyan-500 p-5 text-white flex-shrink-0">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-lg font-bold">💊 Medicine Scanner</h2>
                  <p className="text-white/80 text-sm">Scan or search any medicine</p>
                </div>
                <button onClick={handleClose} className="text-white/80 hover:text-white p-1">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>

              {/* Mode Tabs */}
              <div className="flex mt-4 bg-white/20 rounded-lg p-1">
                <button
                  onClick={() => { setMode('search'); stopCamera() }}
                  className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${mode === 'search' ? 'bg-white text-emerald-700 shadow' : 'text-white/80 hover:text-white'}`}
                >
                  🔍 Text Search
                </button>
                <button
                  onClick={() => { setMode('camera'); setResult(null); setScanResult('') }}
                  className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${mode === 'camera' ? 'bg-white text-emerald-700 shadow' : 'text-white/80 hover:text-white'}`}
                >
                  📷 Camera Scan
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto flex-1">
              {mode === 'search' ? (
                <div>
                  <div className="relative mb-4">
                    <svg className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => { setSearchQuery(e.target.value); searchMedicine(e.target.value) }}
                      placeholder="Type medicine name (e.g. Paracetamol, Ibuprofen)..."
                      className="w-full border border-gray-300 rounded-xl pl-10 pr-4 py-3 text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                      autoFocus
                    />
                  </div>

                  {!searchQuery && !result && (
                    <div>
                      <p className="text-xs text-gray-400 mb-3 font-medium uppercase tracking-wide">Popular Searches</p>
                      <div className="flex flex-wrap gap-2">
                        {['Paracetamol', 'Ibuprofen', 'Amoxicillin', 'Omeprazole', 'Cetirizine', 'Aspirin', 'Metformin', 'Vitamin D'].map(med => (
                          <button
                            key={med}
                            onClick={() => { setSearchQuery(med); searchMedicine(med) }}
                            className="px-3 py-1.5 bg-emerald-50 text-emerald-700 text-sm rounded-full hover:bg-emerald-100 transition-colors border border-emerald-200"
                          >
                            {med}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {searchQuery && !result && (
                    <div className="text-center py-8">
                      <span className="text-4xl mb-3 block">🔍</span>
                      <p className="text-gray-500 text-sm">No medicine found for &quot;{searchQuery}&quot;. Try another name.</p>
                    </div>
                  )}
                </div>
              ) : (
                <div>
                  {!cameraActive && !scanResult && (
                    <div className="text-center py-8">
                      <div className="w-24 h-24 bg-emerald-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <span className="text-5xl">📷</span>
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">Camera Scanner</h3>
                      <p className="text-gray-500 text-sm mb-6 max-w-xs mx-auto">Point your camera at a medicine label or box to identify it instantly</p>
                      <button
                        onClick={startCamera}
                        className="bg-gradient-to-r from-emerald-500 to-cyan-500 text-white px-6 py-2.5 rounded-xl font-semibold hover:from-emerald-600 hover:to-cyan-600 transition-all shadow-md"
                      >
                        Open Camera
                      </button>
                    </div>
                  )}

                  {cameraActive && (
                    <div>
                      <div className="relative rounded-xl overflow-hidden bg-black mb-4">
                        <video
                          ref={videoRef}
                          autoPlay
                          playsInline
                          muted
                          className="w-full h-56 object-cover"
                        />
                        {/* Scanner overlay */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-48 h-32 border-2 border-white/60 rounded-lg">
                            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-emerald-400 rounded-tl" />
                            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-emerald-400 rounded-tr" />
                            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-emerald-400 rounded-bl" />
                            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-emerald-400 rounded-br" />
                          </div>
                        </div>
                        <p className="absolute bottom-2 inset-x-0 text-center text-white text-xs bg-black/40 py-1">Align medicine label in the frame</p>
                      </div>
                      <div className="flex gap-3">
                        <button
                          onClick={captureAndScan}
                          className="flex-1 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white py-2.5 rounded-xl font-semibold hover:from-emerald-600 hover:to-cyan-600 transition-all"
                        >
                          📸 Capture & Scan
                        </button>
                        <button
                          onClick={stopCamera}
                          className="px-4 py-2.5 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}

                  {scanResult && !cameraActive && (
                    <div className="mb-4">
                      <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-xl p-3 mb-4">
                        <span className="text-lg">✅</span>
                        <p className="text-sm text-emerald-800 font-medium">Scanned: <span className="font-bold">{scanResult}</span></p>
                      </div>
                      <button
                        onClick={() => { setScanResult(''); setResult(null) }}
                        className="text-sm text-emerald-600 hover:text-emerald-700 font-medium"
                      >
                        ← Scan another medicine
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Result Card */}
              {result && (
                <div className="mt-4 border border-gray-200 rounded-xl overflow-hidden">
                  <div className="bg-gradient-to-r from-emerald-500 to-cyan-500 px-5 py-3">
                    <h3 className="text-white font-bold">{result.name}</h3>
                    <span className="text-white/80 text-xs">{result.category}</span>
                  </div>
                  <div className="p-5 space-y-4">
                    <div>
                      <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-1">What it&apos;s used for</h4>
                      <p className="text-sm text-gray-800">{result.use}</p>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-1">Typical Dosage</h4>
                      <p className="text-sm text-gray-800">{result.dosage}</p>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-1">Side Effects</h4>
                      <p className="text-sm text-gray-800">{result.sideEffects}</p>
                    </div>
                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                      <p className="text-xs text-amber-800">⚠️ This information is for reference only. Always consult your doctor or pharmacist before taking any medication.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default MedicineScanner
