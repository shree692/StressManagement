export default function HomePage({ onNavigate }) {
  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-bg">
          <div className="blob blob-1"></div>
          <div className="blob blob-2"></div>
          <div className="blob blob-3"></div>
        </div>
        <div className="hero-content">
          <div className="hero-badge">
            <i className="fa-solid fa-sparkles"></i> Community Mental Health Project
          </div>
          <h1 className="hero-title">
            <span>Understanding</span>
            <em>Stress</em>
            <span>& Finding Peace</span>
          </h1>
          <p className="hero-desc">
            A comprehensive guide to recognising stress in your life, understanding its effects, and discovering science-backed coping strategies for a healthier, calmer you.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary" onClick={() => onNavigate('test')}>
              <i className="fa-solid fa-clipboard-question"></i> Take the Stress Test
            </button>
            <button className="btn-ghost" onClick={() => onNavigate('about')}>
              Learn More <i className="fa-solid fa-arrow-right"></i>
            </button>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-num">77%</span>
              <span className="stat-label">of people experience physical symptoms of stress</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <span className="stat-num">33%</span>
              <span className="stat-label">feel extreme stress regularly</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <span className="stat-num">48%</span>
              <span className="stat-label">report stress has increased in recent years</span>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-card floating">
            <img 
              src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&q=80" 
              alt="Peaceful meditation" 
            />
            <div className="hero-card-tag">
              <i className="fa-solid fa-heart-pulse"></i> You are not alone
            </div>
          </div>
        </div>
      </section>

      {/* OVERVIEW SECTION */}
      <section className="section overview-section bg-soft">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">The Basics</span>
            <h2>What Is Stress?</h2>
            <p>Stress is the body's natural response to demands, changes, or threats — but when it becomes chronic, it can harm your health and wellbeing.</p>
          </div>
          <div className="cards-grid">
            <div className="card card-accent-green">
              <div className="card-icon"><i className="fa-solid fa-bolt"></i></div>
              <h3>Acute Stress</h3>
              <p>Short-term, immediate reaction to a challenge. Your heart races, muscles tighten. This type is common and usually harmless — even helpful in small doses.</p>
            </div>
            <div className="card card-accent-yellow">
              <div className="card-icon"><i className="fa-solid fa-rotate"></i></div>
              <h3>Episodic Stress</h3>
              <p>Frequent acute stress. People who are always in a rush, take on too many responsibilities, or are "Type A" often suffer episodic stress with persistent anxiety.</p>
            </div>
            <div className="card card-accent-red">
              <div className="card-icon"><i className="fa-solid fa-triangle-exclamation"></i></div>
              <h3>Chronic Stress</h3>
              <p>Long-term stress from unrelenting demands — like poverty, a difficult family, or a traumatic job. The most damaging kind, it wears the body down over years.</p>
            </div>
            <div className="card card-accent-blue">
              <div className="card-icon"><i className="fa-solid fa-face-smile"></i></div>
              <h3>Eustress</h3>
              <p>"Good" stress — excitement about a new opportunity, challenge, or event. It motivates and energizes you. Too much stress of any kind is harmful, but Eustress is beneficial in moderation.</p>
            </div>
            <div className="card card-accent-purple">
              <div className="card-icon"><i className="fa-solid fa-dna"></i></div>
              <h3>Biological Stress</h3>
              <p>Physical demands on the body — illness, injury, sleep deprivation, or extreme temperatures. These activate the same fight-or-flight response as psychological stressors.</p>
            </div>
            <div className="card card-accent-yellow">
              <div className="card-icon"><i className="fa-solid fa-people-group"></i></div>
              <h3>Social Stress</h3>
              <p>Stems from relationships and social interactions. Conflicts, social anxiety, or loneliness can trigger lasting stress responses that affect both mind and body.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SYMPTOMS SECTION */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Recognition</span>
            <h2>Signs & Symptoms of Stress</h2>
            <p>Stress manifests differently in everyone, but common signs include both physical and emotional responses.</p>
          </div>
          <div className="cards-grid">
            <div className="card">
              <div className="card-icon" style={{background: 'var(--red-light)', color: 'var(--red)'}}>
                <i className="fa-solid fa-heart"></i>
              </div>
              <h3>Physical Symptoms</h3>
              <p>Headaches, muscle tension, elevated heart rate, fatigue, sleep disturbances, and digestive issues are common physical manifestations of stress.</p>
            </div>
            <div className="card">
              <div className="card-icon" style={{background: 'var(--blue-light)', color: 'var(--blue)'}}>
                <i className="fa-solid fa-brain"></i>
              </div>
              <h3>Emotional Impact</h3>
              <p>Anxiety, irritability, mood swings, difficulty concentrating, and feeling overwhelmed are emotional signs that stress is affecting you.</p>
            </div>
            <div className="card">
              <div className="card-icon" style={{background: 'var(--purple-light)', color: 'var(--purple)'}}>
                <i className="fa-solid fa-person-running"></i>
              </div>
              <h3>Behavioral Changes</h3>
              <p>Changes in eating/sleeping habits, withdrawal from social activities, increased substance use, or procrastination can indicate elevated stress levels.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="section bg-soft">
        <div className="container center">
          <h2>Ready to Take Control?</h2>
          <p style={{maxWidth: '600px', margin: '16px auto 32px'}}>Take our comprehensive stress test to understand your current stress levels and get personalized coping strategies.</p>
          <button className="btn-primary" onClick={() => onNavigate('test')}>
            <i className="fa-solid fa-clipboard-question"></i> Start the Stress Test
          </button>
        </div>
      </section>
    </>
  )
}
