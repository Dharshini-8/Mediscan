import { NextResponse } from 'next/server'
import { healthMetrics, currentPatient } from '@/lib/database'

export async function GET() {
  const latest = healthMetrics[healthMetrics.length - 1]
  const weekAgo = healthMetrics[healthMetrics.length - 8]

  const trends = {
    heartRate: { current: latest.heartRate, change: latest.heartRate - weekAgo.heartRate },
    bloodPressure: {
      systolic: latest.bloodPressureSystolic,
      diastolic: latest.bloodPressureDiastolic,
      change: latest.bloodPressureSystolic - weekAgo.bloodPressureSystolic,
    },
    weight: { current: latest.weight, change: +(latest.weight - weekAgo.weight).toFixed(1) },
    steps: { current: latest.steps, weekAvg: Math.round(healthMetrics.slice(-7).reduce((a, m) => a + m.steps, 0) / 7) },
    sleep: { current: latest.sleepHours, weekAvg: +(healthMetrics.slice(-7).reduce((a, m) => a + m.sleepHours, 0) / 7).toFixed(1) },
    water: { current: latest.waterIntakeMl, weekAvg: Math.round(healthMetrics.slice(-7).reduce((a, m) => a + m.waterIntakeMl, 0) / 7) },
    calories: { consumed: latest.caloriesConsumed, burned: latest.caloriesBurned },
  }

  return NextResponse.json({
    success: true,
    patient: currentPatient,
    latest,
    trends,
    history: healthMetrics,
  })
}

export async function POST(request: Request) {
  const body = await request.json()
  const newMetric = {
    id: `hm-${String(healthMetrics.length + 1).padStart(3, '0')}`,
    patientId: 'pat-001',
    date: new Date().toISOString().split('T')[0],
    ...body
  }
  healthMetrics.push(newMetric)
  return NextResponse.json({ success: true, data: newMetric }, { status: 201 })
}
