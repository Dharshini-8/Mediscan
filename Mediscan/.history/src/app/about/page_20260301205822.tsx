import Header from '@/components/Header'
import Footer from '@/components/Footer'

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <Header />

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          About <span className="text-gradient">mediScan</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          We are on a mission to make quality healthcare accessible to everyone, everywhere. 
          mediScan combines cutting-edge AI technology with compassionate human care to transform 
          how people manage their health.
        </p>
      </section>

      {/* Mission & Vision */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl shadow-lg p-8 border-l-4 border-primary-600">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">🎯 Our Mission</h2>
            <p className="text-gray-600 leading-relaxed">
              To bridge the gap between patients and healthcare providers through innovative technology, 
              ensuring that every individual receives timely, accurate, and compassionate healthcare 
              guidance regardless of their geographic location or economic status.
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-8 border-l-4 border-purple-600">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">🌟 Our Vision</h2>
            <p className="text-gray-600 leading-relaxed">
              A world where no one suffers from preventable diseases due to lack of access to healthcare 
              information. We envision a future where AI and human expertise work together to create a 
              healthier, more informed global community.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: '💙',
                title: 'Compassion',
                desc: 'We treat every patient with empathy and kindness. Behind every data point is a human being who deserves respect, dignity, and understanding.'
              },
              {
                icon: '🔬',
                title: 'Integrity',
                desc: 'We are committed to honesty in all our medical information. We never overstate AI capabilities or make unverified health claims.'
              },
              {
                icon: '🛡️',
                title: 'Privacy & Security',
                desc: 'Your health data is sacred. We employ enterprise-grade encryption and never sell personal information to third parties.'
              },
              {
                icon: '🌍',
                title: 'Inclusivity',
                desc: 'Healthcare knows no boundaries. We design our platform to be accessible to people of all ages, abilities, languages, and backgrounds.'
              },
            ].map((value, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm text-center">
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ethical Guidelines */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">Ethical Healthcare Standards</h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          We hold ourselves to the highest ethical standards in digital healthcare.
        </p>
        <div className="space-y-6 max-w-4xl mx-auto">
          {[
            {
              title: 'AI Transparency',
              desc: 'Our AI clearly states its limitations. It is a health information tool, not a replacement for professional medical advice. Every AI response includes appropriate disclaimers.'
            },
            {
              title: 'No Discrimination',
              desc: 'Our platform and AI systems are designed to be free of bias. We actively audit our algorithms to ensure equitable health recommendations for all demographics.'
            },
            {
              title: 'Informed Consent',
              desc: 'We always explain how your data is used and seek your explicit consent. You have full control over your health data, including the right to delete it at any time.'
            },
            {
              title: 'Evidence-Based Information',
              desc: 'All health information provided through mediScan is sourced from peer-reviewed medical literature and regularly updated by our medical advisory board.'
            },
            {
              title: 'Doctor Verification',
              desc: 'Every healthcare provider on our platform undergoes rigorous credential verification. We validate medical licenses, board certifications, and professional standing.'
            },
            {
              title: 'Emergency Prioritization',
              desc: 'When our AI detects potential emergency symptoms, it immediately directs users to call emergency services rather than attempting to self-diagnose or self-treat.'
            },
          ].map((item, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm flex items-start">
              <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-4 mt-0.5">
                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Leadership Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { name: 'Dr. Amara Patel', role: 'Chief Medical Officer', bio: 'Board-certified internist with 20+ years in telemedicine and digital health innovation.' },
              { name: 'Alex Rivera', role: 'CEO & Founder', bio: 'Healthcare technology entrepreneur passionate about making healthcare accessible through AI and innovation.' },
              { name: 'Dr. Sarah Kim', role: 'Head of AI & Ethics', bio: 'PhD in Biomedical AI with a focus on ethical AI systems in healthcare delivery.' },
            ].map((member, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm text-center">
                <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary-600 font-bold text-2xl">{member.name.charAt(0)}</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-primary-600 text-sm font-medium mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default AboutPage
