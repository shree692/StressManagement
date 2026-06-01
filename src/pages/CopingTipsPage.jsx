export default function CopingTipsPage() {
  const tips = [
    {
      id: 1,
      title: 'Practice Deep Breathing',
      icon: 'fa-wind',
      description: 'Deep breathing activates your parasympathetic nervous system, promoting relaxation.',
      techniques: [
        'Box Breathing: Inhale for 4 counts, hold for 4, exhale for 4, hold for 4',
        '4-7-8 Breathing: Inhale for 4, hold for 7, exhale for 8',
        '5-5-5 Breathing: Breathe in, hold, and out for 5 counts each'
      ]
    },
    {
      id: 2,
      title: 'Mindfulness & Meditation',
      icon: 'fa-person-praying',
      description: 'Meditation reduces stress hormones and improves emotional regulation.',
      techniques: [
        'Guided Meditation: Use apps like Calm or Headspace for 10-20 minutes daily',
        'Body Scan: Progressively relax each body part from toes to head',
        'Mindful Walking: Pay full attention to the sensation of walking'
      ]
    },
    {
      id: 3,
      title: 'Physical Exercise',
      icon: 'fa-dumbbell',
      description: 'Exercise releases endorphins, the body\'s natural stress-relieving chemicals.',
      techniques: [
        'Aerobic Exercise: 30 minutes of jogging, cycling, or swimming',
        'Yoga: Combines physical movement with breathing and meditation',
        'Stretching: Simple stretches can release muscle tension'
      ]
    },
    {
      id: 4,
      title: 'Journal Your Thoughts',
      icon: 'fa-pen-fancy',
      description: 'Writing helps process emotions and gain clarity on what\'s troubling you.',
      techniques: [
        'Free Writing: Write continuously without judgment for 10-15 minutes',
        'Gratitude Journal: List 3-5 things you\'re grateful for daily',
        'Worry Time: Set aside 15 minutes to worry, then move on'
      ]
    },
    {
      id: 5,
      title: 'Social Connection',
      icon: 'fa-people-group',
      description: 'Strong social bonds reduce stress and improve overall well-being.',
      techniques: [
        'Talk to a Friend: Share your feelings with someone you trust',
        'Join a Support Group: Connect with others facing similar challenges',
        'Family Time: Spend quality time with loved ones'
      ]
    },
    {
      id: 6,
      title: 'Time Management',
      icon: 'fa-hourglass-end',
      description: 'Organizing your time reduces overwhelm and increases productivity.',
      techniques: [
        'Prioritization: Identify the most important tasks first',
        'Time Blocking: Schedule specific time for different activities',
        'The Pomodoro Technique: Work for 25 minutes, then take a 5-minute break'
      ]
    },
    {
      id: 7,
      title: 'Sleep Hygiene',
      icon: 'fa-bed',
      description: 'Quality sleep is essential for stress recovery and mental health.',
      techniques: [
        'Consistent Schedule: Go to bed and wake at the same time daily',
        'Sleep Environment: Keep your bedroom cool, dark, and quiet',
        'Digital Detox: Avoid screens 1 hour before bedtime'
      ]
    },
    {
      id: 8,
      title: 'Relaxation Techniques',
      icon: 'fa-spa',
      description: 'Progressive muscle relaxation helps release physical tension.',
      techniques: [
        'Progressive Muscle Relaxation: Tense and release muscle groups sequentially',
        'Warm Bath: Soak in warm water with essential oils',
        'Aromatherapy: Use calming scents like lavender or chamomile'
      ]
    }
  ]

  return (
    <>
      <div style={{ paddingTop: '120px', paddingBottom: '80px' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: '64px' }}>
            <span className="section-eyebrow">Stress Management</span>
            <h1 style={{ marginBottom: '16px' }}>Evidence-Based Coping Tips</h1>
            <p style={{ fontSize: '17px' }}>
              Discover practical techniques and strategies to manage stress effectively and improve your mental well-being.
            </p>
          </div>

          <div style={{ display: 'grid', gap: '32px' }}>
            {tips.map((tip) => (
              <div 
                key={tip.id}
                style={{
                  background: 'var(--surface)',
                  padding: '40px',
                  borderRadius: 'var(--radius)',
                  border: '2px solid var(--border)',
                  transition: 'var(--transition)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '24px', marginBottom: '24px' }}>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    background: 'linear-gradient(135deg, var(--accent), var(--accent-dark))',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '28px',
                    flexShrink: 0
                  }}>
                    <i className={`fa-solid ${tip.icon}`}></i>
                  </div>
                  <div>
                    <h2 style={{ marginBottom: '8px' }}>{tip.title}</h2>
                    <p style={{ fontSize: '16px' }}>{tip.description}</p>
                  </div>
                </div>

                <div style={{ marginTop: '24px' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '12px', color: 'var(--accent)' }}>
                    How to Practice:
                  </h3>
                  <ul style={{ paddingLeft: '20px' }}>
                    {tip.techniques.map((technique, idx) => (
                      <li key={idx} style={{ 
                        marginBottom: '8px',
                        lineHeight: '1.6',
                        color: 'var(--text-muted)'
                      }}>
                        {technique}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Tips */}
          <div style={{
            marginTop: '80px',
            background: 'linear-gradient(135deg, var(--accent), var(--accent-dark))',
            color: 'white',
            padding: '60px',
            borderRadius: 'var(--radius)',
            textAlign: 'center'
          }}>
            <h2 style={{ marginBottom: '24px', color: 'white' }}>Quick Daily Tips</h2>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '24px',
              marginTop: '32px'
            }}>
              <div>
                <i className="fa-solid fa-sun" style={{ fontSize: '32px', marginBottom: '12px', display: 'block' }}></i>
                <p><strong>Morning:</strong> Start with 5 minutes of mindfulness or stretching</p>
              </div>
              <div>
                <i className="fa-solid fa-water" style={{ fontSize: '32px', marginBottom: '12px', display: 'block' }}></i>
                <p><strong>Hydration:</strong> Drink water regularly throughout the day</p>
              </div>
              <div>
                <i className="fa-solid fa-laugh" style={{ fontSize: '32px', marginBottom: '12px', display: 'block' }}></i>
                <p><strong>Laughter:</strong> Watch something funny or spend time with loved ones</p>
              </div>
              <div>
                <i className="fa-solid fa-moon" style={{ fontSize: '32px', marginBottom: '12px', display: 'block' }}></i>
                <p><strong>Evening:</strong> Wind down with relaxing activities before bed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
