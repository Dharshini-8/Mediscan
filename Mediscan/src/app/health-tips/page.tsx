'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const HealthTipsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = ['all', 'nutrition', 'fitness', 'mental-health', 'prevention', 'lifestyle']

  const articles = [
    {
      id: 1,
      title: '10 Foods That Boost Your Immune System Naturally',
      category: 'nutrition',
      readTime: '5 min read',
      date: 'Mar 10, 2024',
      excerpt: 'Discover the superfoods that can strengthen your body\'s natural defenses. From citrus fruits to garlic, learn how to eat your way to better immunity.',
      content: [
        'Citrus fruits (oranges, lemons, grapefruits) — rich in Vitamin C',
        'Red bell peppers — contain twice the Vitamin C of citrus',
        'Broccoli — packed with vitamins A, C, and E',
        'Garlic — contains immune-boosting allicin',
        'Ginger — reduces inflammation and sore throat',
        'Spinach — rich in Vitamin C and antioxidants',
        'Yogurt — probiotics support gut health',
        'Almonds — Vitamin E for immune function',
        'Turmeric — powerful anti-inflammatory',
        'Green tea — rich in antioxidants and L-theanine',
      ],
      tags: ['immunity', 'superfoods', 'vitamins']
    },
    {
      id: 2,
      title: 'The Science of Sleep: Why 7-9 Hours Matters',
      category: 'lifestyle',
      readTime: '7 min read',
      date: 'Mar 8, 2024',
      excerpt: 'Sleep is not a luxury — it\'s a biological necessity. Learn why adequate sleep is crucial for memory, immunity, heart health, and emotional well-being.',
      content: [
        'Sleep strengthens memory consolidation and learning',
        'Growth hormones are primarily released during deep sleep',
        'Chronic sleep deprivation increases risk of heart disease by 48%',
        'Sleep helps regulate appetite hormones (leptin and ghrelin)',
        'Your immune system produces infection-fighting substances during sleep',
        'Lack of sleep impairs judgment similar to alcohol intoxication',
        'Aim for 7-9 hours for adults, 8-10 for teenagers',
      ],
      tags: ['sleep', 'wellness', 'brain-health']
    },
    {
      id: 3,
      title: '5-Minute Mindfulness Exercises for Busy People',
      category: 'mental-health',
      readTime: '4 min read',
      date: 'Mar 5, 2024',
      excerpt: 'You don\'t need an hour of meditation to feel the benefits. These quick mindfulness techniques can be done anywhere, anytime to reduce stress and anxiety.',
      content: [
        'Box Breathing: Inhale 4 sec → Hold 4 sec → Exhale 4 sec → Hold 4 sec',
        'Body Scan: Close eyes and slowly focus attention from toes to head',
        '5-4-3-2-1 Grounding: Name 5 things you see, 4 touch, 3 hear, 2 smell, 1 taste',
        'Gratitude Pause: Name 3 things you\'re grateful for right now',
        'Mindful Walking: Focus on each step, the ground beneath your feet',
        'Progressive Muscle Relaxation: Tense and release each muscle group',
      ],
      tags: ['mindfulness', 'stress', 'meditation']
    },
    {
      id: 4,
      title: 'Heart Health: Prevention Tips Everyone Should Know',
      category: 'prevention',
      readTime: '6 min read',
      date: 'Mar 3, 2024',
      excerpt: 'Cardiovascular disease is the leading cause of death globally, but up to 80% of premature cases are preventable. Here\'s what you can do today.',
      content: [
        'Exercise at least 150 minutes per week (brisk walking counts!)',
        'Eat a heart-healthy diet: fruits, vegetables, whole grains, lean proteins',
        'Maintain a healthy weight — even 5-10% loss makes a difference',
        'Keep blood pressure below 120/80 mmHg',
        'Monitor cholesterol levels annually after age 20',
        'Don\'t smoke — it\'s the single most preventable cause of heart disease',
        'Manage stress — chronic stress contributes to inflammation',
        'Limit alcohol to moderate amounts',
        'Know your family history and share it with your doctor',
      ],
      tags: ['heart', 'prevention', 'cardiovascular']
    },
    {
      id: 5,
      title: 'Beginner\'s Guide to Safe and Effective Home Workouts',
      category: 'fitness',
      readTime: '8 min read',
      date: 'Feb 28, 2024',
      excerpt: 'No gym? No problem. Build strength, flexibility, and endurance with these evidence-based exercises you can do at home with zero equipment.',
      content: [
        'Warm up for 5-10 minutes (jumping jacks, high knees, arm circles)',
        'Push-ups: Start with wall push-ups, progress to floor',
        'Squats: Stand with feet shoulder-width apart, sit back like a chair',
        'Plank: Hold for 20-60 seconds, keep body straight',
        'Lunges: Step forward, bend both knees to 90 degrees',
        'Glute bridges: Lie on back, lift hips toward ceiling',
        'Cool down with gentle stretching for 5-10 minutes',
        'Rest 1-2 days between strength training the same muscle groups',
        'Listen to your body — pain is a signal to stop, not push through',
      ],
      tags: ['exercise', 'home-workout', 'strength']
    },
    {
      id: 6,
      title: 'Understanding and Managing Anxiety: A Compassionate Guide',
      category: 'mental-health',
      readTime: '9 min read',
      date: 'Feb 25, 2024',
      excerpt: 'Anxiety affects 1 in 4 people. Understanding it is the first step to managing it. This guide provides practical, empathetic strategies grounded in psychology.',
      content: [
        'Anxiety is a natural survival mechanism — it becomes a problem when it\'s constant',
        'Physical symptoms (racing heart, sweating) are your body\'s fight-or-flight response',
        'Cognitive Behavioral Therapy (CBT) is the gold standard treatment',
        'Regular exercise reduces anxiety symptoms by up to 50%',
        'Limit caffeine — it can mimic and worsen anxiety symptoms',
        'Challenge negative thoughts: ask "What\'s the evidence for this worry?"',
        'Social connection is a powerful anxiety reducer',
        'Seeking professional help is a sign of strength, not weakness',
        'Medications can be helpful — discuss options with your doctor',
      ],
      tags: ['anxiety', 'mental-health', 'self-help']
    },
    {
      id: 7,
      title: 'Hydration 101: How Much Water Do You Really Need?',
      category: 'nutrition',
      readTime: '4 min read',
      date: 'Feb 20, 2024',
      excerpt: 'The "8 glasses a day" rule is a myth. Your actual water needs depend on many factors. Learn the science of proper hydration.',
      content: [
        'General guideline: about 3.7L for men, 2.7L for women (from all sources)',
        'About 20% of daily water intake comes from food',
        'Thirst is a reliable indicator for most healthy adults',
        'Urine color is your best hydration indicator — pale yellow is ideal',
        'Increase intake during exercise, hot weather, and illness',
        'Coffee and tea DO count toward hydration (caffeine is a mild diuretic)',
        'Fruits and vegetables with high water content: watermelon, cucumber, oranges',
        'Overhydration (hyponatremia) is real — don\'t force excessive water',
      ],
      tags: ['hydration', 'water', 'nutrition']
    },
    {
      id: 8,
      title: 'Vaccines: Separating Facts from Fiction',
      category: 'prevention',
      readTime: '7 min read',
      date: 'Feb 15, 2024',
      excerpt: 'Vaccines are one of the greatest achievements in public health. Here\'s a science-based look at how they work and why they matter.',
      content: [
        'Vaccines train your immune system to recognize and fight specific threats',
        'They have eradicated smallpox and nearly eliminated polio worldwide',
        'Herd immunity protects vulnerable people who can\'t be vaccinated',
        'Side effects (sore arm, mild fever) show your immune system is responding',
        'The CDC, WHO, and every major medical organization recommends vaccination',
        'Modern vaccines undergo rigorous testing in multiple clinical trial phases',
        'Keep your vaccination records updated — some need boosters over time',
        'Talk to your doctor about which vaccines are recommended for your age group',
      ],
      tags: ['vaccines', 'immunization', 'public-health']
    },
  ]

  const filteredArticles = selectedCategory === 'all' 
    ? articles 
    : articles.filter(a => a.category === selectedCategory)

  const categoryLabels: Record<string, string> = {
    'all': 'All Topics',
    'nutrition': '🥗 Nutrition',
    'fitness': '🏃 Fitness',
    'mental-health': '🧠 Mental Health',
    'prevention': '🛡️ Prevention',
    'lifestyle': '🌿 Lifestyle',
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Health Tips & Wellness</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Evidence-based health articles written by medical professionals to help you live a healthier, happier life.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                selectedCategory === cat
                  ? 'bg-primary-600 text-white shadow-md'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {categoryLabels[cat]}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map(article => (
            <article key={article.id} className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col">
              <div className={`h-2 ${
                article.category === 'nutrition' ? 'bg-green-500' :
                article.category === 'fitness' ? 'bg-orange-500' :
                article.category === 'mental-health' ? 'bg-purple-500' :
                article.category === 'prevention' ? 'bg-blue-500' :
                'bg-teal-500'
              }`} />
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 bg-gray-100 rounded-full text-xs font-medium text-gray-600">
                    {categoryLabels[article.category]}
                  </span>
                  <span className="text-xs text-gray-500">{article.readTime}</span>
                </div>
                <h2 className="text-lg font-bold text-gray-900 mb-2 leading-snug">{article.title}</h2>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed flex-1">{article.excerpt}</p>
                
                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Key Points:</p>
                  <ul className="space-y-1">
                    {article.content.slice(0, 3).map((point, i) => (
                      <li key={i} className="flex items-start text-xs text-gray-700">
                        <span className="text-primary-600 mr-2 mt-0.5">✓</span>
                        {point}
                      </li>
                    ))}
                    {article.content.length > 3 && (
                      <li className="text-xs text-primary-600 font-medium">
                        +{article.content.length - 3} more tips...
                      </li>
                    )}
                  </ul>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400">{article.date}</span>
                  <div className="flex gap-1">
                    {article.tags.map(tag => (
                      <span key={tag} className="text-xs text-primary-600 bg-primary-50 px-2 py-0.5 rounded-full">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default HealthTipsPage
