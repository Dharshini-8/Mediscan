'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

interface FoodItem {
  name: string
  calories: number
  protein: number
  carbs: number
  fat: number
  fiber: number
  category: string
}

interface LogEntry {
  food: FoodItem
  servings: number
  meal: 'breakfast' | 'lunch' | 'dinner' | 'snack'
  time: string
}

const CalorieCounterPage = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<FoodItem[]>([])
  const [foodLog, setFoodLog] = useState<LogEntry[]>([])
  const [searching, setSearching] = useState(false)
  const [selectedMeal, setSelectedMeal] = useState<'breakfast' | 'lunch' | 'dinner' | 'snack'>('breakfast')
  const [dailyGoal] = useState(2000)

  useEffect(() => {
    if (!searchQuery.trim()) { setSearchResults([]); return }
    const timer = setTimeout(async () => {
      setSearching(true)
      try {
        const res = await fetch(`/api/food?search=${encodeURIComponent(searchQuery)}`)
        const data = await res.json()
        if (data.success) setSearchResults(data.data)
      } catch { setSearchResults([]) }
      finally { setSearching(false) }
    }, 300)
    return () => clearTimeout(timer)
  }, [searchQuery])

  const addToLog = (food: FoodItem) => {
    const entry: LogEntry = {
      food,
      servings: 1,
      meal: selectedMeal,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
    setFoodLog(prev => [...prev, entry])
    setSearchQuery('')
    setSearchResults([])
  }

  const removeFromLog = (index: number) => {
    setFoodLog(prev => prev.filter((_, i) => i !== index))
  }

  const totals = foodLog.reduce((acc, entry) => ({
    calories: acc.calories + entry.food.calories * entry.servings,
    protein: acc.protein + entry.food.protein * entry.servings,
    carbs: acc.carbs + entry.food.carbs * entry.servings,
    fat: acc.fat + entry.food.fat * entry.servings,
    fiber: acc.fiber + entry.food.fiber * entry.servings,
  }), { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 })

  const caloriePercent = Math.min(Math.round((totals.calories / dailyGoal) * 100), 100)
  const mealGroups = {
    breakfast: foodLog.filter(e => e.meal === 'breakfast'),
    lunch: foodLog.filter(e => e.meal === 'lunch'),
    dinner: foodLog.filter(e => e.meal === 'dinner'),
    snack: foodLog.filter(e => e.meal === 'snack'),
  }

  const mealIcons = { breakfast: '🌅', lunch: '☀️', dinner: '🌙', snack: '🍎' }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-white">
      <Header />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">🍽️ Calorie Counter</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Track your daily food intake with our comprehensive nutrition database. Log meals and monitor your macros.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Search + Add */}
          <div className="lg:col-span-2 space-y-6">
            {/* Meal Selector */}
            <div className="flex space-x-2">
              {(['breakfast', 'lunch', 'dinner', 'snack'] as const).map(meal => (
                <button key={meal} onClick={() => setSelectedMeal(meal)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-1 ${
                    selectedMeal === meal ? 'bg-primary-600 text-white' : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
                  }`}>
                  <span>{mealIcons[meal]}</span>
                  <span>{meal.charAt(0).toUpperCase() + meal.slice(1)}</span>
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full border border-gray-300 rounded-xl px-4 py-3 pl-10 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                placeholder="Search for a food item... (e.g., chicken, rice, banana)"
              />
              <svg className="w-5 h-5 text-gray-400 absolute left-3 top-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              {searching && <div className="absolute right-3 top-3.5 animate-spin rounded-full h-5 w-5 border-b-2 border-primary-600"></div>}
            </div>

            {/* Search Results */}
            {searchResults.length > 0 && (
              <div className="bg-white rounded-xl shadow-lg border border-gray-200 max-h-80 overflow-y-auto">
                {searchResults.map((food, i) => (
                  <button key={i} onClick={() => addToLog(food)}
                    className="w-full text-left p-4 hover:bg-primary-50 border-b border-gray-100 last:border-b-0 transition-colors flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">{food.name}</p>
                      <p className="text-xs text-gray-500">{food.category} · {food.protein}g protein · {food.carbs}g carbs · {food.fat}g fat</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-primary-600">{food.calories}</p>
                      <p className="text-xs text-gray-500">kcal</p>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {/* Food Log by Meal */}
            {Object.entries(mealGroups).map(([meal, entries]) => {
              if (entries.length === 0) return null
              const mealCal = entries.reduce((a, e) => a + e.food.calories * e.servings, 0)
              return (
                <div key={meal} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                  <div className="bg-gray-50 px-4 py-3 flex items-center justify-between border-b">
                    <span className="font-semibold text-gray-900">{mealIcons[meal as keyof typeof mealIcons]} {meal.charAt(0).toUpperCase() + meal.slice(1)}</span>
                    <span className="text-sm font-medium text-primary-600">{mealCal} kcal</span>
                  </div>
                  {entries.map((entry, i) => {
                    const idx = foodLog.indexOf(entry)
                    return (
                      <div key={i} className="flex items-center justify-between px-4 py-3 border-b border-gray-100 last:border-b-0">
                        <div>
                          <p className="text-sm font-medium text-gray-900">{entry.food.name}</p>
                          <p className="text-xs text-gray-500">{entry.servings} serving · {entry.time}</p>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className="text-sm font-medium text-gray-700">{entry.food.calories * entry.servings} kcal</span>
                          <button onClick={() => removeFromLog(idx)} className="text-red-400 hover:text-red-600 transition-colors">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )
            })}

            {foodLog.length === 0 && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
                <div className="text-4xl mb-3">🍽️</div>
                <p className="text-gray-500">No food logged yet. Search for a food item above to start tracking your meals.</p>
              </div>
            )}
          </div>

          {/* Right: Summary */}
          <div className="space-y-6">
            {/* Calorie Ring */}
            <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
              <h3 className="font-bold text-gray-900 mb-4">Daily Summary</h3>
              <div className="relative w-40 h-40 mx-auto mb-4">
                <svg className="w-40 h-40 transform -rotate-90" viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="54" fill="none" stroke="#e5e7eb" strokeWidth="8" />
                  <circle cx="60" cy="60" r="54" fill="none"
                    stroke={caloriePercent >= 100 ? '#ef4444' : '#4f46e5'}
                    strokeWidth="8" strokeLinecap="round"
                    strokeDasharray={`${caloriePercent * 3.39} 339`} />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-bold text-gray-900">{totals.calories}</span>
                  <span className="text-xs text-gray-500">/ {dailyGoal} kcal</span>
                </div>
              </div>
              <p className="text-sm text-gray-600">
                {dailyGoal - totals.calories > 0
                  ? `${dailyGoal - totals.calories} kcal remaining`
                  : `${totals.calories - dailyGoal} kcal over limit`}
              </p>
            </div>

            {/* Macros */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="font-bold text-gray-900 mb-4">Macronutrients</h3>
              <div className="space-y-4">
                {[
                  { name: 'Protein', value: totals.protein, goal: 120, color: 'bg-blue-500', unit: 'g' },
                  { name: 'Carbs', value: totals.carbs, goal: 250, color: 'bg-yellow-500', unit: 'g' },
                  { name: 'Fat', value: totals.fat, goal: 65, color: 'bg-red-500', unit: 'g' },
                  { name: 'Fiber', value: totals.fiber, goal: 30, color: 'bg-green-500', unit: 'g' },
                ].map(macro => (
                  <div key={macro.name}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-gray-600">{macro.name}</span>
                      <span className="text-sm font-medium">{Math.round(macro.value)}{macro.unit} / {macro.goal}{macro.unit}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className={`${macro.color} h-2 rounded-full transition-all`}
                        style={{ width: `${Math.min((macro.value / macro.goal) * 100, 100)}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Tips */}
            <div className="bg-green-50 border border-green-200 rounded-xl p-4">
              <h4 className="font-semibold text-green-800 mb-2">💡 Nutrition Tips</h4>
              <ul className="text-sm text-green-700 space-y-1.5">
                <li>&#8226; Aim for whole, unprocessed foods</li>
                <li>&#8226; Eat protein with every meal</li>
                <li>&#8226; Drink water before meals</li>
                <li>&#8226; Fill half your plate with vegetables</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default CalorieCounterPage
