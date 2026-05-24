'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const HealthScanPage = () => {
  const [symptoms, setSymptoms] = useState('')
  const [analysisResult, setAnalysisResult] = useState<string | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const handleAnalysis = async () => {
    setIsAnalyzing(true)
    // Simulate AI analysis
    setTimeout(() => {
      setAnalysisResult(
        `Based on your symptoms: "${symptoms}", our AI analysis suggests:\n\n• Possible condition: Common cold or upper respiratory infection\n• Severity: Mild to moderate\n• Recommendation: Rest, hydration, and monitor symptoms\n• Seek medical attention if symptoms worsen or persist beyond 7 days\n\nThis is not a medical diagnosis. Please consult with a healthcare professional for proper evaluation.`
      )
      setIsAnalyzing(false)
    }, 3000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            AI-Powered Health Scan
          </h1>
          <p className="text-xl text-gray-600">
            Describe your symptoms and get intelligent health insights powered by our advanced AI technology
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Describe your symptoms in detail
            </label>
            <textarea
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              className="w-full h-32 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              placeholder="For example: I've been experiencing headaches, fatigue, and a mild fever for the past 2 days..."
            />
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
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
              <p className="mt-2 text-gray-600">Our AI is analyzing your symptoms...</p>
            </div>
          )}

          {analysisResult && (
            <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Analysis Results</h3>
              <pre className="whitespace-pre-wrap text-gray-700 text-sm leading-relaxed">
                {analysisResult}
              </pre>
              <div className="mt-4 flex gap-4">
                <button className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors">
                  Book Consultation
                </button>
                <button className="border border-primary-600 text-primary-600 px-6 py-2 rounded-lg hover:bg-primary-50 transition-colors">
                  Save Results
                </button>
              </div>
            </div>
          )}

          <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex">
              <svg className="w-5 h-5 text-yellow-600 mt-0.5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.35 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
              <div>
                <p className="text-sm text-yellow-800">
                  <strong>Important:</strong> This AI analysis is for informational purposes only and should not replace professional medical advice. 
                  Always consult with qualified healthcare professionals for proper diagnosis and treatment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  )
}

export default HealthScanPage