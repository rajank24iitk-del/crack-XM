import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { kvsSubjects } from '../data/kvsData'
import { mockTests } from '../data/questions'
import { mathsPracticeData } from '../data/mathsPracticeSets'
import './PracticeSetPage.css'

function getPracticeQuestions(subjectId, setId) {
  // Use dedicated practice sets for maths
  if (subjectId === 'maths' && mathsPracticeData[setId]) {
    return mathsPracticeData[setId]
  }

  // Map to appropriate questions based on subject/set for other subjects
  const testMap = {
    'cdp': 'mock-3',
    'evs': 'mock-5'
  }
  const testId = testMap[subjectId] || 'mock-1'
  const test = mockTests.find(t => t.id === testId)
  if (!test) return []
  // Shuffle and return 25 questions
  const qs = [...test.questions]
  for (let i = qs.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [qs[i], qs[j]] = [qs[j], qs[i]]
  }
  return qs.slice(0, 25)
}

export default function PracticeSetPage() {
  const { subjectId, setId } = useParams()
  const navigate = useNavigate()
  const subject = kvsSubjects.find(s => s.id === subjectId)

  const [questions] = useState(() => {
    const qs = getPracticeQuestions(subjectId, setId)
    // Fallback to mock-1 if empty
    if (qs.length === 0) {
      const t = mockTests.find(t => t.id === 'mock-1')
      if (t) return t.questions.slice(0, 25)
    }
    return qs
  })

  const [currentQ, setCurrentQ] = useState(0)
  const [answers, setAnswers] = useState({})
  const [showExplanation, setShowExplanation] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  if (submitted) {
    return <PracticeResult questions={questions} answers={answers} subject={subject} setId={setId} subjectId={subjectId} />
  }

  const q = questions[currentQ]
  const userAnswer = answers[q?.id]
  const answered = Object.keys(answers).length

  const handleNext = () => {
    setShowExplanation(false)
    if (currentQ < questions.length - 1) setCurrentQ(currentQ + 1)
  }

  const handlePrev = () => {
    setShowExplanation(false)
    if (currentQ > 0) setCurrentQ(currentQ - 1)
  }

  if (!q) return null

  return (
    <div className="practice-page page-enter">
      {/* Header */}
      <div className="practice-header">
        <div className="container">
          <div className="kvs-breadcrumb">
            <Link to="/">🏠</Link>
            <span>›</span>
            <Link to="/crack-kvs">Crack-KVS</Link>
            <span>›</span>
            <Link to={`/crack-kvs/subject/${subjectId}`}>{subject?.shortName}</Link>
            <span>›</span>
            <span>Practice Set</span>
          </div>
          <div className="practice-header-content">
            <div>
              <h1 className="practice-title">
                <span style={{ color: subject?.color }}>📝</span> Practice Set
              </h1>
              <p className="practice-sub">25 Questions · No Time Limit · {subject?.name}</p>
            </div>
            <div className="practice-progress-info">
              <div className="pp-answered">{answered}/{questions.length} Answered</div>
              <div className="progress-bar" style={{ width: 200 }}>
                <div className="progress-fill" style={{ width: `${(answered / questions.length) * 100}%` }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="practice-body">
          {/* Question */}
          <div className="practice-main">
            <div className="practice-q-num">
              Question {currentQ + 1} of {questions.length}
            </div>
            <div className="practice-question-text">{q.question}</div>

            {/* Options */}
            <div className="practice-options">
              {q.options.map((opt, i) => {
                const isSelected = userAnswer === i
                const isAnswered = userAnswer !== undefined
                const isCorrect = i === q.correct
                const isWrong = isSelected && !isCorrect

                return (
                  <div
                    key={i}
                    className={`practice-option ${isSelected ? 'selected' : ''} ${isAnswered && isCorrect ? 'correct' : ''} ${isWrong ? 'wrong' : ''}`}
                    onClick={() => !isAnswered && setAnswers({ ...answers, [q.id]: i })}
                  >
                    <div className={`po-letter ${isAnswered && isCorrect ? 'po-correct' : ''} ${isWrong ? 'po-wrong' : ''}`}>
                      {isAnswered ? (isCorrect ? '✓' : i === userAnswer ? '✗' : String.fromCharCode(65 + i)) : String.fromCharCode(65 + i)}
                    </div>
                    <span>{opt}</span>
                  </div>
                )
              })}
            </div>

            {/* Explanation */}
            {userAnswer !== undefined && (
              <div className="practice-result-zone">
                <div className={`practice-verdict ${userAnswer === q.correct ? 'verdict-correct' : 'verdict-wrong'}`}>
                  {userAnswer === q.correct ? '✅ Correct!' : `❌ Incorrect. Correct answer: ${String.fromCharCode(65 + q.correct)}`}
                </div>
                {q.explanation && (
                  <div className="practice-explanation">
                    <button
                      className="expl-toggle"
                      onClick={() => setShowExplanation(!showExplanation)}
                    >
                      💡 {showExplanation ? 'Hide' : 'Show'} Explanation
                    </button>
                    {showExplanation && (
                      <div className="expl-text">{q.explanation}</div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Navigation */}
            <div className="practice-nav">
              <button className="btn btn-ghost" onClick={handlePrev} disabled={currentQ === 0}>← Prev</button>
              {currentQ === questions.length - 1 ? (
                <button
                  className="btn btn-success"
                  onClick={() => setSubmitted(true)}
                >
                  Submit Practice Set ✓
                </button>
              ) : (
                <button
                  className="btn btn-primary"
                  onClick={handleNext}
                >
                  Next →
                </button>
              )}
            </div>
          </div>

          {/* Sidebar - Question Map */}
          <div className="practice-sidebar">
            <div className="sidebar-title">Questions</div>
            <div className="practice-palette">
              {questions.map((pq, idx) => {
                const ua = answers[pq.id]
                const status = idx === currentQ ? 'current'
                  : ua === undefined ? 'unattempted'
                  : ua === pq.correct ? 'correct' : 'wrong'
                return (
                  <button
                    key={idx}
                    className={`palette-btn palette-${status}`}
                    onClick={() => { setCurrentQ(idx); setShowExplanation(false); }}
                  >
                    {idx + 1}
                  </button>
                )
              })}
            </div>
            <div style={{ marginTop: 16 }}>
              <button className="btn btn-success w-full btn-sm" onClick={() => setSubmitted(true)}>
                Finish & Get Score
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function PracticeResult({ questions, answers, subject, subjectId, setId }) {
  let correct = 0, wrong = 0, unattempted = 0
  questions.forEach(q => {
    const ua = answers[q.id]
    if (ua === undefined) unattempted++
    else if (ua === q.correct) correct++
    else wrong++
  })
  const pct = Math.round((correct / questions.length) * 100)

  return (
    <div className="practice-result-page page-enter">
      <div className="container-sm" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <div className="pr-card card">
          <div className="pr-header">
            <div className="pr-score-circle" style={{ '--pct': pct }}>
              <svg viewBox="0 0 100 100" width="100">
                <circle cx="50" cy="50" r="40" stroke="var(--border)" strokeWidth="8" fill="none" />
                <circle cx="50" cy="50" r="40" stroke="#6C63FF" strokeWidth="8" fill="none"
                  strokeDasharray={`${pct * 2.513} 251.3`}
                  strokeDashoffset="62.8"
                  strokeLinecap="round" />
                <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fill="white" fontSize="18" fontWeight="800">{pct}%</text>
              </svg>
            </div>
            <div>
              <h2 className="pr-title">Practice Set Complete!</h2>
              <p className="pr-sub">{subject?.name} · {questions.length} Questions</p>
            </div>
          </div>

          <div className="pr-stats">
            <div className="pr-stat-item" style={{ background: 'rgba(46,204,113,0.1)', borderColor: 'rgba(46,204,113,0.3)' }}>
              <span style={{ color: '#2ECC71', fontSize: '1.6rem', fontWeight: 800 }}>{correct}</span>
              <span style={{ color: '#2ECC71', fontSize: '0.8rem' }}>Correct</span>
            </div>
            <div className="pr-stat-item" style={{ background: 'rgba(255,107,107,0.1)', borderColor: 'rgba(255,107,107,0.3)' }}>
              <span style={{ color: '#FF6B6B', fontSize: '1.6rem', fontWeight: 800 }}>{wrong}</span>
              <span style={{ color: '#FF6B6B', fontSize: '0.8rem' }}>Wrong</span>
            </div>
            <div className="pr-stat-item" style={{ background: 'rgba(255,217,61,0.1)', borderColor: 'rgba(255,217,61,0.3)' }}>
              <span style={{ color: '#FFD93D', fontSize: '1.6rem', fontWeight: 800 }}>{unattempted}</span>
              <span style={{ color: '#FFD93D', fontSize: '0.8rem' }}>Skipped</span>
            </div>
          </div>

          <div className="pr-actions">
            <Link to={`/crack-kvs/subject/${subjectId}`} className="btn btn-ghost">← Back to Topics</Link>
            <Link to={`/crack-kvs/practice/${subjectId}/${setId}`} className="btn btn-primary" onClick={() => window.location.reload()}>
              🔄 Try Again
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
