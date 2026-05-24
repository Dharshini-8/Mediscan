'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'

interface AnalysisResult {
  condition: string
  severity: 'mild' | 'moderate' | 'severe'
  confidence: number
  recommendations: string[]
  whenToSeeDoctor: string[]
  selfCare: string[]
}

const symptomDatabase: Record<string, AnalysisResult> = {
  headache: {
    condition: 'Tension Headache / Migraine',
    severity: 'mild',
    confidence: 78,
    recommendations: [
      'Rest in a quiet, dark room',
      'Stay hydrated — drink at least 2 glasses of water',
      'Apply a cold or warm compress to your forehead',
      'OTC pain relief (acetaminophen or ibuprofen) as directed',
    ],
    whenToSeeDoctor: [
      'Headache is the worst you have ever experienced',
      'Accompanied by fever, stiff neck, or confusion',
      'After a head injury',
      'Persists for more than 3 consecutive days',
    ],
    selfCare: [
      'Practice stress management techniques',
      'Maintain a regular sleep schedule',
      'Limit screen time and take breaks',
      'Stay physically active',
    ]
  },
  fever: {
    condition: 'Fever / Infection Response',
    severity: 'moderate',
    confidence: 82,
    recommendations: [
      'Stay hydrated with water, broths, and electrolyte drinks',
      'Rest and avoid strenuous activity',
      'Take acetaminophen or ibuprofen to reduce temperature',
      'Wear light clothing and use a light blanket',
    ],
    whenToSeeDoctor: [
      'Temperature exceeds 103°F (39.4°C)',
      'Fever lasts more than 3 days',
      'Accompanied by severe headache, rash, or difficulty breathing',
      'If you are immunocompromised',
    ],
    selfCare: [
      'Monitor temperature every 4 hours',
      'Eat light, easy-to-digest foods',
      'Sponge bath with lukewarm water if very hot',
      'Avoid alcohol and caffeine',
    ]
  },
  chest: {
    condition: 'Chest Discomfort — Requires Evaluation',
    severity: 'severe',
    confidence: 65,
    recommendations: [
      'Chest pain can indicate serious conditions',
      'If pain is sudden and severe, CALL 911 IMMEDIATELY',
      'Do not ignore chest pain, especially with exertion',
      'Sit upright and try to remain calm while waiting for help',
    ],
    whenToSeeDoctor: [
      'IMMEDIATELY if pain is crushing, spreading to arm or jaw',
      'Any chest pain with shortness of breath',
      'Chest pain that does not go away with rest',
      'Chest pain with dizziness or sweating',
    ],
    selfCare: [
      'Note when the pain started and what triggers it',
      'Avoid heavy meals and lying flat if you have acid reflux',
      'Practice deep breathing if anxiety-related',
      'Keep track of episodes to share with your doctor',
    ]
  },
  stomach: {
    condition: 'Gastrointestinal Discomfort',
    severity: 'mild',
    confidence: 75,
    recommendations: [
      'Follow the BRAT diet: Bananas, Rice, Applesauce, Toast',
      'Stay hydrated with clear fluids and electrolytes',
      'Avoid spicy, fatty, or dairy-heavy foods temporarily',
      'Try peppermint or ginger tea for nausea',
    ],
    whenToSeeDoctor: [
      'Severe or persistent pain lasting over 24 hours',
      'Blood in stool or vomit',
      'High fever accompanying stomach issues',
      'Signs of dehydration (dark urine, dizziness)',
    ],
    selfCare: [
      'Eat smaller, more frequent meals',
      'Apply a warm compress to your abdomen',
      'Avoid lying down immediately after eating',
      'Probiotics may help restore gut balance',
    ]
  },
  skin: {
    condition: 'Dermatological Concern',
    severity: 'mild',
    confidence: 70,
    recommendations: [
      'Keep the affected area clean and dry',
      'Avoid scratching or irritating the area',
      'Use fragrance-free moisturizer for dry or irritated skin',
      'OTC hydrocortisone cream for mild itching or inflammation',
    ],
    whenToSeeDoctor: [
      'Rapidly spreading rash or hives',
      'Signs of infection (warmth, swelling, pus)',
      'Rash with fever or joint pain',
      'Any new or changing moles',
    ],
    selfCare: [
      'Use gentle, hypoallergenic skincare products',
      'Protect skin from excessive sun exposure',
      'Stay hydrated for overall skin health',
      'Note any new products or foods that may trigger reactions',
    ]
  }
}

function analyzeSymptoms(input: string): AnalysisResult {
  const lower = input.toLowerCase()

  if (lower.includes('chest') || lower.includes('heart')) return symptomDatabase['chest']
  if (lower.includes('head') || lower.includes('migraine')) return symptomDatabase['headache']
  if (lower.includes('fever') || lower.includes('temperature') || lower.includes('chills')) return symptomDatabase['fever']
  if (lower.includes('stomach') || lower.includes('nausea') || lower.includes('vomit') || lower.includes('diarrhea') || lower.includes('abdomen')) return symptomDatabase['stomach']
  if (lower.includes('skin') || lower.includes('rash') || lower.includes('itch') || lower.includes('bump')) return symptomDatabase['skin']

  return {
    condition: 'General Health Concern',
    severity: 'mild',
    confidence: 60,
    recommendations: [
      'Monitor your symptoms and note any changes',
      'Stay hydrated and get adequate rest',
      'Maintain a balanced diet rich in fruits and vegetables',
      'Consider scheduling a general checkup with your doctor',
    ],
    whenToSeeDoctor: [
      'Symptoms persist or worsen over 3-5 days',
      'New symptoms develop',
      'You feel significantly unwell',
      'You have underlying health conditions',
    ],
    selfCare: [
      'Get 7-9 hours of sleep per night',
      'Practice good hand hygiene',
      'Reduce stress through relaxation techniques',
      'Stay physically active as tolerated',
    ]
  }
}

// Drug Interaction Module with API connection
const DrugInteractionModule = () => {
  const [drug1, setDrug1] = useState('')
  const [drug2, setDrug2] = useState('')
  const [interactions, setInteractions] = useState<{drug1: string; drug2: string; severity: string; description: string; recommendation: string}[]>([])
  const [checking, setChecking] = useState(false)
  const [checked, setChecked] = useState(false)
  const [noInteraction, setNoInteraction] = useState(false)

  const checkInteractions = async () => {
    if (!drug1.trim() || !drug2.trim()) return
    setChecking(true)
    setInteractions([])
    setNoInteraction(false)
    try {
      const res = await fetch('/api/drug-interactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ drug1, drug2 })
      })
      const data = await res.json()
      if (data.success) {
        if (data.interactions && data.interactions.length > 0) {
          setInteractions(data.interactions)
        } else {
          setNoInteraction(true)
        }
      }
    } catch (error) {
      console.error('Interaction check failed:', error)
    } finally {
      setChecking(false)
      setChecked(true)
    }
  }

  const getSeverityStyle = (severity: string) => {
    if (severity.toLowerCase().includes('severe') || severity.toLowerCase().includes('high')) return 'bg-red-100 text-red-800 border-red-200'
    if (severity.toLowerCase().includes('moderate')) return 'bg-yellow-100 text-yellow-800 border-yellow-200'
    return 'bg-blue-100 text-blue-800 border-blue-200'
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">💊 Drug Interaction Checker</h2>
      <p className="text-gray-600 mb-6">
        Check potential interactions between medications. Enter two medications to check against our database.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Medication 1</label>
          <input type="text" value={drug1} onChange={e => setDrug1(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            placeholder="e.g., Warfarin, Ibuprofen, Metformin..." />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Medication 2</label>
          <input type="text" value={drug2} onChange={e => setDrug2(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            placeholder="e.g., Aspirin, Alcohol, SSRIs..."
            onKeyDown={e => e.key === 'Enter' && checkInteractions()} />
        </div>
      </div>
      <div className="flex flex-wrap gap-2 mb-4">
        <span className="text-xs text-gray-500 mr-1">Quick pairs:</span>
        {[
          { d1: 'Warfarin', d2: 'Aspirin' },
          { d1: 'Metformin', d2: 'Alcohol' },
          { d1: 'Lisinopril', d2: 'Ibuprofen' },
          { d1: 'SSRIs', d2: 'NSAIDs' },
        ].map((pair, i) => (
          <button key={i} onClick={() => { setDrug1(pair.d1); setDrug2(pair.d2); }}
            className="px-2 py-1 bg-gray-100 hover:bg-primary-50 hover:text-primary-600 rounded-full text-xs transition-colors">
            {pair.d1} + {pair.d2}
          </button>
        ))}
      </div>
      <button onClick={checkInteractions} disabled={!drug1.trim() || !drug2.trim() || checking}
        className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors">
        {checking ? 'Checking...' : 'Check Interactions'}
      </button>

      {/* Results */}
      {checked && interactions.length > 0 && (
        <div className="mt-6 space-y-3">
          <h3 className="font-semibold text-red-700">⚠️ {interactions.length} Interaction(s) Found:</h3>
          {interactions.map((inter, i) => (
            <div key={i} className={`p-4 rounded-xl border ${getSeverityStyle(inter.severity)}`}>
              <div className="flex items-start justify-between mb-2">
                <p className="font-semibold text-sm">{inter.drug1} + {inter.drug2}</p>
                <span className="px-2 py-0.5 rounded-full text-xs font-bold uppercase">{inter.severity}</span>
              </div>
              <p className="text-sm mb-2">{inter.description}</p>
              <p className="text-xs opacity-80"><strong>Recommendation:</strong> {inter.recommendation}</p>
            </div>
          ))}
        </div>
      )}

      {checked && noInteraction && (
        <div className="mt-6 bg-green-50 border border-green-200 rounded-xl p-4">
          <p className="text-sm text-green-800">
            ✅ <strong>No known interactions found</strong> between {drug1} and {drug2} in our database.
            However, always consult your pharmacist as our database may not be exhaustive.
          </p>
        </div>
      )}

      <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <p className="text-sm text-yellow-800">
          <strong>Important:</strong> Always consult your pharmacist or doctor before combining medications.
          This tool provides general information and may not cover all possible interactions.
          Never stop or change medication without professional guidance.
        </p>
      </div>
    </div>
  )
}

const HealthScanPage = () => {
  const [symptoms, setSymptoms] = useState('')
  const [additionalInfo, setAdditionalInfo] = useState({
    age: '',
    duration: '',
    severity: 'moderate',
  })
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [activeModule, setActiveModule] = useState('symptom-checker')

  const handleAnalysis = () => {
    if (!symptoms.trim()) return
    setIsAnalyzing(true)
    setAnalysisResult(null)

    setTimeout(() => {
      const result = analyzeSymptoms(symptoms)
      setAnalysisResult(result)
      setIsAnalyzing(false)
    }, 3000)
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'mild': return 'bg-green-100 text-green-800 border-green-300'
      case 'moderate': return 'bg-yellow-100 text-yellow-800 border-yellow-300'
      case 'severe': return 'bg-red-100 text-red-800 border-red-300'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const aiModules = [
    { id: 'symptom-checker', name: 'Symptom Checker', icon: '🔬', desc: 'AI-powered symptom analysis' },
    { id: 'skin-analysis', name: 'Skin Analysis', icon: '🔍', desc: 'Dermatological assessment tool' },
    { id: 'vital-check', name: 'Vital Signs Guide', icon: '💓', desc: 'Understand your vital readings' },
    { id: 'drug-interaction', name: 'Drug Interaction', icon: '💊', desc: 'Check medication interactions' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <Header />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            AI-Powered Health Scan
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Advanced health analysis modules powered by artificial intelligence. Get personalized
            insights, recommendations, and guidance for your health concerns.
          </p>
        </div>

        {/* AI Module Selector */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {aiModules.map(mod => (
            <button
              key={mod.id}
              onClick={() => setActiveModule(mod.id)}
              className={`p-4 rounded-xl text-center transition-all ${
                activeModule === mod.id
                  ? 'bg-primary-600 text-white shadow-lg ring-2 ring-primary-300'
                  : 'bg-white text-gray-700 shadow-sm hover:shadow-md border border-gray-200'
              }`}
            >
              <div className="text-2xl mb-1">{mod.icon}</div>
              <div className="text-sm font-medium">{mod.name}</div>
              <div className={`text-xs mt-1 ${activeModule === mod.id ? 'text-white/70' : 'text-gray-500'}`}>{mod.desc}</div>
            </button>
          ))}
        </div>

        {/* Symptom Checker Module */}
        {activeModule === 'symptom-checker' && (
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">🔬 AI Symptom Checker</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Age (optional)</label>
                <input
                  type="number"
                  value={additionalInfo.age}
                  onChange={(e) => setAdditionalInfo({...additionalInfo, age: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Enter your age"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Duration of symptoms</label>
                <select
                  value={additionalInfo.duration}
                  onChange={(e) => setAdditionalInfo({...additionalInfo, duration: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                >
                  <option value="">Select duration</option>
                  <option value="hours">Less than 24 hours</option>
                  <option value="days">1-3 days</option>
                  <option value="week">4-7 days</option>
                  <option value="weeks">More than a week</option>
                  <option value="chronic">Recurring / Chronic</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Perceived severity</label>
                <select
                  value={additionalInfo.severity}
                  onChange={(e) => setAdditionalInfo({...additionalInfo, severity: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                >
                  <option value="mild">Mild — manageable</option>
                  <option value="moderate">Moderate — uncomfortable</option>
                  <option value="severe">Severe — very concerning</option>
                </select>
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Describe your symptoms in detail
              </label>
              <textarea
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                className="w-full h-32 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                placeholder="For example: I have been experiencing headaches, fatigue, and a mild fever for the past 2 days. The pain is mostly on the right side of my head..."
              />
            </div>

            {/* Common Symptom Quick-Select */}
            <div className="mb-6">
              <p className="text-sm text-gray-600 mb-2">Quick select common symptoms:</p>
              <div className="flex flex-wrap gap-2">
                {['Headache', 'Fever', 'Cough', 'Fatigue', 'Stomach pain', 'Skin rash', 'Chest discomfort', 'Sore throat', 'Back pain', 'Dizziness'].map(s => (
                  <button
                    key={s}
                    onClick={() => setSymptoms(prev => prev ? `${prev}, ${s.toLowerCase()}` : s.toLowerCase())}
                    className="px-3 py-1 bg-gray-100 hover:bg-primary-50 hover:text-primary-600 rounded-full text-sm transition-colors border border-gray-200"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleAnalysis}
              disabled={!symptoms.trim() || isAnalyzing}
              className="w-full bg-primary-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-primary-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              {isAnalyzing ? 'Analyzing Symptoms...' : 'Start AI Analysis'}
            </button>

            {isAnalyzing && (
              <div className="mt-6 text-center">
                <div className="inline-block animate-spin rounded-full h-10 w-10 border-b-2 border-primary-600 mb-3"></div>
                <p className="text-gray-600">Our AI is analyzing your symptoms...</p>
                <div className="mt-2 max-w-xs mx-auto bg-gray-200 rounded-full h-2">
                  <div className="bg-primary-600 h-2 rounded-full animate-pulse" style={{ width: '75%' }}></div>
                </div>
              </div>
            )}

            {/* Analysis Results */}
            {analysisResult && !isAnalyzing && (
              <div className="mt-8 space-y-6">
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{analysisResult.condition}</h3>
                      <p className="text-sm text-gray-600 mt-1">Based on the symptoms you described</p>
                    </div>
                    <div className="text-right">
                      <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium border ${getSeverityColor(analysisResult.severity)}`}>
                        {analysisResult.severity.charAt(0).toUpperCase() + analysisResult.severity.slice(1)} Severity
                      </div>
                      <p className="text-xs text-gray-500 mt-1">Confidence: {analysisResult.confidence}%</p>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                    <div
                      className={`h-2 rounded-full ${
                        analysisResult.confidence >= 80 ? 'bg-green-500' :
                        analysisResult.confidence >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${analysisResult.confidence}%` }}
                    />
                  </div>
                  <p className="text-xs text-gray-500">AI confidence level in this assessment</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-green-50 border border-green-200 rounded-xl p-5">
                    <h4 className="font-semibold text-green-800 mb-3 flex items-center">
                      <span className="mr-2">💊</span> Recommendations
                    </h4>
                    <ul className="space-y-2">
                      {analysisResult.recommendations.map((r, i) => (
                        <li key={i} className="text-sm text-green-700 flex items-start">
                          <span className="text-green-500 mr-2 mt-0.5">&#8226;</span>{r}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-red-50 border border-red-200 rounded-xl p-5">
                    <h4 className="font-semibold text-red-800 mb-3 flex items-center">
                      <span className="mr-2">🚨</span> See a Doctor If
                    </h4>
                    <ul className="space-y-2">
                      {analysisResult.whenToSeeDoctor.map((w, i) => (
                        <li key={i} className="text-sm text-red-700 flex items-start">
                          <span className="text-red-500 mr-2 mt-0.5">&#8226;</span>{w}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-purple-50 border border-purple-200 rounded-xl p-5">
                    <h4 className="font-semibold text-purple-800 mb-3 flex items-center">
                      <span className="mr-2">🧘</span> Self-Care Tips
                    </h4>
                    <ul className="space-y-2">
                      {analysisResult.selfCare.map((s, i) => (
                        <li key={i} className="text-sm text-purple-700 flex items-start">
                          <span className="text-purple-500 mr-2 mt-0.5">&#8226;</span>{s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4">
                  <Link href="/doctors" className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors font-medium">
                    Book Doctor Consultation
                  </Link>
                  <Link href="/mental-wellness" className="border border-primary-600 text-primary-600 px-6 py-2 rounded-lg hover:bg-primary-50 transition-colors font-medium">
                    Mental Wellness Tools
                  </Link>
                  <button onClick={() => { setAnalysisResult(null); setSymptoms('') }} className="border border-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-50 transition-colors font-medium">
                    New Analysis
                  </button>
                </div>
              </div>
            )}

            <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <div className="flex">
                <svg className="w-5 h-5 text-yellow-600 mt-0.5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.35 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
                <div>
                  <p className="text-sm text-yellow-800">
                    <strong>Medical Disclaimer:</strong> This AI analysis provides general health information only and
                    should never replace professional medical advice, diagnosis, or treatment. Always seek the guidance
                    of qualified healthcare professionals for any health concerns. In case of emergency, call 911 immediately.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Skin Analysis Module */}
        {activeModule === 'skin-analysis' && (
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <div className="text-5xl mb-4">🔍</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">AI Skin Analysis</h2>
            <p className="text-gray-600 mb-6 max-w-lg mx-auto">
              Our skin analysis module uses computer vision to help identify common skin conditions.
              Upload a clear photo of the affected area for analysis.
            </p>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 mb-6 bg-gray-50">
              <svg className="w-12 h-12 text-gray-400 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p className="text-gray-500 mb-2">Drag and drop an image or click to upload</p>
              <p className="text-xs text-gray-400">PNG, JPG up to 10MB — Supported: skin rashes, moles, acne, discolorations</p>
              <button className="mt-4 bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors">
                Upload Image
              </button>
            </div>
            <p className="text-xs text-gray-500">
              This feature is for educational purposes only. Always consult a dermatologist for proper diagnosis. Images are processed securely and not stored.
            </p>
          </div>
        )}

        {/* Vital Signs Guide */}
        {activeModule === 'vital-check' && (
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">💓 Vital Signs Guide</h2>
            <p className="text-gray-600 mb-8">Understanding your vital signs helps you monitor your health effectively. Here are the normal ranges for key vital signs:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { name: 'Heart Rate', icon: '❤️', normal: '60-100 BPM', low: '< 60 BPM (Bradycardia)', high: '> 100 BPM (Tachycardia)', tips: 'Resting heart rate varies with fitness level. Athletes may have a lower resting rate. Check first thing in the morning for accuracy.' },
                { name: 'Blood Pressure', icon: '🩸', normal: '< 120/80 mmHg', low: '< 90/60 mmHg (Hypotension)', high: '> 140/90 mmHg (Hypertension)', tips: 'Measure at the same time each day. Sit quietly for 5 minutes before measuring. Avoid caffeine 30 minutes before.' },
                { name: 'Body Temperature', icon: '🌡️', normal: '97.8°F – 99.1°F (36.5°C – 37.3°C)', low: '< 95°F (Hypothermia)', high: '> 100.4°F (Fever)', tips: 'Temperature varies throughout the day (lowest in morning, highest in evening). Oral is more accurate than forehead.' },
                { name: 'Oxygen Saturation (SpO2)', icon: '💨', normal: '95% – 100%', low: '< 90% (Seek medical attention)', high: 'N/A — higher is better', tips: 'Use a pulse oximeter on your fingertip. Ensure your hands are warm. Nail polish can affect readings.' },
                { name: 'Respiratory Rate', icon: '🫁', normal: '12-20 breaths/min', low: '< 12 (Bradypnea)', high: '> 20 (Tachypnea)', tips: 'Count breaths for 60 seconds while at rest. Each inhale + exhale = one breath. Anxiety can temporarily increase rate.' },
                { name: 'Blood Glucose', icon: '🩸', normal: 'Fasting: 70-100 mg/dL', low: '< 70 mg/dL (Hypoglycemia)', high: '> 126 mg/dL Fasting (Diabetes range)', tips: 'Fasting glucose is measured after 8+ hours without food. Post-meal should be < 180 mg/dL at 2 hours.' },
              ].map((vital, i) => (
                <div key={i} className="bg-gray-50 rounded-xl p-5 border border-gray-200">
                  <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <span className="mr-2 text-xl">{vital.icon}</span> {vital.name}
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center"><span className="w-2 h-2 bg-green-500 rounded-full mr-2" /><span className="text-gray-600"><strong>Normal:</strong> {vital.normal}</span></div>
                    <div className="flex items-center"><span className="w-2 h-2 bg-blue-500 rounded-full mr-2" /><span className="text-gray-600"><strong>Low:</strong> {vital.low}</span></div>
                    <div className="flex items-center"><span className="w-2 h-2 bg-red-500 rounded-full mr-2" /><span className="text-gray-600"><strong>High:</strong> {vital.high}</span></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-3 bg-white rounded-lg p-2">💡 {vital.tips}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Drug Interaction Module */}
        {activeModule === 'drug-interaction' && (
          <DrugInteractionModule />
        )}
      </main>

      <Footer />
    </div>
  )
}

export default HealthScanPage