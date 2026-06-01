export default function AboutPage() {
  return (
    <>
      <div style={{ paddingTop: '120px', paddingBottom: '80px' }}>
        <div className="container">
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h1 style={{ marginBottom: '32px' }}>About MindEase</h1>
            
            <section style={{ marginBottom: '48px' }}>
              <h2 style={{ marginBottom: '16px' }}>Our Mission</h2>
              <p style={{ fontSize: '17px', lineHeight: '1.8', marginBottom: '16px' }}>
                MindEase is dedicated to promoting mental health awareness and providing accessible resources for understanding and managing stress. We believe that everyone deserves support in navigating the challenges of modern life.
              </p>
              <p style={{ fontSize: '17px', lineHeight: '1.8' }}>
                Our comprehensive platform combines evidence-based research with practical tools to help individuals recognize stress, understand its effects, and develop healthy coping mechanisms.
              </p>
            </section>

            <section style={{ marginBottom: '48px' }}>
              <h2 style={{ marginBottom: '16px' }}>What We Offer</h2>
              <div className="cards-grid" style={{ marginTop: '24px' }}>
                <div className="card">
                  <div className="card-icon" style={{ background: 'var(--green-light)', color: 'var(--green)' }}>
                    <i className="fa-solid fa-clipboard-check"></i>
                  </div>
                  <h3>Stress Assessment</h3>
                  <p>Take our scientifically-designed quiz to understand your current stress levels and receive personalized insights.</p>
                </div>
                <div className="card">
                  <div className="card-icon" style={{ background: 'var(--blue-light)', color: 'var(--blue)' }}>
                    <i className="fa-solid fa-lightbulb"></i>
                  </div>
                  <h3>Coping Strategies</h3>
                  <p>Learn proven techniques and strategies from mental health professionals to manage stress effectively.</p>
                </div>
                <div className="card">
                  <div className="card-icon" style={{ background: 'var(--purple-light)', color: 'var(--purple)' }}>
                    <i className="fa-solid fa-book"></i>
                  </div>
                  <h3>Educational Resources</h3>
                  <p>Access articles, videos, and guides created by experts in psychology and wellness.</p>
                </div>
              </div>
            </section>

            <section style={{ marginBottom: '48px' }}>
              <h2 style={{ marginBottom: '16px' }}>Our Team</h2>
              <p style={{ fontSize: '17px', lineHeight: '1.8', marginBottom: '24px' }}>
                MindEase is developed by a team of mental health professionals, psychologists, and wellness experts committed to making mental health support accessible to everyone.
              </p>
              <div className="cards-grid">
                <div className="card">
                  <h3>Dr. Sarah Mitchell</h3>
                  <p style={{ fontSize: '14px', color: 'var(--accent)', fontWeight: '600', marginBottom: '8px' }}>Clinical Psychologist</p>
                  <p>Specialized in stress management and cognitive-behavioral therapy with 15+ years of experience.</p>
                </div>
                <div className="card">
                  <h3>James Chen</h3>
                  <p style={{ fontSize: '14px', color: 'var(--accent)', fontWeight: '600', marginBottom: '8px' }}>Wellness Counselor</p>
                  <p>Expert in holistic health approaches and mindfulness-based stress reduction techniques.</p>
                </div>
                <div className="card">
                  <h3>Emma Rodriguez</h3>
                  <p style={{ fontSize: '14px', color: 'var(--accent)', fontWeight: '600', marginBottom: '8px' }}>Health Educator</p>
                  <p>Passionate about making mental health information accessible and engaging for all audiences.</p>
                </div>
              </div>
            </section>

            <section style={{ 
              background: 'var(--bg-soft)',
              padding: '40px',
              borderRadius: 'var(--radius)',
              marginTop: '48px'
            }}>
              <h2 style={{ marginBottom: '16px' }}>Why Choose MindEase?</h2>
              <ul style={{ fontSize: '16px', lineHeight: '1.8' }}>
                <li style={{ marginBottom: '12px' }}><strong>Evidence-Based:</strong> All content is backed by scientific research and expert knowledge.</li>
                <li style={{ marginBottom: '12px' }}><strong>Accessible:</strong> Free resources available to everyone, anytime, anywhere.</li>
                <li style={{ marginBottom: '12px' }}><strong>Confidential:</strong> Your privacy is our priority. We never share personal data.</li>
                <li style={{ marginBottom: '12px' }}><strong>Non-Judgmental:</strong> We create a safe space for everyone to learn and grow.</li>
                <li><strong>Supportive Community:</strong> Connect with others on their wellness journey.</li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </>
  )
}
