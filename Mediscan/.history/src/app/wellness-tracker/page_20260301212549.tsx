'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

interface HealthData {
  waterIntakeMl: number
  sleepHours: number
  steps: number
}

const WellnessTrackerPage = () => {
  const [waterGlasses, setWaterGlasses] = useState(0)
  const [sleepHours, setSleepHours] = useState(7.5)
  const [sleepQuality, setSleepQuality] = useState<'poor' | 'fair' | 'good' | 'excellent'>('good')
  const [steps, setSteps] = useState(0)
  const [weekData, setWeekData] = useState<HealthData[]>([])

  useEffect(() => {
    fetch('/api/health-data')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.history) {
          setWeekData(data.history.slice(-7))
          const latest = data.latest
          if (latest) {
            setWaterGlasses(Math.round(latest.waterIntakeMl / 250))
            setSleepHours(latest.sleepHours)
            setSteps(latest.steps)
          }
        }
      })
      .catch(() => {})
  }, [])

  const waterGoal = 8
  const waterPercent = Math.min(Math.round((waterGlasses / waterGoal) * 100), 100)
  const sleepGoal = 8
  const sleepPercent = Math.min(Math.round((sleepHours / sleepGoal) * 100), 100)
  const stepsGoal = 10000
  const stepsPercent = Math.min(Math.round((steps / stepsGoal) * 100), 100)

  const maxWaterWeek = weekData.length > 0 ? Math.max(...weekData.map(d => d.waterIntakeMl)) : 3000
  const maxSleepWeek = 10
  const maxStepsWeek = weekData.length > 0 ? Math.max(...weekData.map(d => d.steps)) : 12000

  const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-white">
      <Header />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">📊 Wellness Tracker</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Track your water intake, sleep quality, and daily steps. Small habits lead to big health improvements.
          </p>
        </div>

        {/* Main Tracker Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {/* Water Tracker */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-900 text-lg">💧 Water Intake</h3>
              <span className="text-sm text-gray-500">{waterGlasses}/{waterGoal} glasses</span>
            </div>
            <div className="relative w-32 h-32 mx-auto mb-4">
              <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="54" fill="none" stroke="#e5e7eb" strokeWidth="10" />
                <circle cx="60" cy="60" r="54" fill="none" stroke="#06b6d4" strokeWidth="10"
                  strokeLinecap="round" strokeDasharray={`${waterPercent * 3.39} 339`} />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold text-cyan-600">{waterPercent}%</span>
              </div>
            </div>
            <div className="flex justify-center gap-2 mb-4">
              {Array.from({ length: waterGoal }).map((_, i) => (
                <button key={i} onClick={() => setWaterGlasses(i + 1)}
                  className={`w-7 h-7 rounded-full text-sm transition-all ${
                    i < waterGlasses ? 'bg-cyan-500 text-white' : 'bg-gray-100 text-gray-400 hover:bg-cyan-100'
                  }`}>
                  💧
                </button>
              ))}
            </div>
            <div className="flex justify-center gap-2">
              <button onClick={() => setWaterGlasses(prev => Math.max(0, prev - 1))}
                className="px-3 py-1 bg-gray-100 rounded-lg text-sm hover:bg-gray-200">-1</button>
              <button onClick={() => setWaterGlasses(prev => Math.min(waterGoal + 4, prev + 1))}
                className="px-3 py-1 bg-cyan-500 text-white rounded-lg text-sm hover:bg-cyan-600">+1 Glass</button>
            </div>
            <p className="text-xs text-gray-500 mt-3 text-center">Each glass = 250ml (8 oz)</p>
          </div>

          {/* Sleep Tracker */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-900 text-lg">😴 Sleep</h3>
              <span className="text-sm text-gray-500">{sleepHours}h / {sleepGoal}h goal</span>
            </div>
            <div className="relative w-32 h-32 mx-auto mb-4">
              <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="54" fill="none" stroke="#e5e7eb" strokeWidth="10" />
                <circle cx="60" cy="60" r="54" fill="none" stroke="#8b5cf6" strokeWidth="10"
                  strokeLinecap="round" strokeDasharray={`${sleepPercent * 3.39} 339`} />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold text-purple-600">{sleepHours}h</span>
              </div>
            </div>
            <div className="mb-4">
              <input type="range" min="0" max="12" step="0.5" value={sleepHours}
                onChange={e => setSleepHours(parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-600" />
              <div className="flex justify-between text-xs text-gray-400 mt-1"><span>0h</span><span>6h</span><span>12h</span></div>
            </div>
            <div className="mb-2">
              <label className="block text-xs text-gray-600 mb-1">Sleep Quality</label>
              <div className="flex gap-2">
                {(['poor', 'fair', 'good', 'excellent'] as const).map(q => (
                  <button key={q} onClick={() => setSleepQuality(q)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      sleepQuality === q ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}>
                    {q.charAt(0).toUpperCase() + q.slice(1)}
                  </button>
                ))}
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-3 text-center">
              {sleepHours < 6 ? '⚠️ Below recommended sleep' : sleepHours <= 9 ? '✅ Within healthy range' : '⚠️ Above typical range'}
            </p>
          </div>

          {/* Steps Tracker */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-900 text-lg">🚶 Steps</h3>
              <span className="text-sm text-gray-500">{steps.toLocaleString()} / {stepsGoal.toLocaleString()}</span>
            </div>
            <div className="relative w-32 h-32 mx-auto mb-4">
              <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="54" fill="none" stroke="#e5e7eb" strokeWidth="10" />
                <circle cx="60" cy="60" r="54" fill="none" stroke="#22c55e" strokeWidth="10"
                  strokeLinecap="round" strokeDasharray={`${stepsPercent * 3.39} 339`} />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold text-green-600">{stepsPercent}%</span>
              </div>
            </div>
            <div className="mb-4">
              <input type="range" min="0" max="20000" step="500" value={steps}
                onChange={e => setSteps(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-600" />
              <div className="flex justify-between text-xs text-gray-400 mt-1"><span>0</span><span>10K</span><span>20K</span></div>
            </div>
            <div className="flex justify-center gap-2">
              {[1000, 2000, 5000].map(n => (
                <button key={n} onClick={() => setSteps(prev => prev + n)}
                  className="px-3 py-1 bg-green-50 text-green-700 rounded-lg text-xs font-medium hover:bg-green-100">
                  +{(n/1000)}K
                </button>
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-3 text-center">
              {steps < 5000 ? '🚶 Keep moving!' : steps < 10000 ? '👍 Good progress!' : '🎉 Goal reached!'}
            </p>
          </div>
        </div>

        {/* Weekly Charts */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Water Week */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h4 className="font-bold text-gray-900 mb-4">💧 Water This Week</h4>
            <div className="flex items-end justify-between h-32 gap-1">
              {weekData.map((d, i) => (
                <div key={i} className="flex-1 flex flex-col items-center">
                  <div className="w-full bg-cyan-100 rounded-t-md relative" style={{ height: `${(d.waterIntakeMl / maxWaterWeek) * 100}%`, minHeight: '4px' }}>
                    <div className="absolute inset-0 bg-cyan-500 rounded-t-md" style={{ opacity: d.waterIntakeMl >= 2000 ? 1 : 0.6 }} />
                  </div>
                  <span className="text-xs text-gray-500 mt-1">{dayNames[i] || ''}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Sleep Week */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h4 className="font-bold text-gray-900 mb-4">😴 Sleep This Week</h4>
            <div className="flex items-end justify-between h-32 gap-1">
              {weekData.map((d, i) => (
                <div key={i} className="flex-1 flex flex-col items-center">
                  <div className="w-full bg-purple-100 rounded-t-md relative" style={{ height: `${(d.sleepHours / maxSleepWeek) * 100}%`, minHeight: '4px' }}>
                    <div className="absolute inset-0 bg-purple-500 rounded-t-md" style={{ opacity: d.sleepHours >= 7 ? 1 : 0.6 }} />
                  </div>
                  <span className="text-xs text-gray-500 mt-1">{dayNames[i] || ''}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Steps Week */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h4 className="font-bold text-gray-900 mb-4">🚶 Steps This Week</h4>
            <div className="flex items-end justify-between h-32 gap-1">
              {weekData.map((d, i) => (
                <div key={i} className="flex-1 flex flex-col items-center">
                  <div className="w-full bg-green-100 rounded-t-md relative" style={{ height: `${(d.steps / maxStepsWeek) * 100}%`, minHeight: '4px' }}>
                    <div className="absolute inset-0 bg-green-500 rounded-t-md" style={{ opacity: d.steps >= 10000 ? 1 : 0.6 }} />
                  </div>
                  <span className="text-xs text-gray-500 mt-1">{dayNames[i] || ''}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tips */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-cyan-50 border border-cyan-200 rounded-xl p-5">
            <h4 className="font-semibold text-cyan-800 mb-2">💧 Hydration Tips</h4>
            <ul className="text-sm text-cyan-700 space-y-1.5">
              <li>&#8226; Carry a water bottle everywhere</li>
              <li>&#8226; Set hourly reminders to drink</li>
              <li>&#8226; Drink a glass before each meal</li>
              <li>&#8226; Infuse water with fruits for flavor</li>
              <li>&#8226; Monitor urine color (pale = hydrated)</li>
            </ul>
          </div>
          <div className="bg-purple-50 border border-purple-200 rounded-xl p-5">
            <h4 className="font-semibold text-purple-800 mb-2">😴 Sleep Tips</h4>
            <ul className="text-sm text-purple-700 space-y-1.5">
              <li>&#8226; Keep a consistent bedtime routine</li>
              <li>&#8226; Room temperature: 65-68°F ideal</li>
              <li>&#8226; No screens 1 hour before bed</li>
              <li>&#8226; Avoid caffeine after 2 PM</li>
              <li>&#8226; Try the 4-7-8 breathing technique</li>
            </ul>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-xl p-5">
            <h4 className="font-semibold text-green-800 mb-2">🚶 Activity Tips</h4>
            <ul className="text-sm text-green-700 space-y-1.5">
              <li>&#8226; Take the stairs instead of the elevator</li>
              <li>&#8226; Walk during phone calls</li>
              <li>&#8226; Set a timer to stand every hour</li>
              <li>&#8226; Park farther from entrances</li>
              <li>&#8226; 10-minute walks after meals</li>
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default WellnessTrackerPage
