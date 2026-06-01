import { useState } from 'react'
import { useAppContext } from '../context/useAppContext'

const quizQuestions = [
  { id: 1, question: "How often do you feel anxious or worried?", options: ["Rarely", "Sometimes", "Often", "Almost always"] },
  { id: 2, question: "Do you have trouble sleeping due to stress?", options: ["Never", "Occasionally", "Frequently", "Almost every night"] },
  { id: 3, question: "How stressed do you feel at work or in your responsibilities?", options: ["Not stressed", "Slightly stressed", "Moderately stressed", "Very stressed"] },
  { id: 4, question: "Do you experience physical symptoms like headaches or muscle tension?", options: ["Never", "Occasionally", "Often", "Constantly"] },
  { id: 5, question: "How often do you feel overwhelmed by your daily tasks?", options: ["Rarely", "Sometimes", "Often", "Always"] },
  { id: 6, question: "Do you struggle to concentrate on your work or activities?", options: ["Never", "Sometimes", "Often", "Always"] },
  { id: 7, question: "How frequently do you feel irritable or short-tempered?", options: ["Rarely", "Sometimes", "Often", "Very often"] },
  { id: 8, question: "Do you have time for activities that help you relax?", options: ["Plenty of time", "Some time", "Very little time", "No time"] },
  { id: 9, question: "How would you rate your current life satisfaction?", options: ["Very satisfied", "Satisfied", "Somewhat dissatisfied", "Very dissatisfied"] },
  { id: 10, question: "Do you have adequate support from friends or family?", options: ["Plenty of support", "Adequate support", "Limited support", "No support"] }
]

export default function QuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(1)
  const [answers, setAnswers] = useState({})
  const [showResults, setShowResults] = useState(false)
  const { saveQuizResults, isLoading } = useAppContext()

  const handleAnswer = (optionIndex) => {
    setAnswers(prev => ({ ...prev, [`q${currentQuestion}`]: optionIndex }))
  }

  const handleNext = () => {
    if (answers[`q${currentQuestion}`] === undefined) {
      alert('Please select an answer before continuing')
      return
    }
    if (currentQuestion < quizQuestions.length) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const handlePrev = () => {
    if (currentQuestion > 1) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleSubmit = async () => {
    if (answers[`q${currentQuestion}`] === undefined) {
      alert('Please select an answer before submitting')
      return
    }
    
    const totalScore = Object.values(answers).reduce((a, b) => a + b, 0)
    const percentage = Math.round((totalScore / (quizQuestions.length * 3)) * 100)
    
    const resultsData = {
      timestamp: new Date().toISOString(),
      score: totalScore,
      percentage,
      answers,
      questionsCount: quizQuestions.length
    }

    await saveQuizResults(resultsData)
    setShowResults(true)
  }

  if (showResults) {
    const totalScore = Object.values(answers).reduce((a, b) => a + b, 0)
    const percentage = Math.round((totalScore / (quizQuestions.length * 3)) * 100)
    
    let stressLevel = 'Low', message = "You're managing stress well!", color = '--green'
    let recommendations = ['Keep up the great work!', 'Maintain your healthy habits', 'Help others manage their stress', 'Continue self-care practices']
    
    if (percentage > 75) {
      stressLevel = 'Very High'
      message = 'Consider seeking professional support and implementing daily stress management techniques.'
      color = '--red'
      recommendations = ['Schedule time for relaxation daily', 'Consider speaking with a mental health professional', 'Practice deep breathing exercises', 'Establish a consistent sleep routine']
    } else if (percentage > 50) {
      stressLevel = 'High'
      message = 'Focus on implementing coping strategies and stress management techniques.'
      color = '--yellow'
      recommendations = ['Try mindfulness or meditation', 'Increase physical activity', 'Set boundaries and manage time better', 'Connect with supportive people']
    } else if (percentage > 25) {
      stressLevel = 'Moderate'
      message = 'You could benefit from stress management techniques to maintain your well-being.'
      color = '--blue'
      recommendations = ['Continue healthy lifestyle habits', 'Practice regular relaxation techniques', 'Stay active and engaged', 'Maintain social connections']
    }

    return (
      <div style={{ padding: '120px 24px 80px', minHeight: '100vh', background: 'var(--bg-soft)' }}>
        <div className="quiz-container" style={{ maxWidth: '600px', margin: '0 auto' }}>
          <div className="result-container" style={{ display: 'block', textAlign: 'center' }}>
            <h2>Your Stress Assessment Results</h2>
            <div className="result-score" style={{ color: `var(${color})`, marginBottom: '24px' }}>
              {stressLevel}
            </div>
            <p className="result-message" style={{ fontSize: '16px', marginBottom: '32px' }}>{message}</p>

            <div style={{ background: 'var(--surface)', padding: '32px', borderRadius: 'var(--radius)', marginBottom: '32px' }}>
              <p style={{ fontSize: '16px', marginBottom: '16px' }}>
                Your stress level: <strong style={{ color: `var(${color})` }}>{percentage}%</strong> of the maximum scale
              </p>
              <div style={{ width: '100%', height: '12px', background: 'var(--border)', borderRadius: '6px', overflow: 'hidden' }}>
                <div style={{ width: `${percentage}%`, height: '100%', background: `var(${color})`, transition: 'width 0.3s ease' }}></div>
              </div>
            </div>

            <div style={{ background: 'var(--surface)', padding: '32px', borderRadius: 'var(--radius)', marginBottom: '32px', textAlign: 'left' }}>
              <h3 style={{ marginBottom: '16px', color: 'var(--text)' }}>Recommendations for You:</h3>
              <ul style={{ paddingLeft: '20px' }}>
                {recommendations.map((rec, idx) => <li key={idx} style={{ marginBottom: '8px', color: 'var(--text-muted)' }}>{rec}</li>)}
              </ul>
            </div>

            <button className="btn-primary" onClick={() => { setCurrentQuestion(1); setAnswers({}); setShowResults(false) }} style={{ marginRight: '16px' }}>
              Retake Assessment
            </button>
          </div>
        </div>
      </div>
    )
  }

  const question = quizQuestions[currentQuestion - 1]
  const progress = (currentQuestion / quizQuestions.length) * 100

  return (
    <div style={{ padding: '120px 24px 80px', minHeight: '100vh', background: 'var(--bg-soft)' }}>
      <div className="quiz-container">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }}></div>
        </div>
        <div className="progress-text">Question {currentQuestion} of {quizQuestions.length}</div>

        <div className="question-card active">
          <div className="question-text">{question.question}</div>
          <div className="options-group">
            {question.options.map((option, index) => (
              <label key={index} className={`option ${answers[`q${currentQuestion}`] === index ? 'selected' : ''}`}>
                <input type="radio" name={`q${currentQuestion}`} value={index} checked={answers[`q${currentQuestion}`] === index} onChange={() => handleAnswer(index)} />
                {option}
              </label>
            ))}
          </div>
        </div>

        <div className="quiz-buttons">
          <button className="btn-prev" onClick={handlePrev} disabled={currentQuestion === 1}>Previous</button>
          {currentQuestion < quizQuestions.length ? (
            <button className="btn-next" onClick={handleNext}>Next</button>
          ) : (
            <button className="btn-submit" onClick={handleSubmit} disabled={isLoading} style={{ opacity: isLoading ? 0.6 : 1 }}>
              {isLoading ? 'Submitting...' : 'Submit Assessment'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
