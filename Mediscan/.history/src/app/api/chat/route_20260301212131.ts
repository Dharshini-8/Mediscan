import { NextResponse } from 'next/server'

interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

const knowledgeBase: Record<string, string> = {
  headache: 'Headaches can result from tension, dehydration, lack of sleep, eye strain, or underlying conditions. **Self-care**: Stay hydrated, rest, try OTC pain relief. **See a doctor** if headaches are severe, sudden, or accompanied by vision changes, fever, or stiff neck.',
  fever: 'Fever is usually a sign your body is fighting an infection. **Self-care**: Rest, drink fluids, take acetaminophen/ibuprofen. **See a doctor** if temperature exceeds 103°F, lasts more than 3 days, or is accompanied by rash, confusion, or difficulty breathing.',
  cold: 'Common cold symptoms include runny nose, sneezing, congestion, sore throat, and mild cough. **Self-care**: Rest, fluids, OTC decongestants, honey for cough. Most colds resolve in 7-10 days. **See a doctor** if symptoms worsen after 10 days or you develop high fever.',
  anxiety: 'Anxiety is a normal stress response, but persistent anxiety may benefit from support. **Self-care**: Deep breathing (4-7-8 technique), regular exercise, limit caffeine, mindfulness meditation. **See a doctor** if anxiety interferes with daily life, causes panic attacks, or leads to avoidance behaviors.',
  diabetes: 'Diabetes management involves blood sugar monitoring, medication adherence, healthy eating, and regular exercise. Key targets: Fasting glucose 80-130 mg/dL, HbA1c below 7%. Regular eye exams, foot checks, and kidney function tests are essential.',
  blood_pressure: 'Normal BP is below 120/80 mmHg. Elevated: 120-129/<80. Stage 1 HTN: 130-139/80-89. Stage 2: 140+/90+. **Management**: Low-sodium diet (DASH diet), regular exercise 150 min/week, weight management, stress reduction, medication if prescribed.',
  sleep: 'Adults need 7-9 hours of sleep. **Good sleep hygiene**: Consistent schedule, cool dark room (65-68°F), no screens 1 hour before bed, limit caffeine after 2 PM, avoid heavy meals before sleep. **See a doctor** if you snore loudly, stop breathing during sleep, or have persistent insomnia.',
  nutrition: 'A balanced diet includes: 50% fruits/vegetables, 25% whole grains, 25% lean protein. Aim for 25-30g fiber daily. Limit added sugars to <25g (women) or <36g (men). Stay hydrated with 8+ glasses of water. Omega-3s from fish, nuts, and seeds support heart and brain health.',
  exercise: 'Adults should aim for: 150 minutes moderate aerobic activity OR 75 minutes vigorous activity per week, PLUS muscle-strengthening 2+ days/week. Start slowly if inactive. Walking 30 minutes daily reduces heart disease risk by 30-40%.',
  vaccination: 'Key adult vaccines: Annual flu shot, COVID-19 boosters as recommended, Tdap every 10 years, Shingles (50+), Pneumonia (65+). Keep a vaccine record. Discuss with your doctor based on age, health conditions, and travel plans.',
  mental_health: 'Mental health is as important as physical health. Warning signs: persistent sadness, withdrawal from activities, sleep changes, appetite changes, difficulty concentrating. **Resources**: Talk to a therapist, call 988 Suicide & Crisis Lifeline, practice self-care, maintain social connections.',
  emergency: '**Call 911 for**: Chest pain, difficulty breathing, stroke symptoms (FAST: Face drooping, Arm weakness, Speech difficulty, Time to call), severe allergic reactions, severe bleeding, loss of consciousness, poisoning, severe burns.',
}

function generateResponse(message: string): string {
  const lower = message.toLowerCase()

  // Check knowledge base
  for (const [key, response] of Object.entries(knowledgeBase)) {
    if (lower.includes(key) || lower.includes(key.replace('_', ' '))) {
      return response
    }
  }

  // Common greetings
  if (lower.match(/^(hi|hello|hey|good morning|good evening)/)) {
    return 'Hello! I\'m your mediScan AI Health Assistant. I can help you with health questions about symptoms, medications, nutrition, exercise, mental health, and more. How can I assist you today?'
  }

  if (lower.includes('thank')) {
    return 'You\'re welcome! Remember, I provide general health information. For personalized medical advice, please consult with a healthcare professional. Is there anything else I can help with?'
  }

  if (lower.includes('appointment') || lower.includes('book') || lower.includes('doctor')) {
    return 'I can help you find a doctor! Visit our **Find Doctors** page to search by specialty and book an appointment. You can also check your upcoming appointments in the **Dashboard**. Would you like help with anything else?'
  }

  if (lower.includes('medication') || lower.includes('medicine') || lower.includes('drug')) {
    return 'For medication questions, check out our **Medication Tracker** to manage your prescriptions, or use the **Drug Interaction Checker** in Health Scan to verify medication safety. Always take medications as prescribed and inform your doctor of all supplements.'
  }

  if (lower.includes('bmi') || lower.includes('weight') || lower.includes('overweight')) {
    return 'You can calculate your BMI using our **BMI Calculator** tool. However, BMI is just one metric — it doesn\'t account for muscle mass, bone density, or body composition. A healthy lifestyle with balanced nutrition and regular exercise matters more than the number on the scale.'
  }

  return 'I appreciate your question! While I may not have specific information on that topic, I can help with general health questions about symptoms, medications, nutrition, exercise, sleep, mental health, and emergency guidance. Could you provide more details or try rephrasing? For specific medical advice, please consult a healthcare professional.'
}

export async function POST(request: Request) {
  const body = await request.json()
  const { message, history } = body as { message: string; history?: ChatMessage[] }

  if (!message) {
    return NextResponse.json({ success: false, error: 'Message is required' }, { status: 400 })
  }

  // Simulate processing delay
  const response = generateResponse(message)

  return NextResponse.json({
    success: true,
    response,
    timestamp: new Date().toISOString(),
  })
}
