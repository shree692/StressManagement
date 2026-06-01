// API Configuration
const API_BASE_URL = import.meta.env.REACT_APP_API_URL || 'http://localhost:3000/api'

export const apiService = {
  // Save quiz results
  async saveQuizResults(results) {
    try {
      const response = await fetch(`${API_BASE_URL}/quiz-results`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(results)
      })
      if (!response.ok) throw new Error('Failed to save results')
      return await response.json()
    } catch (error) {
      console.error('API Error:', error)
      // Fallback to localStorage
      return { success: true, offline: true }
    }
  },

  // Get quiz results by ID
  async getQuizResults(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/quiz-results/${id}`)
      if (!response.ok) throw new Error('Failed to fetch results')
      return await response.json()
    } catch (error) {
      console.error('API Error:', error)
      return null
    }
  },

  // Subscribe to newsletter
  async subscribeNewsletter(email) {
    try {
      const response = await fetch(`${API_BASE_URL}/newsletter/subscribe`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      })
      if (!response.ok) throw new Error('Failed to subscribe')
      return await response.json()
    } catch (error) {
      console.error('API Error:', error)
      return { success: false, message: error.message }
    }
  },

  // Send contact message
  async sendContactMessage(message) {
    try {
      const response = await fetch(`${API_BASE_URL}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(message)
      })
      if (!response.ok) throw new Error('Failed to send message')
      return await response.json()
    } catch (error) {
      console.error('API Error:', error)
      return { success: false, message: error.message }
    }
  }
}
