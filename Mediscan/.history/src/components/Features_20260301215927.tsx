import Link from 'next/link'

const Features = () => {
  const features = [
    {
      icon: '🔬',
      title: 'Smart Symptom Analysis',
      description: 'AI-powered symptom checker that analyzes your health concerns and provides intelligent recommendations based on medical data.',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50',
      link: '/health-scan',
    },
    {
      icon: '📹',
      title: 'Telemedicine Consultations',
      description: 'High-quality video consultations with certified doctors. Get professional medical advice from the comfort of your home.',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-50',
      link: '/doctors',
    },
    {
      icon: '📊',
      title: 'Health Dashboard',
      description: 'Comprehensive health monitoring with personalized insights, vital sign tracking, and progress visualization over time.',
      color: 'from-purple-500 to-violet-500',
      bgColor: 'bg-purple-50',
      link: '/dashboard',
    },
    {
      icon: '💊',
      title: 'Medication Management',
      description: 'Track medications with smart reminders, check drug interactions, and never miss a dose with our medication tracker.',
      color: 'from-emerald-500 to-teal-500',
      bgColor: 'bg-emerald-50',
      link: '/medication-tracker',
    },
    {
      icon: '🍽️',
      title: 'Nutrition & Calorie Tracking',
      description: 'Search foods, log meals, and monitor your macros and calorie intake with our comprehensive nutrition database.',
      color: 'from-orange-500 to-amber-500',
      bgColor: 'bg-orange-50',
      link: '/calorie-counter',
    },
    {
      icon: '🤖',
      title: '24/7 AI Health Assistant',
      description: 'Round-the-clock healthcare support with our intelligent AI chatbot for health queries, guidance, and emergency information.',
      color: 'from-pink-500 to-rose-500',
      bgColor: 'bg-pink-50',
      link: '/health-scan',
    },
  ]

  return (
    <section className="py-20 lg:py-28 bg-gray-50 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <div className="absolute top-0 right-0 w-72 h-72 bg-primary-100 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-purple-100 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-primary-50 text-primary-600 text-sm font-medium px-4 py-1.5 rounded-full mb-4">
            Why Choose mediScan
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-5">
            Everything You Need for
            <span className="block text-gradient">Complete Healthcare</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Cutting-edge AI technology combined with professional medical expertise
            to provide you with comprehensive healthcare management.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <Link key={index} href={feature.link} className="group">
              <div className="bg-white p-7 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 h-full">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-2xl mb-5 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  {feature.description}
                </p>
                <div className="mt-4 flex items-center text-primary-600 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn more
                  <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features