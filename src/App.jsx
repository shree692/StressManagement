import { useState } from 'react'
import { AppProvider } from './context/AppContext'
import Navigation from './components/Navigation'
import HomePage from './pages/HomePage'
import QuizPage from './pages/QuizPage'
import AboutPage from './pages/AboutPage'
import CopingTipsPage from './pages/CopingTipsPage'
import VideosPage from './pages/VideosPage'
import ContactPage from './pages/ContactPage'
import Footer from './components/Footer'
import './App.css'

function AppContent() {
  const [currentPage, setCurrentPage] = useState('home')

  return (
    <div className="app">
      <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
      
      <main style={{ paddingTop: 'var(--nav-h)' }}>
        {currentPage === 'home' && <HomePage onNavigate={setCurrentPage} />}
        {currentPage === 'test' && <QuizPage />}
        {currentPage === 'about' && <AboutPage />}
        {currentPage === 'coping' && <CopingTipsPage />}
        {currentPage === 'videos' && <VideosPage />}
        {currentPage === 'contact' && <ContactPage />}
      </main>

      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  )
}
