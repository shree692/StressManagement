export default function VideosPage() {
  const videos = [
    {
      id: 1,
      title: 'Understanding Stress: The Science Behind It',
      duration: '8:42',
      category: 'Education',
      description: 'Learn how stress affects your body and mind at a physiological level.',
      thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06a9b504ff9?w=400&h=225&fit=crop',
      link: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
      id: 2,
      title: 'Guided 10-Minute Meditation for Stress Relief',
      duration: '10:15',
      category: 'Meditation',
      description: 'A simple guided meditation perfect for beginners to reduce daily stress.',
      thumbnail: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=225&fit=crop',
      link: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
      id: 3,
      title: 'Breathing Techniques for Anxiety',
      duration: '5:30',
      category: 'Technique',
      description: 'Learn quick breathing exercises you can use anywhere to manage anxiety.',
      thumbnail: 'https://images.unsplash.com/photo-1533867617858-e6b99b033162?w=400&h=225&fit=crop',
      link: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
      id: 4,
      title: 'Exercise for Mental Health',
      duration: '12:20',
      category: 'Exercise',
      description: 'Discover how physical activity can dramatically improve your mental well-being.',
      thumbnail: 'https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=400&h=225&fit=crop',
      link: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
      id: 5,
      title: 'Sleep Hygiene: The Foundation of Wellness',
      duration: '7:45',
      category: 'Sleep',
      description: 'Improve your sleep quality with science-backed habits and routines.',
      thumbnail: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=225&fit=crop',
      link: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
      id: 6,
      title: 'Mindfulness in Daily Life',
      duration: '11:10',
      category: 'Mindfulness',
      description: 'Integrate mindfulness practices into your everyday activities.',
      thumbnail: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=225&fit=crop',
      link: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
      id: 7,
      title: 'Journaling for Mental Clarity',
      duration: '9:15',
      category: 'Journaling',
      description: 'Use journaling as a powerful tool for processing emotions and thoughts.',
      thumbnail: 'https://images.unsplash.com/photo-1507842217343-583f20270319?w=400&h=225&fit=crop',
      link: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
      id: 8,
      title: 'Building Resilience Through Adversity',
      duration: '13:50',
      category: 'Psychology',
      description: 'Develop the skills to bounce back from life\'s challenges stronger.',
      thumbnail: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&h=225&fit=crop',
      link: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    }
  ]

  const categories = ['All', 'Education', 'Meditation', 'Technique', 'Exercise', 'Sleep', 'Mindfulness', 'Journaling', 'Psychology']
  const [selectedCategory, setSelectedCategory] = React.useState('All')

  const filteredVideos = selectedCategory === 'All' 
    ? videos 
    : videos.filter(v => v.category === selectedCategory)

  return (
    <>
      <div style={{ paddingTop: '120px', paddingBottom: '80px' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: '64px' }}>
            <span className="section-eyebrow">Learning Resources</span>
            <h1 style={{ marginBottom: '16px' }}>Educational Videos</h1>
            <p style={{ fontSize: '17px' }}>
              Watch expert-curated videos on stress management, meditation, and mental wellness.
            </p>
          </div>

          {/* Category Filter */}
          <div style={{
            display: 'flex',
            gap: '12px',
            marginBottom: '48px',
            flexWrap: 'wrap',
            justifyContent: 'center'
          }}>
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                style={{
                  padding: '10px 20px',
                  borderRadius: '20px',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '600',
                  transition: 'var(--transition)',
                  background: selectedCategory === category ? 'var(--accent)' : 'var(--border)',
                  color: selectedCategory === category ? 'white' : 'var(--text)',
                }}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Videos Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '24px'
          }}>
            {filteredVideos.map(video => (
              <div
                key={video.id}
                style={{
                  background: 'var(--surface)',
                  borderRadius: 'var(--radius)',
                  overflow: 'hidden',
                  border: '2px solid var(--border)',
                  transition: 'var(--transition)',
                  cursor: 'pointer'
                }}
                className="card"
              >
                <div style={{
                  position: 'relative',
                  paddingBottom: '56.25%',
                  backgroundColor: '#000',
                  overflow: 'hidden'
                }}>
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover'
                    }}
                  />
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'rgba(0,0,0,0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'var(--transition)'
                  }} className="video-overlay">
                    <button
                      style={{
                        width: '60px',
                        height: '60px',
                        borderRadius: '50%',
                        background: 'var(--accent)',
                        border: 'none',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontSize: '24px'
                      }}
                      onClick={() => window.open(`${video.link}`, '_blank')}
                    >
                      <i className="fa-solid fa-play"></i>
                    </button>
                  </div>
                  <div style={{
                    position: 'absolute',
                    bottom: '8px',
                    right: '8px',
                    background: 'rgba(0,0,0,0.8)',
                    color: 'white',
                    padding: '4px 8px',
                    borderRadius: '4px',
                    fontSize: '12px'
                  }}>
                    {video.duration}
                  </div>
                </div>

                <div style={{ padding: '20px' }}>
                  <div style={{
                    display: 'inline-block',
                    background: 'var(--accent-light)',
                    color: 'var(--accent-dark)',
                    padding: '4px 12px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: '600',
                    marginBottom: '12px'
                  }}>
                    {video.category}
                  </div>
                  <h3 style={{ marginBottom: '8px', fontSize: '16px' }}>{video.title}</h3>
                  <p style={{ fontSize: '14px', color: 'var(--text-light)' }}>
                    {video.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

import React from 'react'
