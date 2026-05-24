'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'

const EmergencyPage = () => {
  const emergencyNumbers = [
    { country: 'United States', number: '911', flag: '🇺🇸' },
    { country: 'United Kingdom', number: '999 / 112', flag: '🇬🇧' },
    { country: 'India', number: '112 / 108', flag: '🇮🇳' },
    { country: 'Canada', number: '911', flag: '🇨🇦' },
    { country: 'Australia', number: '000', flag: '🇦🇺' },
    { country: 'Europe (EU)', number: '112', flag: '🇪🇺' },
  ]

  const emergencySigns = [
    { condition: 'Heart Attack', signs: ['Chest pain or pressure', 'Pain spreading to arm, jaw, or back', 'Shortness of breath', 'Cold sweat, nausea'], action: 'Call emergency services immediately. Chew an aspirin if not allergic. Stay calm and seated.' },
    { condition: 'Stroke', signs: ['Sudden face drooping', 'Arm weakness on one side', 'Slurred speech', 'Sudden confusion or vision loss'], action: 'Remember F.A.S.T. (Face, Arms, Speech, Time). Call emergency services immediately. Note the time symptoms started.' },
    { condition: 'Severe Allergic Reaction', signs: ['Difficulty breathing', 'Swelling of face/throat', 'Rapid heartbeat', 'Dizziness or fainting'], action: 'Use epinephrine auto-injector if available. Call emergency services. Lay the person down with legs elevated.' },
    { condition: 'Choking', signs: ['Cannot speak or breathe', 'Clutching throat', 'Turning blue', 'Loss of consciousness'], action: 'Perform the Heimlich maneuver (abdominal thrusts). For infants, use back blows and chest thrusts. Call emergency services.' },
    { condition: 'Severe Bleeding', signs: ['Blood spurting from wound', 'Blood soaking through bandages', 'Loss of consciousness', 'Pale, cool, clammy skin'], action: 'Apply firm direct pressure with a clean cloth. Elevate the injured area above the heart. Do not remove the cloth. Call emergency services.' },
    { condition: 'Seizure', signs: ['Uncontrolled shaking', 'Loss of consciousness', 'Stiffening of body', 'Confusion after episode'], action: 'Clear the area of sharp objects. Cushion the head. Do NOT restrain or put anything in their mouth. Time the seizure. Call 911 if it lasts over 5 minutes.' },
  ]

  const firstAidTips = [
    { title: 'Burns', tip: 'Cool the burn under running cool (not cold) water for at least 10 minutes. Do not apply ice, butter, or toothpaste. Cover loosely with a clean, non-fluffy dressing.' },
    { title: 'Nosebleed', tip: 'Sit upright and lean slightly forward. Pinch the soft part of the nose for 10-15 minutes. Breathe through your mouth. Do not tilt your head back.' },
    { title: 'Sprains', tip: 'Follow R.I.C.E.: Rest, Ice (20 min on/off), Compression (elastic bandage), Elevation (above heart level). Take OTC pain relief if needed.' },
    { title: 'Fainting', tip: 'If feeling faint: sit or lie down immediately. Elevate legs. Loosen tight clothing. If someone faints, check for breathing and call for help if they don\'t recover quickly.' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-white">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Emergency Banner */}
        <div className="bg-red-600 text-white rounded-2xl p-8 mb-8 text-center">
          <div className="text-5xl mb-4">🚨</div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Emergency SOS</h1>
          <p className="text-red-100 text-lg mb-6 max-w-2xl mx-auto">
            If you or someone near you is experiencing a medical emergency, call your local emergency number immediately.
          </p>
          <a
            href="tel:911"
            className="inline-flex items-center bg-white text-red-600 px-8 py-4 rounded-xl font-bold text-xl hover:bg-red-50 transition-colors shadow-lg"
          >
            <svg className="w-7 h-7 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            Call 911
          </a>
        </div>

        {/* Emergency Numbers by Country */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Emergency Numbers by Country</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {emergencyNumbers.map((item, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-4 text-center">
                <div className="text-3xl mb-2">{item.flag}</div>
                <p className="font-semibold text-gray-900 text-sm">{item.country}</p>
                <p className="text-red-600 font-bold text-lg">{item.number}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recognizing Emergencies */}
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Recognizing Medical Emergencies</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {emergencySigns.map((item, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-red-500">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">{item.condition}</h3>
              <div className="mb-3">
                <p className="text-xs font-medium text-gray-500 uppercase mb-2">Warning Signs:</p>
                <ul className="space-y-1">
                  {item.signs.map((sign, i) => (
                    <li key={i} className="flex items-center text-sm text-gray-700">
                      <span className="w-1.5 h-1.5 bg-red-500 rounded-full mr-2 flex-shrink-0" />
                      {sign}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-red-50 rounded-lg p-3">
                <p className="text-xs font-medium text-red-800 uppercase mb-1">What to do:</p>
                <p className="text-sm text-red-700">{item.action}</p>
              </div>
            </div>
          ))}
        </div>

        {/* First Aid Basics */}
        <h2 className="text-2xl font-bold text-gray-900 mb-6">First Aid Quick Guide</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {firstAidTips.map((item, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{item.tip}</p>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 text-center">
          <p className="text-sm text-yellow-800">
            <strong>Important:</strong> This information is for educational purposes only and is not a substitute for professional medical training. 
            In any emergency, always call your local emergency number first. Consider taking a certified first aid and CPR course in your community.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default EmergencyPage
