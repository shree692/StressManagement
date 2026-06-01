import { useState } from 'react'

export default function Navigation({ currentPage, onPageChange }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const pages = ['home', 'about', 'test', 'coping', 'videos', 'contact']
  const pageLabels = {
    home: 'Home',
    about: 'About',
    test: 'Stress Test',
    coping: 'Coping Tips',
    videos: 'Videos',
    contact: 'Contact'
  }

  const handlePageChange = (page) => {
    onPageChange(page)
    setIsMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <nav>
      <div className="nav-inner">
        <div className="logo" onClick={() => handlePageChange('home')}>
          <span className="logo-icon"><i className="fa-solid fa-brain"></i></span>
          <span className="logo-text">MindEase</span>
        </div>
        <button 
          className={`hamburger ${isMenuOpen ? 'active' : ''}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Menu"
        >
          <span></span><span></span><span></span>
        </button>
        <ul className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
          {pages.map(page => (
            <li key={page}>
              <a 
                href="#"
                onClick={(e) => {
                  e.preventDefault()
                  handlePageChange(page)
                }}
                className={currentPage === page ? 'active-link' : ''}
                data-page={page}
              >
                {pageLabels[page]}
              </a>
            </li>
          ))}
          <li>
            <a 
              href="#"
              className="nav-cta"
              onClick={(e) => {
                e.preventDefault()
                handlePageChange('test')
              }}
            >
              Take Test
            </a>
          </li>
        </ul>
      </div>
    </nav>
  )
}
