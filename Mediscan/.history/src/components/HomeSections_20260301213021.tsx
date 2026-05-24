import Link from 'next/link'

const stats = [
  { number: '50,000+', label: 'Patients Served' },
  { number: '2,000+', label: 'Certified Doctors' },
  { number: '98.5%', label: 'Satisfaction Rate' },
  { number: '24/7', label: 'AI Assistance' },
]

const StatsSection = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-primary-600 to-purple-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Trusted by Thousands</h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            mediScan is committed to making quality healthcare accessible, affordable, and equitable for everyone.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <p className="text-4xl md:text-5xl font-bold mb-2">{stat.number}</p>
              <p className="text-white/80 text-sm md:text-base">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const testimonials = [
  {
    name: 'Maria Gonzalez',
    role: 'Patient',
    content: 'mediScan helped me understand my symptoms and connected me with an amazing specialist. The AI assistant is incredibly helpful for quick health questions.',
    rating: 5,
  },
  {
    name: 'Dr. Ahmed Hassan',
    role: 'Cardiologist',
    content: 'As a healthcare provider, I appreciate how mediScan bridges the gap between patients and doctors. The platform makes telemedicine seamless and efficient.',
    rating: 5,
  },
  {
    name: 'James O\'Brien',
    role: 'Patient',
    content: 'The mental wellness tools and health tracking dashboard have genuinely improved my daily life. I feel more in control of my health than ever before.',
    rating: 5,
  },
]

const Testimonials = () => {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What People Are Saying
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real stories from patients and doctors who trust mediScan for their healthcare needs.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <div key={index} className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
              <div className="flex mb-3">
                {Array.from({ length: item.rating }).map((_, i) => (
                  <span key={i} className="text-yellow-400 text-lg">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-4 leading-relaxed italic">&ldquo;{item.content}&rdquo;</p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center mr-3">
                  <span className="text-primary-600 font-bold text-sm">{item.name.charAt(0)}</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{item.name}</p>
                  <p className="text-gray-500 text-xs">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const EthicsSection = () => {
  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Ethical Commitment
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            At mediScan, we believe healthcare is a fundamental human right. Our platform is built on principles of compassion, integrity, and respect for all.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              icon: '🛡️',
              title: 'Patient Privacy First',
              description: 'Your health data is encrypted, never sold, and only accessible to you and your chosen healthcare providers. HIPAA compliant always.'
            },
            {
              icon: '⚖️',
              title: 'Equal Access for All',
              description: 'We believe quality healthcare should be accessible regardless of income, location, or background. We offer sliding-scale pricing and free basic services.'
            },
            {
              icon: '🤝',
              title: 'Doctor-Patient Trust',
              description: 'We facilitate genuine connections between patients and providers, respecting the sacred bond of the doctor-patient relationship.'
            },
            {
              icon: '🧬',
              title: 'Evidence-Based Care',
              description: 'All our AI recommendations are grounded in peer-reviewed medical research. We never make unverified health claims.'
            },
            {
              icon: '💚',
              title: 'Mental Health Matters',
              description: 'We destigmatize mental health by treating it with the same importance as physical health. Seeking help is always encouraged.'
            },
            {
              icon: '🌍',
              title: 'Community Wellness',
              description: 'We invest in health education, preventive care awareness, and community outreach programs to improve public health outcomes.'
            }
          ].map((item, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
              <div className="text-3xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const QuickAccessModules = () => {
  const modules = [
    { title: 'AI Health Scan', desc: 'Smart symptom checker', href: '/health-scan', icon: '🔬', color: 'from-blue-500 to-cyan-500' },
    { title: 'Find Doctors', desc: 'Connect with specialists', href: '/doctors', icon: '👨‍⚕️', color: 'from-green-500 to-emerald-500' },
    { title: 'Medication Tracker', desc: 'Track meds & reminders', href: '/medication-tracker', icon: '💊', color: 'from-emerald-500 to-teal-500' },
    { title: 'Calorie Counter', desc: 'Log meals & nutrition', href: '/calorie-counter', icon: '🍽️', color: 'from-orange-500 to-amber-500' },
    { title: 'Wellness Tracker', desc: 'Water, sleep & steps', href: '/wellness-tracker', icon: '📈', color: 'from-cyan-500 to-sky-500' },
    { title: 'Health Risk Quiz', desc: 'Personalized risk score', href: '/health-risk', icon: '🏥', color: 'from-violet-500 to-purple-500' },
    { title: 'Prescription Scanner', desc: 'Scan & identify meds', href: '/prescription-scanner', icon: '📷', color: 'from-teal-500 to-cyan-500' },
    { title: 'Lab Results', desc: 'View test results', href: '/lab-results', icon: '🧪', color: 'from-indigo-500 to-violet-500' },
    { title: 'BMI Calculator', desc: 'Check body mass index', href: '/bmi-calculator', icon: '⚖️', color: 'from-yellow-500 to-orange-500' },
    { title: 'Mental Wellness', desc: 'Meditation & mindfulness', href: '/mental-wellness', icon: '🧘', color: 'from-purple-500 to-pink-500' },
    { title: 'Medical Records', desc: 'Secure digital vault', href: '/medical-records', icon: '📋', color: 'from-red-500 to-rose-500' },
    { title: 'Health Tips', desc: 'Daily wellness articles', href: '/health-tips', icon: '💡', color: 'from-green-500 to-lime-500' },
    { title: 'Emergency SOS', desc: 'Quick emergency access', href: '/emergency', icon: '🚨', color: 'from-red-600 to-red-500' },
    { title: 'About Us', desc: 'Our mission & values', href: '/about', icon: '💙', color: 'from-blue-500 to-indigo-500' },
  ]

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Explore our Health Modules
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need for comprehensive healthcare management, all in one place.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
          {modules.map((mod, i) => (
            <Link key={i} href={mod.href} className="group block">
              <div className="bg-white border border-gray-200 rounded-2xl p-6 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <div className={`w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-r ${mod.color} flex items-center justify-center text-2xl shadow-md`}>
                  {mod.icon}
                </div>
                <h3 className="font-semibold text-gray-900 mb-1 text-sm lg:text-base">{mod.title}</h3>
                <p className="text-gray-500 text-xs lg:text-sm">{mod.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export { StatsSection, Testimonials, EthicsSection, QuickAccessModules }
