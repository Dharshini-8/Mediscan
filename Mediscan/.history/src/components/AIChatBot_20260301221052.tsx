'use client'

import { useState, useRef, useEffect } from 'react'

interface Message {
  id: number
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

const healthResponses: Record<string, string> = {
  'headache': '🧠 **Headache Assessment:**\n\nCommon causes include tension, dehydration, stress, or lack of sleep.\n\n**Immediate Steps:**\n• Drink a full glass of water\n• Rest in a quiet, dark room\n• Apply a cold compress to your forehead\n• Take OTC pain relief if needed (follow package directions)\n\n**Seek medical attention if:**\n• Headache is sudden and severe ("thunderclap")\n• Accompanied by fever, stiff neck, confusion\n• Following a head injury\n• Persists for more than 3 days',
  
  'fever': '🌡️ **Fever Assessment:**\n\nA temperature above 100.4°F (38°C) indicates a fever.\n\n**Home Care:**\n• Stay hydrated — drink water, clear broths, herbal teas\n• Rest as much as possible\n• Use a light blanket if you have chills\n• Take acetaminophen or ibuprofen as directed\n\n**Seek immediate help if:**\n• Temperature exceeds 103°F (39.4°C)\n• Fever lasts more than 3 days\n• You experience confusion or difficulty breathing\n• Accompanied by severe headache or rash',
  
  'cold': '🤧 **Cold/Flu Assessment:**\n\nCommon cold symptoms include runny nose, sore throat, cough, and congestion.\n\n**Home Remedies:**\n• Rest and sleep adequately (8-10 hours)\n• Drink warm fluids — honey lemon tea, chicken soup\n• Use saline nasal spray for congestion\n• Gargle with warm salt water for sore throat\n• Use a humidifier in your room\n\n**See a doctor if:**\n• Symptoms worsen after 7-10 days\n• High fever develops (>101°F)\n• Difficulty breathing or chest pain',
  
  'anxiety': '🧘 **Anxiety & Mental Health Support:**\n\nAnxiety is a normal response but can become overwhelming.\n\n**Calming Techniques:**\n• **4-7-8 Breathing:** Inhale 4 sec, hold 7 sec, exhale 8 sec\n• **Grounding (5-4-3-2-1):** Name 5 things you see, 4 you touch, 3 you hear, 2 you smell, 1 you taste\n• Take a slow walk in nature\n• Limit caffeine and screen time\n• Practice mindfulness or meditation\n\n**Remember:** Seeking help is a sign of strength, not weakness. Consider speaking with a mental health professional.',
  
  'sleep': '😴 **Sleep Health Guidance:**\n\nAdults need 7-9 hours of quality sleep per night.\n\n**Sleep Hygiene Tips:**\n• Maintain a consistent sleep schedule\n• Create a dark, cool, quiet sleeping environment\n• Avoid screens 1 hour before bed\n• No caffeine after 2 PM\n• Exercise regularly (but not right before bed)\n• Try relaxation techniques before sleeping\n\n**When to consult a doctor:**\n• Chronic insomnia lasting over a month\n• Loud snoring or breathing pauses during sleep\n• Excessive daytime sleepiness despite adequate sleep',
  
  'diet': '🥗 **Nutrition & Diet Guidance:**\n\nA balanced diet is fundamental to good health.\n\n**Key Principles:**\n• **Fruits & Vegetables:** Aim for 5+ servings daily\n• **Whole Grains:** Choose brown rice, oats, whole wheat\n• **Lean Proteins:** Fish, chicken, legumes, tofu\n• **Healthy Fats:** Olive oil, nuts, avocados\n• **Hydration:** Drink 8+ glasses of water daily\n\n**Avoid/Limit:**\n• Processed foods and sugary drinks\n• Excessive salt and saturated fats\n• Alcohol consumption\n\n**Remember:** No single food is a miracle cure. Consistency matters more than perfection.',
  
  'exercise': '🏃 **Exercise & Fitness Guidance:**\n\nRegular physical activity is vital for physical and mental health.\n\n**Recommended Activity:**\n• **Cardio:** 150 mins moderate or 75 mins vigorous per week\n• **Strength:** 2+ days per week targeting all major muscle groups\n• **Flexibility:** Stretch daily, try yoga\n• **Balance:** Important especially as you age\n\n**Getting Started:**\n• Start with 10-minute walks and build up\n• Find activities you enjoy\n• Exercise with a friend for accountability\n• Listen to your body — rest when needed\n\n**Consult a doctor before starting if you have chronic conditions.**',
  
  'default': '🏥 **mediScan Health Assistant:**\n\nI can help with general health information on topics like:\n• Common symptoms (headache, fever, cold, cough)\n• Mental health & anxiety support\n• Sleep health tips\n• Nutrition & diet guidance\n• Exercise recommendations\n• First aid basics\n\nPlease describe your health concern and I\'ll provide helpful information.\n\n⚠️ **Important:** I provide general health information only. For medical emergencies, call your local emergency number immediately. Always consult a qualified healthcare professional for diagnosis and treatment.'
}

function getAIResponse(message: string): string {
  const lower = message.toLowerCase()
  
  if (lower.includes('headache') || lower.includes('head pain') || lower.includes('migraine')) return healthResponses['headache']
  if (lower.includes('fever') || lower.includes('temperature') || lower.includes('hot')) return healthResponses['fever']
  if (lower.includes('cold') || lower.includes('flu') || lower.includes('cough') || lower.includes('sneez') || lower.includes('sore throat') || lower.includes('runny nose')) return healthResponses['cold']
  if (lower.includes('anxiety') || lower.includes('anxious') || lower.includes('stress') || lower.includes('panic') || lower.includes('worried') || lower.includes('mental') || lower.includes('depress')) return healthResponses['anxiety']
  if (lower.includes('sleep') || lower.includes('insomnia') || lower.includes('tired') || lower.includes('fatigue') || lower.includes('rest')) return healthResponses['sleep']
  if (lower.includes('diet') || lower.includes('food') || lower.includes('eat') || lower.includes('nutrition') || lower.includes('weight')) return healthResponses['diet']
  if (lower.includes('exercise') || lower.includes('workout') || lower.includes('fitness') || lower.includes('gym') || lower.includes('run') || lower.includes('walk')) return healthResponses['exercise']
  if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) return '👋 Hello! I\'m your mediScan Health Assistant. How can I help you today?\n\nYou can ask me about common symptoms, mental health, diet, exercise, sleep, or any health concern. What\'s on your mind?'
  if (lower.includes('thank')) return '😊 You\'re welcome! Remember, your health is your greatest wealth. Take care of yourself, and don\'t hesitate to reach out to a healthcare professional if you need further assistance. Stay healthy! 💙'
  if (lower.includes('emergency') || lower.includes('911') || lower.includes('urgent')) return '🚨 **EMERGENCY NOTICE:**\n\nIf you are experiencing a medical emergency, please:\n\n1. **Call 911** (or your local emergency number) immediately\n2. **Stay calm** and follow dispatcher instructions\n3. **Do not drive yourself** — wait for emergency services\n\n**Signs of a medical emergency:**\n• Chest pain or difficulty breathing\n• Sudden numbness or weakness\n• Severe bleeding\n• Loss of consciousness\n• Severe allergic reaction\n\nYour safety is the top priority. Please seek immediate professional help.'
  
  return healthResponses['default']
}

const AIChatBot = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: 'assistant',
      content: '👋 Welcome to mediScan AI Assistant!\n\nI\'m here to help with your health questions. I can provide guidance on:\n• Symptoms & conditions\n• Mental wellness\n• Diet & nutrition\n• Exercise & fitness\n• Sleep health\n\nHow can I help you today?',
      timestamp: new Date()
    }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: messages.length + 1,
      role: 'user',
      content: input,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    setTimeout(async () => {
      let responseText = ''
      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: input })
        })
        const data = await res.json()
        responseText = data.response || getAIResponse(input)
      } catch {
        responseText = getAIResponse(input)
      }
      const botMessage: Message = {
        id: messages.length + 2,
        role: 'assistant',
        content: responseText,
        timestamp: new Date()
      }
      setMessages(prev => [...prev, botMessage])
      setIsTyping(false)
    }, 1000)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <>
      {/* Floating Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 bg-primary-600 text-white p-4 rounded-full shadow-2xl hover:bg-primary-700 transition-all duration-300 hover:scale-110"
        aria-label="Open AI Chat Assistant"
      >
        {isOpen ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-96 max-w-[calc(100vw-3rem)] bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden" style={{ height: '500px' }}>
          {/* Chat Header */}
          <div className="bg-gradient-to-r from-primary-600 to-purple-600 text-white p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mr-3">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-sm">mediScan AI Assistant</h3>
                  <p className="text-xs text-white/80">Always here to help</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map(msg => (
              <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-sm whitespace-pre-wrap leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-primary-600 text-white rounded-br-md' 
                    : 'bg-white text-gray-800 shadow-sm border border-gray-100 rounded-bl-md'
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white p-3 rounded-2xl rounded-bl-md shadow-sm border border-gray-100">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions */}
          <div className="px-4 pt-2 flex gap-2 flex-wrap">
            {['Headache', 'Anxiety', 'Sleep Tips', 'Diet'].map(suggestion => (
              <button
                key={suggestion}
                onClick={() => { setInput(suggestion); }}
                className="text-xs px-3 py-1 bg-primary-50 text-primary-600 rounded-full hover:bg-primary-100 transition-colors"
              >
                {suggestion}
              </button>
            ))}
          </div>

          {/* Input Area */}
          <div className="p-4 border-t border-gray-100 bg-white">
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Ask about your health..."
                className="flex-1 border border-gray-300 rounded-full px-4 py-2 text-sm text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                className="bg-primary-600 text-white p-2 rounded-full hover:bg-primary-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
            <p className="text-xs text-gray-400 mt-2 text-center">
              For emergencies, call 911. This is not a substitute for medical advice.
            </p>
          </div>
        </div>
      )}
    </>
  )
}

export default AIChatBot
