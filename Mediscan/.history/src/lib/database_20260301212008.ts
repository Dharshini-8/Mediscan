// =============================================================================
// mediScan — In-Memory Mock Database
// Simulates a real backend data layer with rich healthcare data
// =============================================================================

export interface Doctor {
  id: string
  name: string
  specialty: string
  experience: number
  rating: number
  reviews: number
  avatar: string
  available: boolean
  nextSlot: string
  consultationFee: number
  hospital: string
  education: string
  languages: string[]
  bio: string
}

export interface Patient {
  id: string
  name: string
  email: string
  age: number
  gender: string
  bloodType: string
  height: number
  weight: number
  allergies: string[]
  conditions: string[]
  emergencyContact: { name: string; phone: string; relation: string }
}

export interface Appointment {
  id: string
  patientId: string
  doctorId: string
  doctorName: string
  specialty: string
  date: string
  time: string
  status: 'upcoming' | 'completed' | 'cancelled'
  type: 'in-person' | 'video' | 'phone'
  notes: string
  prescriptions?: string[]
}

export interface HealthMetric {
  id: string
  patientId: string
  date: string
  heartRate: number
  bloodPressureSystolic: number
  bloodPressureDiastolic: number
  temperature: number
  oxygenSaturation: number
  bloodSugar: number
  weight: number
  steps: number
  sleepHours: number
  waterIntakeMl: number
  caloriesConsumed: number
  caloriesBurned: number
}

export interface Medication {
  id: string
  patientId: string
  name: string
  dosage: string
  frequency: string
  timeOfDay: string[]
  startDate: string
  endDate: string | null
  prescribedBy: string
  purpose: string
  sideEffects: string[]
  refillDate: string
  remaining: number
  active: boolean
}

export interface LabResult {
  id: string
  patientId: string
  testName: string
  date: string
  category: string
  results: { parameter: string; value: string; unit: string; normalRange: string; status: 'normal' | 'low' | 'high' }[]
  orderedBy: string
  lab: string
}

export interface DrugInteraction {
  drug1: string
  drug2: string
  severity: 'mild' | 'moderate' | 'severe'
  description: string
  recommendation: string
}

export interface FoodItem {
  name: string
  calories: number
  protein: number
  carbs: number
  fat: number
  fiber: number
  category: string
}

// ─── Doctors ─────────────────────────────────────────────────────────────────

export const doctors: Doctor[] = [
  {
    id: 'dr-001', name: 'Dr. Sarah Chen', specialty: 'Cardiology', experience: 15,
    rating: 4.9, reviews: 342, avatar: '/avatars/dr-chen.jpg', available: true,
    nextSlot: '2026-03-02 09:00', consultationFee: 150,
    hospital: 'Metropolitan Heart Center', education: 'Harvard Medical School',
    languages: ['English', 'Mandarin'], bio: 'Board-certified cardiologist specializing in preventive cardiology and heart failure management. Pioneer in non-invasive cardiac imaging.'
  },
  {
    id: 'dr-002', name: 'Dr. James Rodriguez', specialty: 'General Practice', experience: 12,
    rating: 4.8, reviews: 589, avatar: '/avatars/dr-rodriguez.jpg', available: true,
    nextSlot: '2026-03-01 14:00', consultationFee: 80,
    hospital: 'Community Health Partners', education: 'Johns Hopkins University',
    languages: ['English', 'Spanish'], bio: 'Family medicine physician focused on whole-person care. Expertise in chronic disease management and preventive screenings.'
  },
  {
    id: 'dr-003', name: 'Dr. Aisha Patel', specialty: 'Dermatology', experience: 10,
    rating: 4.9, reviews: 276, avatar: '/avatars/dr-patel.jpg', available: true,
    nextSlot: '2026-03-03 10:30', consultationFee: 130,
    hospital: 'Skin & Wellness Institute', education: 'Stanford University',
    languages: ['English', 'Hindi', 'Gujarati'], bio: 'Dermatologist specializing in skin cancer screening, acne treatment, and cosmetic dermatology. Published researcher in melanoma detection.'
  },
  {
    id: 'dr-004', name: 'Dr. Michael Thompson', specialty: 'Orthopedics', experience: 18,
    rating: 4.7, reviews: 421, avatar: '/avatars/dr-thompson.jpg', available: false,
    nextSlot: '2026-03-05 08:00', consultationFee: 170,
    hospital: 'Pacific Orthopedic Center', education: 'Mayo Clinic School of Medicine',
    languages: ['English'], bio: 'Orthopedic surgeon specializing in sports medicine and joint replacement. Team physician for regional athletics programs.'
  },
  {
    id: 'dr-005', name: 'Dr. Emily Nakamura', specialty: 'Psychiatry', experience: 9,
    rating: 4.9, reviews: 198, avatar: '/avatars/dr-nakamura.jpg', available: true,
    nextSlot: '2026-03-02 11:00', consultationFee: 160,
    hospital: 'Mindful Health Center', education: 'Columbia University',
    languages: ['English', 'Japanese'], bio: 'Psychiatrist specializing in anxiety, depression, and PTSD. Integrates evidence-based therapy with compassionate care.'
  },
  {
    id: 'dr-006', name: 'Dr. Robert Kim', specialty: 'Neurology', experience: 14,
    rating: 4.8, reviews: 312, avatar: '/avatars/dr-kim.jpg', available: true,
    nextSlot: '2026-03-04 09:30', consultationFee: 180,
    hospital: 'Advanced Neuroscience Center', education: 'UCLA Medical School',
    languages: ['English', 'Korean'], bio: 'Neurologist specializing in headache disorders, epilepsy, and neurodegenerative diseases. Pioneer in telemedicine neurology.'
  },
  {
    id: 'dr-007', name: 'Dr. Fatima Al-Hassan', specialty: 'Pediatrics', experience: 11,
    rating: 4.9, reviews: 453, avatar: '/avatars/dr-alhassan.jpg', available: true,
    nextSlot: '2026-03-01 15:30', consultationFee: 90,
    hospital: 'Children\'s Wellness Center', education: 'University of Michigan',
    languages: ['English', 'Arabic'], bio: 'Pediatrician passionate about childhood development, vaccination education, and adolescent health. Advocates for family-centered care.'
  },
  {
    id: 'dr-008', name: 'Dr. David Okonkwo', specialty: 'Endocrinology', experience: 13,
    rating: 4.7, reviews: 187, avatar: '/avatars/dr-okonkwo.jpg', available: true,
    nextSlot: '2026-03-03 14:00', consultationFee: 140,
    hospital: 'Metro Diabetes & Hormone Clinic', education: 'Duke University',
    languages: ['English', 'Igbo'], bio: 'Endocrinologist specializing in diabetes management, thyroid disorders, and hormonal imbalances. Research focus on insulin resistance.'
  },
  {
    id: 'dr-009', name: 'Dr. Lisa Park', specialty: 'Ophthalmology', experience: 16,
    rating: 4.8, reviews: 295, avatar: '/avatars/dr-park.jpg', available: false,
    nextSlot: '2026-03-06 10:00', consultationFee: 155,
    hospital: 'Vision Care Institute', education: 'Emory University',
    languages: ['English', 'Korean'], bio: 'Ophthalmologist specializing in cataract surgery, glaucoma treatment, and retinal diseases. Performed over 5,000 surgeries.'
  },
  {
    id: 'dr-010', name: 'Dr. Antonio Garcia', specialty: 'Gastroenterology', experience: 11,
    rating: 4.6, reviews: 223, avatar: '/avatars/dr-garcia.jpg', available: true,
    nextSlot: '2026-03-02 16:00', consultationFee: 145,
    hospital: 'Digestive Health Partners', education: 'UT Southwestern',
    languages: ['English', 'Spanish', 'Portuguese'], bio: 'Gastroenterologist specializing in IBS, inflammatory bowel disease, and liver disorders. Advocate for gut-brain health connection.'
  }
]

// ─── Current Patient ─────────────────────────────────────────────────────────

export const currentPatient: Patient = {
  id: 'pat-001', name: 'Alex Johnson', email: 'alex.johnson@email.com',
  age: 32, gender: 'Male', bloodType: 'O+', height: 178, weight: 76,
  allergies: ['Penicillin', 'Shellfish'],
  conditions: ['Mild Asthma', 'Seasonal Allergies'],
  emergencyContact: { name: 'Maria Johnson', phone: '+1-555-0142', relation: 'Spouse' }
}

// ─── Appointments ────────────────────────────────────────────────────────────

export const appointments: Appointment[] = [
  { id: 'apt-001', patientId: 'pat-001', doctorId: 'dr-001', doctorName: 'Dr. Sarah Chen', specialty: 'Cardiology', date: '2026-03-05', time: '09:00 AM', status: 'upcoming', type: 'in-person', notes: 'Annual heart checkup', prescriptions: [] },
  { id: 'apt-002', patientId: 'pat-001', doctorId: 'dr-002', doctorName: 'Dr. James Rodriguez', specialty: 'General Practice', date: '2026-03-10', time: '02:30 PM', status: 'upcoming', type: 'video', notes: 'Follow-up on blood work results' },
  { id: 'apt-003', patientId: 'pat-001', doctorId: 'dr-005', doctorName: 'Dr. Emily Nakamura', specialty: 'Psychiatry', date: '2026-03-15', time: '11:00 AM', status: 'upcoming', type: 'video', notes: 'Routine mental health check-in' },
  { id: 'apt-004', patientId: 'pat-001', doctorId: 'dr-003', doctorName: 'Dr. Aisha Patel', specialty: 'Dermatology', date: '2026-02-20', time: '10:30 AM', status: 'completed', type: 'in-person', notes: 'Skin mole evaluation — all clear', prescriptions: ['Sunscreen SPF 50 daily'] },
  { id: 'apt-005', patientId: 'pat-001', doctorId: 'dr-002', doctorName: 'Dr. James Rodriguez', specialty: 'General Practice', date: '2026-02-15', time: '09:00 AM', status: 'completed', type: 'in-person', notes: 'Annual physical — all vitals normal', prescriptions: ['Vitamin D 2000 IU daily', 'Cetirizine 10mg PRN'] },
  { id: 'apt-006', patientId: 'pat-001', doctorId: 'dr-004', doctorName: 'Dr. Michael Thompson', specialty: 'Orthopedics', date: '2026-02-10', time: '03:00 PM', status: 'cancelled', type: 'in-person', notes: 'Knee pain evaluation — rescheduled' },
]

// ─── Health Metrics (last 14 days) ──────────────────────────────────────────

export const healthMetrics: HealthMetric[] = Array.from({ length: 14 }, (_, i) => {
  const date = new Date(2026, 1, 15 + i)
  return {
    id: `hm-${String(i + 1).padStart(3, '0')}`,
    patientId: 'pat-001',
    date: date.toISOString().split('T')[0],
    heartRate: 68 + Math.floor(Math.random() * 15),
    bloodPressureSystolic: 115 + Math.floor(Math.random() * 12),
    bloodPressureDiastolic: 72 + Math.floor(Math.random() * 8),
    temperature: +(97.8 + Math.random() * 1.2).toFixed(1),
    oxygenSaturation: 96 + Math.floor(Math.random() * 4),
    bloodSugar: 85 + Math.floor(Math.random() * 20),
    weight: +(75.2 + (Math.random() - 0.5) * 1.5).toFixed(1),
    steps: 5000 + Math.floor(Math.random() * 7000),
    sleepHours: +(6 + Math.random() * 2.5).toFixed(1),
    waterIntakeMl: 1500 + Math.floor(Math.random() * 1500),
    caloriesConsumed: 1800 + Math.floor(Math.random() * 600),
    caloriesBurned: 200 + Math.floor(Math.random() * 400),
  }
})

// ─── Medications ─────────────────────────────────────────────────────────────

export const medications: Medication[] = [
  {
    id: 'med-001', patientId: 'pat-001', name: 'Cetirizine', dosage: '10mg', frequency: 'As needed',
    timeOfDay: ['morning'], startDate: '2026-01-15', endDate: null, prescribedBy: 'Dr. James Rodriguez',
    purpose: 'Seasonal allergies relief', sideEffects: ['Drowsiness', 'Dry mouth'],
    refillDate: '2026-04-15', remaining: 45, active: true
  },
  {
    id: 'med-002', patientId: 'pat-001', name: 'Vitamin D3', dosage: '2000 IU', frequency: 'Once daily',
    timeOfDay: ['morning'], startDate: '2026-02-15', endDate: null, prescribedBy: 'Dr. James Rodriguez',
    purpose: 'Vitamin D deficiency supplement', sideEffects: [],
    refillDate: '2026-05-15', remaining: 72, active: true
  },
  {
    id: 'med-003', patientId: 'pat-001', name: 'Albuterol Inhaler', dosage: '90mcg/spray', frequency: 'As needed',
    timeOfDay: ['as-needed'], startDate: '2025-06-01', endDate: null, prescribedBy: 'Dr. Sarah Chen',
    purpose: 'Asthma rescue inhaler', sideEffects: ['Tremor', 'Rapid heartbeat'],
    refillDate: '2026-06-01', remaining: 180, active: true
  },
  {
    id: 'med-004', patientId: 'pat-001', name: 'Amoxicillin', dosage: '500mg', frequency: 'Three times daily',
    timeOfDay: ['morning', 'afternoon', 'evening'], startDate: '2026-02-01', endDate: '2026-02-11',
    prescribedBy: 'Dr. James Rodriguez', purpose: 'Bacterial infection treatment',
    sideEffects: ['Nausea', 'Diarrhea'], refillDate: '', remaining: 0, active: false
  },
  {
    id: 'med-005', patientId: 'pat-001', name: 'Melatonin', dosage: '3mg', frequency: 'Once daily',
    timeOfDay: ['night'], startDate: '2026-01-01', endDate: null, prescribedBy: 'Self',
    purpose: 'Sleep quality improvement', sideEffects: ['Morning grogginess'],
    refillDate: '2026-04-01', remaining: 30, active: true
  },
  {
    id: 'med-006', patientId: 'pat-001', name: 'Omega-3 Fish Oil', dosage: '1000mg', frequency: 'Once daily',
    timeOfDay: ['morning'], startDate: '2025-12-01', endDate: null, prescribedBy: 'Self',
    purpose: 'Heart and brain health', sideEffects: ['Fishy aftertaste'],
    refillDate: '2026-03-20', remaining: 19, active: true
  }
]

// ─── Lab Results ─────────────────────────────────────────────────────────────

export const labResults: LabResult[] = [
  {
    id: 'lab-001', patientId: 'pat-001', testName: 'Complete Blood Count (CBC)',
    date: '2026-02-15', category: 'Hematology', orderedBy: 'Dr. James Rodriguez',
    lab: 'Quest Diagnostics',
    results: [
      { parameter: 'White Blood Cells', value: '7.2', unit: 'K/uL', normalRange: '4.5-11.0', status: 'normal' },
      { parameter: 'Red Blood Cells', value: '5.1', unit: 'M/uL', normalRange: '4.5-5.5', status: 'normal' },
      { parameter: 'Hemoglobin', value: '14.8', unit: 'g/dL', normalRange: '13.5-17.5', status: 'normal' },
      { parameter: 'Hematocrit', value: '43.2', unit: '%', normalRange: '38.3-48.6', status: 'normal' },
      { parameter: 'Platelets', value: '245', unit: 'K/uL', normalRange: '150-400', status: 'normal' },
    ]
  },
  {
    id: 'lab-002', patientId: 'pat-001', testName: 'Comprehensive Metabolic Panel (CMP)',
    date: '2026-02-15', category: 'Chemistry', orderedBy: 'Dr. James Rodriguez',
    lab: 'Quest Diagnostics',
    results: [
      { parameter: 'Glucose (Fasting)', value: '92', unit: 'mg/dL', normalRange: '70-100', status: 'normal' },
      { parameter: 'BUN', value: '15', unit: 'mg/dL', normalRange: '7-20', status: 'normal' },
      { parameter: 'Creatinine', value: '1.0', unit: 'mg/dL', normalRange: '0.7-1.3', status: 'normal' },
      { parameter: 'Sodium', value: '141', unit: 'mEq/L', normalRange: '136-145', status: 'normal' },
      { parameter: 'Potassium', value: '4.2', unit: 'mEq/L', normalRange: '3.5-5.0', status: 'normal' },
      { parameter: 'Calcium', value: '9.5', unit: 'mg/dL', normalRange: '8.5-10.5', status: 'normal' },
      { parameter: 'ALT', value: '28', unit: 'U/L', normalRange: '7-56', status: 'normal' },
      { parameter: 'AST', value: '24', unit: 'U/L', normalRange: '10-40', status: 'normal' },
    ]
  },
  {
    id: 'lab-003', patientId: 'pat-001', testName: 'Lipid Panel',
    date: '2026-02-15', category: 'Chemistry', orderedBy: 'Dr. Sarah Chen',
    lab: 'LabCorp',
    results: [
      { parameter: 'Total Cholesterol', value: '198', unit: 'mg/dL', normalRange: '<200', status: 'normal' },
      { parameter: 'LDL Cholesterol', value: '118', unit: 'mg/dL', normalRange: '<100', status: 'high' },
      { parameter: 'HDL Cholesterol', value: '52', unit: 'mg/dL', normalRange: '>40', status: 'normal' },
      { parameter: 'Triglycerides', value: '140', unit: 'mg/dL', normalRange: '<150', status: 'normal' },
    ]
  },
  {
    id: 'lab-004', patientId: 'pat-001', testName: 'Thyroid Panel',
    date: '2026-01-20', category: 'Endocrine', orderedBy: 'Dr. James Rodriguez',
    lab: 'Quest Diagnostics',
    results: [
      { parameter: 'TSH', value: '2.4', unit: 'mIU/L', normalRange: '0.4-4.0', status: 'normal' },
      { parameter: 'Free T4', value: '1.2', unit: 'ng/dL', normalRange: '0.8-1.8', status: 'normal' },
      { parameter: 'Free T3', value: '3.1', unit: 'pg/mL', normalRange: '2.3-4.2', status: 'normal' },
    ]
  },
  {
    id: 'lab-005', patientId: 'pat-001', testName: 'Vitamin D Level',
    date: '2026-01-20', category: 'Chemistry', orderedBy: 'Dr. James Rodriguez',
    lab: 'LabCorp',
    results: [
      { parameter: '25-Hydroxyvitamin D', value: '22', unit: 'ng/mL', normalRange: '30-100', status: 'low' },
    ]
  },
  {
    id: 'lab-006', patientId: 'pat-001', testName: 'HbA1c',
    date: '2026-02-15', category: 'Chemistry', orderedBy: 'Dr. James Rodriguez',
    lab: 'Quest Diagnostics',
    results: [
      { parameter: 'Hemoglobin A1c', value: '5.4', unit: '%', normalRange: '<5.7', status: 'normal' },
      { parameter: 'Estimated Avg. Glucose', value: '108', unit: 'mg/dL', normalRange: '<117', status: 'normal' },
    ]
  }
]

// ─── Drug Interaction Database ───────────────────────────────────────────────

export const drugInteractions: DrugInteraction[] = [
  { drug1: 'ibuprofen', drug2: 'aspirin', severity: 'moderate', description: 'NSAIDs may reduce the antiplatelet effect of aspirin and increase GI bleeding risk.', recommendation: 'Take aspirin at least 30 minutes before ibuprofen. Consult your doctor for alternatives.' },
  { drug1: 'warfarin', drug2: 'aspirin', severity: 'severe', description: 'Greatly increased risk of major bleeding events. Both drugs affect clotting through different mechanisms.', recommendation: 'Avoid combination unless specifically directed by your cardiologist. Regular INR monitoring required.' },
  { drug1: 'lisinopril', drug2: 'potassium', severity: 'moderate', description: 'ACE inhibitors reduce potassium excretion. Adding potassium can cause dangerous hyperkalemia.', recommendation: 'Monitor potassium levels frequently. Do not take potassium supplements without doctor approval.' },
  { drug1: 'metformin', drug2: 'alcohol', severity: 'severe', description: 'Alcohol increases the risk of lactic acidosis, a rare but life-threatening complication of metformin.', recommendation: 'Limit alcohol consumption significantly. Seek immediate medical help if you experience nausea, vomiting, or rapid breathing.' },
  { drug1: 'sertraline', drug2: 'ibuprofen', severity: 'moderate', description: 'SSRIs combined with NSAIDs increase bleeding risk by 2-3x, particularly GI bleeding.', recommendation: 'Use acetaminophen instead when possible. If NSAID is needed, take the lowest dose for the shortest time.' },
  { drug1: 'simvastatin', drug2: 'amlodipine', severity: 'moderate', description: 'Amlodipine increases simvastatin blood levels, raising the risk of muscle damage (rhabdomyolysis).', recommendation: 'Do not exceed simvastatin 20mg daily when taking amlodipine. Report any unexplained muscle pain.' },
  { drug1: 'ciprofloxacin', drug2: 'antacid', severity: 'moderate', description: 'Antacids containing aluminum or magnesium reduce ciprofloxacin absorption by up to 90%.', recommendation: 'Take ciprofloxacin at least 2 hours before or 6 hours after antacids.' },
  { drug1: 'metoprolol', drug2: 'albuterol', severity: 'mild', description: 'Beta-blockers can reduce the bronchodilating effect of albuterol inhaler.', recommendation: 'Use a cardioselective beta-blocker. Monitor breathing response and report any worsening.' },
  { drug1: 'amoxicillin', drug2: 'birth control', severity: 'mild', description: 'Some evidence suggests antibiotics may reduce oral contraceptive effectiveness, though data is limited.', recommendation: 'Use backup contraception during antibiotic treatment and for 7 days after completing the course.' },
  { drug1: 'omeprazole', drug2: 'clopidogrel', severity: 'severe', description: 'Omeprazole inhibits CYP2C19, reducing clopidogrel activation by 40-50%, increasing heart attack risk.', recommendation: 'Switch to pantoprazole or famotidine. Never stop clopidogrel without cardiologist approval.' },
  { drug1: 'fluoxetine', drug2: 'tramadol', severity: 'severe', description: 'Risk of serotonin syndrome — a potentially fatal condition from excess serotonin activity.', recommendation: 'Avoid combination. Symptoms include agitation, rapid heart rate, high temperature. Seek emergency care immediately.' },
  { drug1: 'levothyroxine', drug2: 'calcium', severity: 'mild', description: 'Calcium supplements can reduce levothyroxine absorption, making thyroid medication less effective.', recommendation: 'Separate doses by at least 4 hours. Take levothyroxine on an empty stomach in the morning.' },
]

// ─── Food Database ───────────────────────────────────────────────────────────

export const foodDatabase: FoodItem[] = [
  { name: 'Grilled Chicken Breast', calories: 165, protein: 31, carbs: 0, fat: 3.6, fiber: 0, category: 'Protein' },
  { name: 'Brown Rice (1 cup)', calories: 216, protein: 5, carbs: 45, fat: 1.8, fiber: 3.5, category: 'Grains' },
  { name: 'Banana', calories: 105, protein: 1.3, carbs: 27, fat: 0.4, fiber: 3.1, category: 'Fruits' },
  { name: 'Broccoli (1 cup)', calories: 55, protein: 3.7, carbs: 11, fat: 0.6, fiber: 5.1, category: 'Vegetables' },
  { name: 'Salmon Fillet (6 oz)', calories: 350, protein: 34, carbs: 0, fat: 22, fiber: 0, category: 'Protein' },
  { name: 'Greek Yogurt (1 cup)', calories: 130, protein: 22, carbs: 8, fat: 0.7, fiber: 0, category: 'Dairy' },
  { name: 'Avocado (whole)', calories: 322, protein: 4, carbs: 17, fat: 29, fiber: 13.5, category: 'Fruits' },
  { name: 'Egg (large, scrambled)', calories: 91, protein: 6.1, carbs: 1, fat: 6.7, fiber: 0, category: 'Protein' },
  { name: 'Oatmeal (1 cup cooked)', calories: 154, protein: 5.4, carbs: 27, fat: 2.6, fiber: 4, category: 'Grains' },
  { name: 'Apple (medium)', calories: 95, protein: 0.5, carbs: 25, fat: 0.3, fiber: 4.4, category: 'Fruits' },
  { name: 'Sweet Potato (medium)', calories: 103, protein: 2.3, carbs: 24, fat: 0.1, fiber: 3.8, category: 'Vegetables' },
  { name: 'Quinoa (1 cup cooked)', calories: 222, protein: 8.1, carbs: 39, fat: 3.6, fiber: 5.2, category: 'Grains' },
  { name: 'Almonds (1 oz)', calories: 164, protein: 6, carbs: 6, fat: 14, fiber: 3.5, category: 'Nuts' },
  { name: 'Spinach Salad (2 cups)', calories: 14, protein: 1.7, carbs: 2.2, fat: 0.2, fiber: 1.3, category: 'Vegetables' },
  { name: 'Whole Wheat Toast', calories: 69, protein: 3.6, carbs: 12, fat: 1.1, fiber: 1.9, category: 'Grains' },
  { name: 'Cottage Cheese (1 cup)', calories: 206, protein: 28, carbs: 6.2, fat: 9.2, fiber: 0, category: 'Dairy' },
  { name: 'Blueberries (1 cup)', calories: 84, protein: 1.1, carbs: 21, fat: 0.5, fiber: 3.6, category: 'Fruits' },
  { name: 'Turkey Breast (4 oz)', calories: 120, protein: 26, carbs: 0, fat: 1, fiber: 0, category: 'Protein' },
  { name: 'Lentils (1 cup cooked)', calories: 230, protein: 18, carbs: 40, fat: 0.8, fiber: 15.6, category: 'Legumes' },
  { name: 'Peanut Butter (2 tbsp)', calories: 188, protein: 8, carbs: 6, fat: 16, fiber: 2.6, category: 'Nuts' },
  { name: 'Orange (medium)', calories: 62, protein: 1.2, carbs: 15, fat: 0.2, fiber: 3.1, category: 'Fruits' },
  { name: 'White Rice (1 cup)', calories: 206, protein: 4.3, carbs: 45, fat: 0.4, fiber: 0.6, category: 'Grains' },
  { name: 'Steak (6 oz)', calories: 414, protein: 42, carbs: 0, fat: 26, fiber: 0, category: 'Protein' },
  { name: 'Milk (1 cup, 2%)', calories: 122, protein: 8.1, carbs: 12, fat: 4.8, fiber: 0, category: 'Dairy' },
]

// ─── Health Risk Questions ───────────────────────────────────────────────────

export interface RiskQuestion {
  id: string
  question: string
  category: string
  options: { label: string; score: number }[]
}

export const riskQuestions: RiskQuestion[] = [
  { id: 'rq-01', question: 'How often do you exercise per week?', category: 'Fitness',
    options: [
      { label: 'Never', score: 0 }, { label: '1-2 times', score: 1 },
      { label: '3-4 times', score: 2 }, { label: '5+ times', score: 3 }
    ]
  },
  { id: 'rq-02', question: 'How many servings of fruits and vegetables do you eat daily?', category: 'Nutrition',
    options: [
      { label: '0-1 servings', score: 0 }, { label: '2-3 servings', score: 1 },
      { label: '4-5 servings', score: 2 }, { label: '6+ servings', score: 3 }
    ]
  },
  { id: 'rq-03', question: 'How many hours of sleep do you get per night?', category: 'Sleep',
    options: [
      { label: 'Less than 5', score: 0 }, { label: '5-6 hours', score: 1 },
      { label: '7-8 hours', score: 3 }, { label: '9+ hours', score: 2 }
    ]
  },
  { id: 'rq-04', question: 'How would you rate your stress levels?', category: 'Mental Health',
    options: [
      { label: 'Very high', score: 0 }, { label: 'High', score: 1 },
      { label: 'Moderate', score: 2 }, { label: 'Low', score: 3 }
    ]
  },
  { id: 'rq-05', question: 'Do you smoke or use tobacco products?', category: 'Habits',
    options: [
      { label: 'Yes, daily', score: 0 }, { label: 'Occasionally', score: 1 },
      { label: 'Former smoker', score: 2 }, { label: 'Never', score: 3 }
    ]
  },
  { id: 'rq-06', question: 'How much water do you drink daily?', category: 'Hydration',
    options: [
      { label: 'Less than 2 cups', score: 0 }, { label: '3-5 cups', score: 1 },
      { label: '6-8 cups', score: 2 }, { label: '8+ cups', score: 3 }
    ]
  },
  { id: 'rq-07', question: 'How often do you see a doctor for preventive checkups?', category: 'Prevention',
    options: [
      { label: 'Never / only when sick', score: 0 }, { label: 'Every few years', score: 1 },
      { label: 'Annually', score: 2 }, { label: 'Twice a year or more', score: 3 }
    ]
  },
  { id: 'rq-08', question: 'Do you have a family history of heart disease, diabetes, or cancer?', category: 'Genetics',
    options: [
      { label: 'Multiple conditions', score: 0 }, { label: 'One condition', score: 1 },
      { label: 'Unsure', score: 2 }, { label: 'No known family history', score: 3 }
    ]
  },
  { id: 'rq-09', question: 'How much alcohol do you consume per week?', category: 'Habits',
    options: [
      { label: '14+ drinks', score: 0 }, { label: '7-13 drinks', score: 1 },
      { label: '1-6 drinks', score: 2 }, { label: 'None', score: 3 }
    ]
  },
  { id: 'rq-10', question: 'How often do you feel socially connected and supported?', category: 'Social Health',
    options: [
      { label: 'Rarely', score: 0 }, { label: 'Sometimes', score: 1 },
      { label: 'Often', score: 2 }, { label: 'Always', score: 3 }
    ]
  }
]
