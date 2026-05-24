'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

interface RiskQuestion {
  id: string
  question: string
  category: string
  options: { label: string; score: number }[]
}

interface RiskResult {
  score: number
  maxScore: number
  percentage: number
  riskLevel: string
  summary: string
  recommendations: string[]
  categoryScores: Record<string, { score: number; max: number; percentage: number }>
  weakAreas: string[]
}

const HealthRiskPage = () => {
  const [questions, setQuestions] = useState<RiskQuestion[]>([])
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [currentQ, setCurrentQ] = useState(0)
  const [result, setResult] = useState<RiskResult | null>(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    fetch('/api/risk-assessment')
      .then(res => res.json())
      .then(data => {
        if (data.success) setQuestions(data.data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const handleAnswer = (questionId: string, score: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: score }))
    if (currentQ < questions.length - 1) {
      setTimeout(() => setCurrentQ(prev => prev + 1), 300)
    }
  }

  const handleSubmit = async () => {
    setSubmitting(true)
    try {
      const res = await fetch('/api/risk-assessment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers })
      })
      const data = await res.json()
      if (data.success) setResult(data)
    } catch (error) {
      console.error('Assessment failed:', error)
    } finally {
      setSubmitting(false)
    }
  }

  const getRiskColor = (level: string) => {
    if (level.includes('Low')) return 'text-green-600 bg-green-50 border-green-200'
    if (level.includes('Moderate')) return 'text-yellow-600 bg-yellow-50 border-yellow-200'
    if (level.includes('Elevated')) return 'text-orange-600 bg-orange-50 border-orange-200'
    return 'text-red-600 bg-red-50 border-red-200'
  }

  const getBarColor = (pct: number) => {
    if (pct >= 80) return 'bg-green-500'
    if (pct >= 60) return 'bg-yellow-500'
    if (pct >= 40) return 'bg-orange-500'
    return 'bg-red-500'
  }

  const progress = questions.length > 0 ? Math.round((Object.keys(answers).length / questions.length) * 100) : 0

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-white">
        <Header />
        <div className="flex items-center justify-center py-32">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-white">
      <Header />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">🏥 Health Risk Assessment</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Answer 10 quick questions about your lifestyle to receive a personalized health risk profile with actionable recommendations.
          </p>
        </div>

        {!result ? (
          <div className="bg-white rounded-2xl shadow-lg p-8">
            {/* Progress bar */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Question {currentQ + 1} of {questions.length}</span>
                <span className="text-sm font-medium text-primary-600">{progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-primary-600 h-2 rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
              </div>
            </div>

            {/* Question */}
            {questions[currentQ] && (
              <div>
                <div className="mb-2">
                  <span className="inline-block px-3 py-1 bg-primary-50 text-primary-600 rounded-full text-xs font-medium">
                    {questions[currentQ].category}
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">{questions[currentQ].question}</h2>

                <div className="space-y-3">
                  {questions[currentQ].options.map((opt, i) => (
                    <button
                      key={i}
                      onClick={() => handleAnswer(questions[currentQ].id, opt.score)}
                      className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                        answers[questions[currentQ].id] === opt.score
                          ? 'border-primary-500 bg-primary-50 text-primary-700'
                          : 'border-gray-200 hover:border-primary-300 hover:bg-gray-50'
                      }`}
                    >
                      <span className="font-medium">{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8">
              <button
                onClick={() => setCurrentQ(prev => Math.max(0, prev - 1))}
                disabled={currentQ === 0}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              <div className="flex gap-1.5">
                {questions.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentQ(i)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      i === currentQ ? 'bg-primary-600 scale-125' :
                      answers[questions[i]?.id] !== undefined ? 'bg-primary-300' : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>
              {currentQ === questions.length - 1 ? (
                <button
                  onClick={handleSubmit}
                  disabled={Object.keys(answers).length < questions.length || submitting}
                  className="px-6 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                  {submitting ? 'Analyzing...' : 'Get Results'}
                </button>
              ) : (
                <button
                  onClick={() => setCurrentQ(prev => Math.min(questions.length - 1, prev + 1))}
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                >
                  Next
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Overall Score */}
            <div className={`rounded-2xl shadow-lg p-8 border-2 ${getRiskColor(result.riskLevel)}`}>
              <div className="text-center">
                <div className="text-6xl font-bold mb-2">{result.percentage}%</div>
                <div className="text-2xl font-bold mb-2">{result.riskLevel}</div>
                <p className="text-gray-700 max-w-lg mx-auto">{result.summary}</p>
              </div>
            </div>

            {/* Category Breakdown */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Category Breakdown</h3>
              <div className="space-y-4">
                {Object.entries(result.categoryScores).map(([cat, data]) => (
                  <div key={cat}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700">{cat}</span>
                      <span className={`text-sm font-bold ${data.percentage >= 60 ? 'text-green-600' : data.percentage >= 40 ? 'text-yellow-600' : 'text-red-600'}`}>
                        {data.percentage}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div className={`h-2.5 rounded-full transition-all ${getBarColor(data.percentage)}`}
                        style={{ width: `${data.percentage}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommendations */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Personalized Recommendations</h3>
              <div className="space-y-3">
                {result.recommendations.map((rec, i) => (
                  <div key={i} className="flex items-start p-3 bg-green-50 rounded-lg">
                    <span className="text-green-500 mr-3 mt-0.5 font-bold">{i + 1}.</span>
                    <p className="text-sm text-green-800">{rec}</p>
                  </div>
                ))}
              </div>
              {result.weakAreas.length > 0 && (
                <div className="mt-6 bg-orange-50 border border-orange-200 rounded-lg p-4">
                  <p className="text-sm text-orange-800">
                    <strong>Areas needing attention:</strong> {result.weakAreas.join(', ')}. Consider focusing on these areas to improve your overall health score.
                  </p>
                </div>
              )}
            </div>

            <div className="text-center">
              <button onClick={() => { setResult(null); setAnswers({}); setCurrentQ(0) }}
                className="px-6 py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors">
                Retake Assessment
              </button>
            </div>
          </div>
        )}

        <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-xl p-4">
          <p className="text-sm text-yellow-800">
            <strong>Disclaimer:</strong> This health risk assessment is for educational purposes only and does not constitute medical advice.
            Results are based on general health guidelines. Please consult with a healthcare professional for personalized medical guidance.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default HealthRiskPage
