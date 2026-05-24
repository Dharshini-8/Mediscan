import { NextResponse } from 'next/server'
import { riskQuestions } from '@/lib/database'

export async function GET() {
  return NextResponse.json({ success: true, data: riskQuestions })
}

export async function POST(request: Request) {
  const body = await request.json()
  const { answers } = body as { answers: Record<string, number> }

  if (!answers || Object.keys(answers).length === 0) {
    return NextResponse.json({ success: false, error: 'Answers are required' }, { status: 400 })
  }

  const totalPossible = riskQuestions.length * 3
  const totalScore = Object.values(answers).reduce((sum, v) => sum + v, 0)
  const percentage = Math.round((totalScore / totalPossible) * 100)

  // Category scores
  const categoryScores: Record<string, { score: number; max: number }> = {}
  for (const q of riskQuestions) {
    if (!categoryScores[q.category]) categoryScores[q.category] = { score: 0, max: 0 }
    categoryScores[q.category].max += 3
    categoryScores[q.category].score += answers[q.id] ?? 0
  }

  let riskLevel: string
  let summary: string
  const recommendations: string[] = []

  if (percentage >= 80) {
    riskLevel = 'Low Risk'
    summary = 'Great job! Your lifestyle choices indicate a low health risk. Keep up the excellent habits.'
    recommendations.push('Continue your current healthy routines', 'Schedule annual preventive checkups', 'Stay active and maintain social connections')
  } else if (percentage >= 60) {
    riskLevel = 'Moderate Risk'
    summary = 'You are doing well in some areas but there is room for improvement. Small changes can significantly reduce your health risks.'
    recommendations.push('Try adding one more day of exercise per week', 'Increase fruit and vegetable intake', 'Focus on improving your sleep quality', 'Consider stress management techniques')
  } else if (percentage >= 40) {
    riskLevel = 'Elevated Risk'
    summary = 'Several areas of your lifestyle could benefit from changes. We recommend consulting with a healthcare provider to create a health improvement plan.'
    recommendations.push('Schedule a comprehensive health checkup', 'Work with a nutritionist on dietary improvements', 'Begin a gradual exercise program', 'Address sleep and stress issues', 'Consider reducing alcohol and tobacco use')
  } else {
    riskLevel = 'High Risk'
    summary = 'Your responses indicate significant health risks. Please consult with a healthcare professional as soon as possible for a full evaluation.'
    recommendations.push('See a doctor for a full health assessment immediately', 'Get screened for common chronic conditions', 'Seek support for habit changes (smoking, alcohol)', 'Prioritize sleep and stress management', 'Start with small, sustainable lifestyle changes')
  }

  // Per-category recommendations
  const weakCategories = Object.entries(categoryScores)
    .filter(([, v]) => (v.score / v.max) < 0.5)
    .map(([cat]) => cat)

  return NextResponse.json({
    success: true,
    score: totalScore,
    maxScore: totalPossible,
    percentage,
    riskLevel,
    summary,
    recommendations,
    categoryScores: Object.fromEntries(
      Object.entries(categoryScores).map(([cat, v]) => [cat, { ...v, percentage: Math.round((v.score / v.max) * 100) }])
    ),
    weakAreas: weakCategories,
  })
}
