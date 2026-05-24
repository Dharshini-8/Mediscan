'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const BMICalculatorPage = () => {
  const [unit, setUnit] = useState<'metric' | 'imperial'>('metric')
  const [weight, setWeight] = useState('')
  const [height, setHeight] = useState('')
  const [heightFeet, setHeightFeet] = useState('')
  const [heightInches, setHeightInches] = useState('')
  const [bmi, setBmi] = useState<number | null>(null)
  const [category, setCategory] = useState('')

  const calculateBMI = () => {
    let bmiValue: number

    if (unit === 'metric') {
      const w = parseFloat(weight)
      const h = parseFloat(height) / 100 // convert cm to m
      if (!w || !h || h === 0) return
      bmiValue = w / (h * h)
    } else {
      const w = parseFloat(weight)
      const totalInches = (parseFloat(heightFeet) * 12) + parseFloat(heightInches || '0')
      if (!w || !totalInches || totalInches === 0) return
      bmiValue = (w * 703) / (totalInches * totalInches)
    }

    bmiValue = Math.round(bmiValue * 10) / 10
    setBmi(bmiValue)

    if (bmiValue < 18.5) setCategory('Underweight')
    else if (bmiValue < 25) setCategory('Normal weight')
    else if (bmiValue < 30) setCategory('Overweight')
    else setCategory('Obese')
  }

  const getBMIColor = () => {
    if (!bmi) return 'text-gray-600'
    if (bmi < 18.5) return 'text-blue-600'
    if (bmi < 25) return 'text-green-600'
    if (bmi < 30) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getBMIBarPosition = () => {
    if (!bmi) return 0
    const clamped = Math.min(Math.max(bmi, 10), 45)
    return ((clamped - 10) / 35) * 100
  }

  const bmiCategories = [
    { range: '< 18.5', label: 'Underweight', color: 'bg-blue-400', description: 'May indicate nutritional deficiency. Consult a healthcare provider for a personalized nutrition plan.' },
    { range: '18.5 – 24.9', label: 'Normal weight', color: 'bg-green-400', description: 'Generally associated with good health outcomes. Maintain through balanced diet and regular activity.' },
    { range: '25 – 29.9', label: 'Overweight', color: 'bg-yellow-400', description: 'Slightly increased health risks. Small lifestyle changes can make a significant difference.' },
    { range: '30+', label: 'Obese', color: 'bg-red-400', description: 'Higher risk for chronic diseases. Consult a healthcare provider for personalized guidance and support.' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <Header />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">BMI Calculator ⚖️</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Calculate your Body Mass Index to understand your weight relative to your height. 
            Remember — BMI is just one indicator and doesn&apos;t tell the full picture of health.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          {/* Unit Toggle */}
          <div className="flex justify-center mb-8">
            <div className="bg-gray-100 rounded-lg p-1 inline-flex">
              <button
                onClick={() => setUnit('metric')}
                className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${
                  unit === 'metric' ? 'bg-primary-600 text-white shadow-sm' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Metric (kg/cm)
              </button>
              <button
                onClick={() => setUnit('imperial')}
                className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${
                  unit === 'imperial' ? 'bg-primary-600 text-white shadow-sm' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Imperial (lbs/ft)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Weight */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Weight ({unit === 'metric' ? 'kg' : 'lbs'})
              </label>
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 text-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                placeholder={unit === 'metric' ? 'e.g., 70' : 'e.g., 154'}
              />
            </div>

            {/* Height */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Height {unit === 'metric' ? '(cm)' : ''}
              </label>
              {unit === 'metric' ? (
                <input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 text-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="e.g., 175"
                />
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="number"
                    value={heightFeet}
                    onChange={(e) => setHeightFeet(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 text-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    placeholder="Feet"
                  />
                  <input
                    type="number"
                    value={heightInches}
                    onChange={(e) => setHeightInches(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 text-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    placeholder="Inches"
                  />
                </div>
              )}
            </div>
          </div>

          <button
            onClick={calculateBMI}
            className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors text-lg"
          >
            Calculate BMI
          </button>

          {/* Results */}
          {bmi !== null && (
            <div className="mt-8">
              <div className="text-center mb-6">
                <p className="text-sm text-gray-600 mb-1">Your BMI</p>
                <p className={`text-6xl font-bold ${getBMIColor()}`}>{bmi}</p>
                <p className={`text-xl font-medium mt-2 ${getBMIColor()}`}>{category}</p>
              </div>

              {/* BMI Scale Bar */}
              <div className="relative mb-8">
                <div className="flex h-4 rounded-full overflow-hidden">
                  <div className="bg-blue-400 flex-1" />
                  <div className="bg-green-400 flex-1" />
                  <div className="bg-yellow-400 flex-1" />
                  <div className="bg-red-400 flex-1" />
                </div>
                <div 
                  className="absolute top-0 -mt-1 w-0 h-0 transform -translate-x-1/2"
                  style={{ left: `${getBMIBarPosition()}%` }}
                >
                  <div className="w-6 h-6 bg-gray-800 rounded-full border-2 border-white shadow-lg" />
                </div>
                <div className="flex justify-between mt-2 text-xs text-gray-500">
                  <span>10</span>
                  <span>18.5</span>
                  <span>25</span>
                  <span>30</span>
                  <span>45</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* BMI Categories Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {bmiCategories.map((cat, i) => (
            <div key={i} className="bg-white rounded-xl shadow-sm p-5 flex items-start">
              <div className={`w-4 h-4 ${cat.color} rounded-full mr-3 mt-1 flex-shrink-0`} />
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold text-gray-900">{cat.label}</span>
                  <span className="text-xs text-gray-500">BMI {cat.range}</span>
                </div>
                <p className="text-sm text-gray-600">{cat.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Important Notice */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
          <h3 className="font-semibold text-yellow-800 mb-2">⚠️ Important Limitations of BMI</h3>
          <ul className="text-sm text-yellow-700 space-y-2">
            <li>• BMI does not differentiate between muscle mass, bone density, and body fat</li>
            <li>• Athletes and very muscular individuals may have a high BMI but be perfectly healthy</li>
            <li>• BMI does not account for age, sex, ethnicity, or body fat distribution</li>
            <li>• It should be used as a screening tool, not a diagnostic measure</li>
            <li>• Consult with a healthcare professional for a comprehensive health assessment</li>
          </ul>
          <p className="text-sm text-yellow-800 mt-3 font-medium">
            Your worth is not defined by a number. This tool is meant to inform, not to judge.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default BMICalculatorPage
