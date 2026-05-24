import Link from 'next/link'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2">
            <Link href="/" className="inline-block mb-4">
              <span className="text-2xl font-extrabold text-gradient">mediScan</span>
            </Link>
            <p className="text-gray-400 mb-6 max-w-sm text-sm leading-relaxed">
              AI-powered healthcare platform connecting you with certified doctors,
              smart health tools, and personalized wellness management.
            </p>
            <div className="flex gap-3">
              {[{icon: 'X', label: 'Twitter'}, {icon: 'in', label: 'LinkedIn'}, {icon: 'f', label: 'Facebook'}, {icon: 'ig', label: 'Instagram'}].map((s) => (
                <a key={s.label} href="#" aria-label={s.label} className="w-9 h-9 bg-gray-800 hover:bg-primary-600 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all text-xs font-bold">
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Platform */}
          <div>
            <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Platform</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/health-scan" className="text-gray-400 hover:text-white transition-colors">Health Scan</Link></li>
              <li><Link href="/doctors" className="text-gray-400 hover:text-white transition-colors">Find Doctors</Link></li>
              <li><Link href="/dashboard" className="text-gray-400 hover:text-white transition-colors">Dashboard</Link></li>
              <li><Link href="/appointments" className="text-gray-400 hover:text-white transition-colors">Appointments</Link></li>
              <li><Link href="/medical-records" className="text-gray-400 hover:text-white transition-colors">Medical Records</Link></li>
              <li><Link href="/lab-results" className="text-gray-400 hover:text-white transition-colors">Lab Results</Link></li>
            </ul>
          </div>

          {/* Health Tools */}
          <div>
            <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Health Tools</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/medication-tracker" className="text-gray-400 hover:text-white transition-colors">Medication Tracker</Link></li>
              <li><Link href="/calorie-counter" className="text-gray-400 hover:text-white transition-colors">Calorie Counter</Link></li>
              <li><Link href="/wellness-tracker" className="text-gray-400 hover:text-white transition-colors">Wellness Tracker</Link></li>
              <li><Link href="/health-risk" className="text-gray-400 hover:text-white transition-colors">Health Risk Quiz</Link></li>
              <li><Link href="/prescription-scanner" className="text-gray-400 hover:text-white transition-colors">Prescription Scanner</Link></li>
              <li><Link href="/bmi-calculator" className="text-gray-400 hover:text-white transition-colors">BMI Calculator</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Resources</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/health-tips" className="text-gray-400 hover:text-white transition-colors">Health Tips</Link></li>
              <li><Link href="/mental-wellness" className="text-gray-400 hover:text-white transition-colors">Mental Wellness</Link></li>
              <li><Link href="/about" className="text-gray-400 hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/emergency" className="text-gray-400 hover:text-red-400 transition-colors">Emergency SOS</Link></li>
              <li><Link href="/login" className="text-gray-400 hover:text-white transition-colors">Login</Link></li>
              <li><Link href="/signup" className="text-gray-400 hover:text-white transition-colors">Sign Up</Link></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-xs">
              &copy; 2026 mediScan. All rights reserved. Your health data is protected and secure.
            </p>
            <div className="flex flex-wrap items-center gap-5 text-xs text-gray-500">
              <span className="flex items-center gap-1">🔒 HIPAA Compliant</span>
              <span className="flex items-center gap-1">⚡ 24/7 Support</span>
              <span className="flex items-center gap-1">🏥 Licensed Providers</span>
              <span className="flex items-center gap-1">🧬 Evidence-Based</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer