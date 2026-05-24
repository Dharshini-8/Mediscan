import Link from 'next/link'

const stats = [
  { number: '50,000+', label: 'Patients Served', icon: '👥' },
  { number: '2,000+', label: 'Certified Doctors', icon: '👨‍⚕️' },
  { number: '98.5%', label: 'Satisfaction Rate', icon: '⭐' },
  { number: '24/7', label: 'AI Assistance', icon: '🤖' },
  { number: '20+', label: 'Health Tools', icon: '🧰' },
  { number: '100%', label: 'Data Encrypted', icon: '🔒' },
]

const StatsSection = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-primary-600 via-primary-700 to-purple-700 text-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_left,_rgba(255,255,255,0.1)_0%,_transparent_50%)]" />
        <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute -top-20 -left-20 w-60 h-60 bg-white/5 rounded-full blur-3xl" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4">Trusted by Thousands</h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Committed to making quality healthcare accessible, affordable, and equitable for everyone.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="text-center bg-white/10 backdrop-blur-sm rounded-2xl px-4 py-6 hover:bg-white/15 transition-colors">
              <div className="text-3xl mb-2">{stat.icon}</div>
              <p className="text-3xl md:text-4xl font-extrabold mb-1">{stat.number}</p>
              <p className="text-white/70 text-sm">{stat.label}</p>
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
    role: 'Patient · New York',
    content: 'mediScan helped me understand my symptoms and connected me with an amazing specialist. The AI assistant is incredibly helpful for quick health questions at any hour.',
    rating: 5,
    avatar: '👩‍💼',
  },
  {
    name: 'Dr. Ahmed Hassan',
    role: 'Cardiologist · Chicago',
    content: 'As a healthcare provider, I appreciate how mediScan bridges the gap between patients and doctors. The platform makes telemedicine seamless and truly efficient.',
    rating: 5,
    avatar: '👨‍⚕️',
  },
  {
    name: 'James O\'Brien',
    role: 'Patient · San Francisco',
    content: 'The mental wellness tools and health tracking dashboard have genuinely improved my daily life. I feel more in control of my health than ever before.',
    rating: 5,
    avatar: '👨‍💻',
  },
  {
    name: 'Priya Sharma',
    role: 'Patient · London',
    content: 'The medication tracker and calorie counter work beautifully together. I love how everything is in one app. The drug interaction checker gave me peace of mind!',
    rating: 5,
    avatar: '👩‍🔬',
  },
]

const Testimonials = () => {
  return (
    <section className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary-50 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-20 right-10 w-64 h-64 bg-purple-50 rounded-full blur-3xl opacity-50" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-yellow-50 text-yellow-700 text-sm font-medium px-4 py-1.5 rounded-full mb-4">
            ⭐ Testimonials
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4">
            What People Are Saying
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Real stories from patients and doctors who trust mediScan for their healthcare needs.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((item, index) => (
            <div key={index} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col">
              <div className="flex mb-3">
                {Array.from({ length: item.rating }).map((_, i) => (
                  <span key={i} className="text-yellow-400 text-lg">★</span>
                ))}
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed text-sm flex-1">&ldquo;{item.content}&rdquo;</p>
              <div className="flex items-center border-t border-gray-100 pt-4">
                <div className="w-11 h-11 bg-gradient-to-br from-primary-100 to-purple-100 rounded-full flex items-center justify-center mr-3 text-lg">
                  {item.avatar}
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-sm">{item.name}</p>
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
  const principles = [
    {
      icon: '🛡️',
      title: 'Patient Privacy First',
      description: 'Your health data is encrypted, never sold, and only accessible to you and your chosen healthcare providers.',
      color: 'border-blue-200 bg-blue-50/50',
    },
    {
      icon: '⚖️',
      title: 'Equal Access for All',
      description: 'Quality healthcare should be accessible regardless of income, location, or background. We offer sliding-scale pricing.',
      color: 'border-green-200 bg-green-50/50',
    },
    {
      icon: '🤝',
      title: 'Doctor-Patient Trust',
      description: 'We facilitate genuine connections between patients and providers, respecting the sacred bond of the doctor-patient relationship.',
      color: 'border-purple-200 bg-purple-50/50',
    },
    {
      icon: '🧬',
      title: 'Evidence-Based Care',
      description: 'All AI recommendations are grounded in peer-reviewed medical research. We never make unverified health claims.',
      color: 'border-cyan-200 bg-cyan-50/50',
    },
    {
      icon: '💚',
      title: 'Mental Health Matters',
      description: 'We destigmatize mental health by treating it with the same importance as physical health. Seeking help is always encouraged.',
      color: 'border-pink-200 bg-pink-50/50',
    },
    {
      icon: '🌍',
      title: 'Community Wellness',
      description: 'We invest in health education, preventive care awareness, and community outreach programs for public health.',
      color: 'border-orange-200 bg-orange-50/50',
    },
  ]

  return (
    <section className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-green-50 text-green-700 text-sm font-medium px-4 py-1.5 rounded-full mb-4">
            🤝 Our Values
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4">
            Built on Ethical Principles
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Healthcare is a fundamental human right. Our platform is built on principles of compassion, integrity, and respect.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {principles.map((item, index) => (
            <div key={index} className={`p-6 rounded-2xl border ${item.color} hover:shadow-md transition-all duration-300`}>
              <div className="text-3xl mb-4">{item.icon}</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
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
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-purple-50 text-purple-700 text-sm font-medium px-4 py-1.5 rounded-full mb-4">
            🧰 All Tools
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4">
            Explore Health Modules
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Everything you need for comprehensive healthcare management, all in one place.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {modules.map((mod, i) => (
            <Link key={i} href={mod.href} className="group block">
              <div className="bg-white border border-gray-200 rounded-2xl p-5 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-primary-200">
                <div className={`w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-br ${mod.color} flex items-center justify-center text-xl shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                  {mod.icon}
                </div>
                <h3 className="font-semibold text-gray-900 text-xs lg:text-sm leading-tight">{mod.title}</h3>
                <p className="text-gray-400 text-[10px] lg:text-xs mt-1 hidden sm:block">{mod.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

/* How It Works Section */
const HowItWorks = () => {
  const steps = [
    {
      step: '01',
      title: 'Create Your Account',
      desc: 'Sign up in seconds. Your health profile is securely stored and encrypted.',
      icon: '👤',
      color: 'from-blue-500 to-primary-600',
    },
    {
      step: '02',
      title: 'Describe Your Concerns',
      desc: 'Use our AI symptom checker or browse 20+ health tools tailored to your needs.',
      icon: '🔍',
      color: 'from-primary-500 to-purple-600',
    },
    {
      step: '03',
      title: 'Get AI-Powered Insights',
      desc: 'Receive instant analysis, risk assessments, and personalized health recommendations.',
      icon: '🤖',
      color: 'from-purple-500 to-pink-600',
    },
    {
      step: '04',
      title: 'Connect with Doctors',
      desc: 'Book consultations with certified specialists via video, chat, or in-person visits.',
      icon: '👨‍⚕️',
      color: 'from-pink-500 to-rose-600',
    },
  ]

  return (
    <section className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-gray-100 to-transparent hidden lg:block" style={{ transform: 'translateY(-50px)' }} />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-blue-50 text-blue-700 text-sm font-medium px-4 py-1.5 rounded-full mb-4">
            How It Works
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4">
            Your Health Journey,
            <span className="block text-gradient">Simplified</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Get started in four simple steps and take control of your health today.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((item, i) => (
            <div key={i} className="relative text-center group">
              <div className={`w-20 h-20 mx-auto mb-5 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-3xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                {item.icon}
              </div>
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-gray-900 text-white rounded-full flex items-center justify-center text-xs font-bold shadow-md hidden md:flex">
                {item.step}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed max-w-xs mx-auto">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* CTA Banner */
const CTABanner = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-primary-600 via-primary-700 to-purple-800 text-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
        <h2 className="text-3xl md:text-5xl font-extrabold mb-5">
          Ready to Transform Your Healthcare?
        </h2>
        <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
          Join 50,000+ users who trust mediScan for personalized healthcare management.
          Start your journey today — it&apos;s free.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/signup"
            className="bg-white text-primary-700 px-8 py-4 rounded-xl text-lg font-bold hover:bg-gray-100 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-0.5">
            Get Started Free
          </Link>
          <Link href="/about"
            className="border-2 border-white/30 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-white/10 transition-all">
            Learn More
          </Link>
        </div>
        <div className="mt-8 flex items-center justify-center gap-8 text-sm text-white/60">
          <span>✓ No credit card</span>
          <span>✓ Free AI tools</span>
          <span>✓ Cancel anytime</span>
        </div>
      </div>
    </section>
  )
}

export { StatsSection, Testimonials, EthicsSection, QuickAccessModules, HowItWorks, CTABanner }
