import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

dotenv.config()

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
const PORT = process.env.PORT || 3000

// Middleware
app.use(cors())
app.use(express.json())

// In-memory storage (replace with database in production)
let quizResults = []
let subscribers = []
let messages = []

// Routes

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// Save quiz results
app.post('/api/quiz-results', (req, res) => {
  try {
    const result = {
      id: Date.now(),
      ...req.body,
      createdAt: new Date().toISOString()
    }
    quizResults.push(result)
    
    // Optionally save to file
    const filePath = path.join(__dirname, 'data', `result-${result.id}.json`)
    const dataDir = path.join(__dirname, 'data')
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true })
    }
    fs.writeFileSync(filePath, JSON.stringify(result, null, 2))
    
    res.status(201).json({ 
      success: true, 
      id: result.id,
      message: 'Results saved successfully' 
    })
  } catch (error) {
    console.error('Error saving results:', error)
    res.status(500).json({ success: false, message: error.message })
  }
})

// Get quiz results
app.get('/api/quiz-results/:id', (req, res) => {
  try {
    const result = quizResults.find(r => r.id === parseInt(req.params.id))
    if (!result) {
      return res.status(404).json({ success: false, message: 'Results not found' })
    }
    res.json({ success: true, data: result })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
})

// Newsletter subscription
app.post('/api/newsletter/subscribe', (req, res) => {
  try {
    const { email } = req.body
    
    if (!email || !email.includes('@')) {
      return res.status(400).json({ success: false, message: 'Invalid email' })
    }
    
    // Check if already subscribed
    if (subscribers.includes(email)) {
      return res.status(400).json({ success: false, message: 'Already subscribed' })
    }
    
    subscribers.push(email)
    
    // Save to file
    const filePath = path.join(__dirname, 'data', 'subscribers.json')
    const dataDir = path.join(__dirname, 'data')
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true })
    }
    fs.writeFileSync(filePath, JSON.stringify(subscribers, null, 2))
    
    res.status(201).json({ 
      success: true, 
      message: 'Successfully subscribed to newsletter' 
    })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
})

// Contact message
app.post('/api/contact', (req, res) => {
  try {
    const { name, email, subject, message } = req.body
    
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ success: false, message: 'All fields required' })
    }
    
    const contactMessage = {
      id: Date.now(),
      name,
      email,
      subject,
      message,
      createdAt: new Date().toISOString()
    }
    
    messages.push(contactMessage)
    
    // Save to file
    const filePath = path.join(__dirname, 'data', `message-${contactMessage.id}.json`)
    const dataDir = path.join(__dirname, 'data')
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true })
    }
    fs.writeFileSync(filePath, JSON.stringify(contactMessage, null, 2))
    
    console.log(`New contact message from ${name} (${email}): ${subject}`)
    
    res.status(201).json({ 
      success: true, 
      id: contactMessage.id,
      message: 'Message received. We will contact you soon!' 
    })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
})

// Get all results (admin endpoint)
app.get('/api/admin/results', (req, res) => {
  // Add authentication in production
  res.json({ 
    success: true, 
    count: quizResults.length,
    data: quizResults 
  })
})

// Get all messages (admin endpoint)
app.get('/api/admin/messages', (req, res) => {
  // Add authentication in production
  res.json({ 
    success: true, 
    count: messages.length,
    data: messages 
  })
})

// Get all subscribers (admin endpoint)
app.get('/api/admin/subscribers', (req, res) => {
  // Add authentication in production
  res.json({ 
    success: true, 
    count: subscribers.length,
    data: subscribers 
  })
})

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ 
    success: false, 
    message: 'Internal server error' 
  })
})

// 404 handler
app.use((req, res) => {
  res.status(404).json({ 
    success: false, 
    message: 'Endpoint not found' 
  })
})

// Start server
app.listen(PORT, () => {
  console.log(`MindEase API running on http://localhost:${PORT}`)
  console.log('Health check: http://localhost:${PORT}/api/health')
})
