'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const MentalWellnessPage = () => {
  const [breathPhase, setBreathPhase] = useState<'idle' | 'inhale' | 'hold' | 'exhale'>('idle')
  const [breathTimer, setBreathTimer] = useState(0)
  const [isBreathing, setIsBreathing] = useState(false)
  const [moodLog, setMoodLog] = useState<{ mood: string; note: string; date: string }[]>([])
  const [selectedMood, setSelectedMood] = useState('')
  const [moodNote, setMoodNote] = useState('')

  // Breathing exercise logic
  useEffect(() => {
    if (!isBreathing) return

    const phases = [
      { name: 'inhale' as const, duration: 4 },
      { name: 'hold' as const, duration: 7 },
      { name: 'exhale' as const, duration: 8 },
    ]

    let phaseIndex = 0
    let seconds = phases[0].duration

    setBreathPhase(phases[0].name)
    setBreathTimer(seconds)

    const interval = setInterval(() => {
      seconds -= 1
      if (seconds <= 0) {
        phaseIndex = (phaseIndex + 1) % phases.length
        seconds = phases[phaseIndex].duration
        setBreathPhase(phases[phaseIndex].name)
      }
      setBreathTimer(seconds)
    }, 1000)

    return () => clearInterval(interval)
  }, [isBreathing])

  const addMoodEntry = () => {
    if (!selectedMood) return
    setMoodLog(prev => [
      { mood: selectedMood, note: moodNote, date: new Date().toLocaleDateString() },
      ...prev,
    ])
    setSelectedMood('')
    setMoodNote('')
  }

  const moods = [
    { emoji: '😊', label: 'Great' },
    { emoji: '🙂', label: 'Good' },
    { emoji: '😐', label: 'Okay' },
    { emoji: '😔', label: 'Low' },
    { emoji: '😢', label: 'Sad' },
    { emoji: '😰', label: 'Anxious' },
  ]

  const affirmations = [
    "You are worthy of love, care, and compassion — especially from yourself.",
    "It's okay to not be okay. Asking for help is a sign of courage.",
    "Your mental health matters just as much as your physical health.",
    "Progress, not perfection. Every small step forward counts.",
    "You are not your anxiety. You are not your depression. You are so much more.",
    "Be gentle with yourself. You're doing the best you can.",
    "It's okay to set boundaries. You don't owe anyone an explanation for taking care of yourself.",
    "This moment is temporary. Brighter days are ahead.",
  ]

  const [currentAffirmation, setCurrentAffirmation] = useState(0)

  const nextAffirmation = () => {
    setCurrentAffirmation((prev) => (prev + 1) % affirmations.length)
  }

  const resources = [
    { name: 'National Suicide Prevention Lifeline', number: '988', desc: 'Free, confidential 24/7 support' },
    { name: 'Crisis Text Line', number: 'Text HOME to 741741', desc: 'Free crisis counseling via text' },
    { name: 'NAMI Helpline', number: '1-800-950-NAMI', desc: 'Mental health information and referrals' },
    { name: 'SAMHSA Helpline', number: '1-800-662-4357', desc: 'Treatment referrals and information' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-white">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Mental Wellness Center 🧘
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your mental health matters. Explore guided breathing exercises, mood tracking, 
            positive affirmations, and professional resources — all in a safe, supportive space.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Breathing Exercise */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">4-7-8 Breathing Exercise</h2>
            <p className="text-gray-600 text-sm mb-6">
              This calming technique activates your parasympathetic nervous system, reducing anxiety and promoting relaxation.
            </p>

            <div className="flex flex-col items-center">
              <div className={`w-48 h-48 rounded-full flex items-center justify-center mb-6 transition-all duration-1000 ${
                breathPhase === 'inhale' ? 'bg-blue-100 scale-110 ring-4 ring-blue-300' :
                breathPhase === 'hold' ? 'bg-purple-100 scale-105 ring-4 ring-purple-300' :
                breathPhase === 'exhale' ? 'bg-green-100 scale-95 ring-4 ring-green-300' :
                'bg-gray-100'
              }`}>
                <div className="text-center">
                  <p className="text-3xl font-bold text-gray-900">
                    {breathPhase === 'idle' ? '🧘' : breathTimer}
                  </p>
                  <p className="text-sm font-medium text-gray-600 capitalize mt-1">
                    {breathPhase === 'idle' ? 'Ready' : breathPhase}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-4 mb-4">
                <div className="text-center text-xs">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mb-1 mx-auto">
                    <span className="text-blue-600 font-bold">4</span>
                  </div>
                  <span className="text-gray-500">Inhale</span>
                </div>
                <span className="text-gray-300">→</span>
                <div className="text-center text-xs">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mb-1 mx-auto">
                    <span className="text-purple-600 font-bold">7</span>
                  </div>
                  <span className="text-gray-500">Hold</span>
                </div>
                <span className="text-gray-300">→</span>
                <div className="text-center text-xs">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mb-1 mx-auto">
                    <span className="text-green-600 font-bold">8</span>
                  </div>
                  <span className="text-gray-500">Exhale</span>
                </div>
              </div>

              <button
                onClick={() => setIsBreathing(!isBreathing)}
                className={`px-8 py-3 rounded-xl font-semibold transition-all ${
                  isBreathing
                    ? 'bg-red-100 text-red-600 hover:bg-red-200'
                    : 'bg-primary-600 text-white hover:bg-primary-700'
                }`}
              >
                {isBreathing ? 'Stop Exercise' : 'Start Breathing'}
              </button>
            </div>
          </div>

          {/* Mood Tracker */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Mood Tracker</h2>
            <p className="text-gray-600 text-sm mb-6">
              Tracking your mood helps you understand patterns and triggers. There are no wrong feelings.
            </p>

            <div className="grid grid-cols-6 gap-2 mb-4">
              {moods.map(m => (
                <button
                  key={m.label}
                  onClick={() => setSelectedMood(m.emoji + ' ' + m.label)}
                  className={`p-3 rounded-xl text-center transition-all ${
                    selectedMood === m.emoji + ' ' + m.label
                      ? 'bg-primary-100 ring-2 ring-primary-500'
                      : 'bg-gray-50 hover:bg-gray-100'
                  }`}
                >
                  <div className="text-2xl">{m.emoji}</div>
                  <div className="text-xs text-gray-600 mt-1">{m.label}</div>
                </button>
              ))}
            </div>

            <textarea
              value={moodNote}
              onChange={(e) => setMoodNote(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm mb-4 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              placeholder="What's on your mind? (optional)"
              rows={3}
            />

            <button
              onClick={addMoodEntry}
              disabled={!selectedMood}
              className="w-full bg-primary-600 text-white py-2 rounded-lg font-medium hover:bg-primary-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              Log Mood
            </button>

            {moodLog.length > 0 && (
              <div className="mt-4 space-y-2 max-h-40 overflow-y-auto">
                {moodLog.map((entry, i) => (
                  <div key={i} className="bg-gray-50 rounded-lg p-3 flex items-center justify-between">
                    <div>
                      <span className="font-medium text-sm">{entry.mood}</span>
                      {entry.note && <p className="text-xs text-gray-500 mt-0.5">{entry.note}</p>}
                    </div>
                    <span className="text-xs text-gray-400">{entry.date}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Affirmations */}
        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-2xl p-8 mb-12 text-center">
          <h2 className="text-2xl font-bold mb-2">Daily Affirmation</h2>
          <p className="text-white/70 text-sm mb-6">A gentle reminder for your journey</p>
          <blockquote className="text-xl md:text-2xl font-medium leading-relaxed mb-6 max-w-2xl mx-auto italic">
            &ldquo;{affirmations[currentAffirmation]}&rdquo;
          </blockquote>
          <button
            onClick={nextAffirmation}
            className="bg-white/20 text-white px-6 py-2 rounded-lg hover:bg-white/30 transition-colors"
          >
            Next Affirmation →
          </button>
        </div>

        {/* Self-Care Checklist */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Daily Self-Care Checklist</h2>
          <p className="text-gray-600 text-sm mb-6">
            Small acts of self-care make a big difference. Check off what you&apos;ve done today:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              '💧 Drank enough water today',
              '🍎 Ate a nutritious meal',
              '🚶 Moved my body for at least 15 minutes',
              '😴 Got 7-9 hours of sleep last night',
              '📵 Took a screen break',
              '🌳 Spent time outdoors',
              '💬 Connected with someone I care about',
              '📖 Did something I enjoy (hobby, reading, music)',
              '🧘 Practiced mindfulness or meditation',
              '✍️ Reflected or journaled about my day',
            ].map((item, i) => (
              <label key={i} className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors">
                <input type="checkbox" className="h-5 w-5 text-primary-600 rounded border-gray-300 focus:ring-primary-500 mr-3" />
                <span className="text-sm text-gray-700">{item}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Crisis Resources */}
        <div className="bg-red-50 border border-red-200 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Crisis & Support Resources</h2>
          <p className="text-gray-600 text-sm mb-6">
            If you or someone you know is struggling, please reach out. You are not alone, and help is available.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {resources.map((resource, i) => (
              <div key={i} className="bg-white rounded-xl p-4 border border-red-100">
                <h3 className="font-semibold text-gray-900 mb-1">{resource.name}</h3>
                <p className="text-red-600 font-bold text-lg mb-1">{resource.number}</p>
                <p className="text-xs text-gray-500">{resource.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-gray-600 mt-6">
            💚 Reaching out for help is one of the bravest things you can do.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default MentalWellnessPage
