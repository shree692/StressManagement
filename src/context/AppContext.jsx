import { createContext, useState, useCallback } from 'react'

export const AppContext = createContext()

export function AppProvider({ children }) {
  const [quizResults, setQuizResults] = useState(null)
  const [userEmail, setUserEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const saveQuizResults = useCallback(async (results) => {
    setIsLoading(true)
    setError(null)
    try {
      // Call API to save results
      const response = await fetch('/api/quiz-results', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(results)
      }).catch(() => null)
      
      // If API fails, store locally
      setQuizResults(results)
      localStorage.setItem('quizResults', JSON.stringify(results))
      localStorage.setItem('resultsTimestamp', new Date().toISOString())
      
      return results
    } catch (err) {
      setError(err.message)
      // Store locally as fallback
      setQuizResults(results)
      localStorage.setItem('quizResults', JSON.stringify(results))
    } finally {
      setIsLoading(false)
    }
  }, [])

  const loadQuizResults = useCallback(() => {
    const stored = localStorage.getItem('quizResults')
    if (stored) {
      const results = JSON.parse(stored)
      setQuizResults(results)
      return results
    }
    return null
  }, [])

  const clearQuizResults = useCallback(() => {
    setQuizResults(null)
    localStorage.removeItem('quizResults')
    localStorage.removeItem('resultsTimestamp')
  }, [])

  const value = {
    quizResults,
    saveQuizResults,
    loadQuizResults,
    clearQuizResults,
    userEmail,
    setUserEmail,
    isLoading,
    error
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
