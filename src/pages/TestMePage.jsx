import { useState, useEffect, useRef, useCallback } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { mockTests } from '../data/questions'
import './TestMePage.css'

export default function TestMePage() {
  const [selectedTest, setSelectedTest] = useState(null)
  const [testState, setTestState] = useState('select') // select | instructions | running | submitted

  if (testState === 'select' || !selectedTest) {
    return <TestSelector onSelect={(test) => { setSelectedTest(test); setTestState('instructions'); }} />
  }
  if (testState === 'instructions') {
    return <TestInstructions test={selectedTest} onStart={() => setTestState('running')} onBack={() => setTestState('select')} />
  }
  if (testState === 'running') {
    return <TestRunner test={selectedTest} onSubmit={() => setTestState('submitted')} />
  }
  return null
}

/* ── Test Selector ── */
function TestSelector({ onSelect }) {
  return (
    <div className="test-page page-enter">
      <div className="test-page-header">
        <div className="container">
          <div className="kvs-breadcrumb">
            <Link to="/">🏠 crack-xm</Link>
            <span>›</span>
            <Link to="/crack-kvs">Crack-KVS</Link>
            <span>›</span>
            <span>Test-ME</span>
          </div>
          <div className="test-page-title-row">
            <div>
              <h1 className="section-title">⏱️ Test-<span className="gradient-text">ME</span></h1>
              <p className="section-subtitle">Full-length timed mock tests. Real exam experience.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="tests-grid">
          {mockTests.map((test) => (
            <TestCard key={test.id} test={test} onSelect={() => onSelect(test)} />
          ))}
        </div>
        <div className="test-info-banner">
          <div className="tib-icon">ℹ️</div>
          <div>
            <div className="tib-title">About Mock Tests</div>
            <p className="tib-desc">
              These mock tests simulate the actual KVS PRT exam. The timer starts the moment you begin.
              Your answers are saved locally. Submit before time runs out or the test auto-submits.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function TestCard({ test, onSelect }) {
  const difficultyColor = { Easy: '#2ECC71', Moderate: '#FFD93D', Hard: '#FF6B6B' }

  return (
    <div className="test-card card" onClick={onSelect}>
      <div className="test-card-header">
        <div className="test-badge-row">
          <span className="badge badge-primary">{test.year}</span>
          <span className="badge" style={{ background: `${difficultyColor[test.difficulty]}22`, color: difficultyColor[test.difficulty], border: `1px solid ${difficultyColor[test.difficulty]}44` }}>
            {test.difficulty}
          </span>
        </div>
        <div className="test-card-timer">⏱ {test.duration} min</div>
      </div>
      <h3 className="test-card-title">{test.title}</h3>
      <p className="test-card-desc">{test.description}</p>
      <div className="test-card-stats">
        <div className="tcs-item">
          <span className="tcs-val">{test.totalQuestions}</span>
          <span className="tcs-lab">Questions</span>
        </div>
        <div className="tcs-item">
          <span className="tcs-val">{test.totalMarks}</span>
          <span className="tcs-lab">Marks</span>
        </div>
        <div className="tcs-item">
          <span className="tcs-val">{test.sections.length}</span>
          <span className="tcs-lab">Sections</span>
        </div>
      </div>
      <div className="test-sections">
        {test.sections.map((s, i) => <span key={i} className="tag">{s}</span>)}
      </div>
      <button className="btn btn-primary w-full" style={{ marginTop: 'auto' }}>
        Start Mock Test →
      </button>
    </div>
  )
}

/* ── Instructions ── */
function TestInstructions({ test, onStart, onBack }) {
  return (
    <div className="instructions-page page-enter">
      <div className="container-sm">
        <div style={{ paddingTop: 40 }}>
          <div className="inst-header">
            <button onClick={onBack} className="btn btn-ghost btn-sm">← Back</button>
            <h1>{test.title}</h1>
          </div>
          <div className="inst-card card">
            <h2>📋 Instructions</h2>
            <div className="inst-grid">
              {[
                { icon: '📊', title: 'Exam Pattern', points: [`${test.totalQuestions} Multiple Choice Questions`, `Total Marks: ${test.totalMarks}`, `Duration: ${test.duration} minutes`, 'No Negative Marking'] },
                { icon: '⏱️', title: 'Timer', points: ['Timer starts when you click Start', 'Test auto-submits when time ends', 'You can submit before time ends', 'Remaining time always visible'] },
                { icon: '📝', title: 'Answering', points: ['Click an option to select your answer', 'You can change your answer anytime', 'Use navigation panel to jump to questions', 'Mark questions for review (optional)'] },
                { icon: '📈', title: 'Results', points: ['Detailed results shown after submission', 'Section-wise score breakdown', 'Correct/Incorrect answers highlighted', 'Explanations provided for each question'] },
              ].map((block, i) => (
                <div key={i} className="inst-block">
                  <div className="inst-block-title">{block.icon} {block.title}</div>
                  <ul>
                    {block.points.map((p, j) => <li key={j}>{p}</li>)}
                  </ul>
                </div>
              ))}
            </div>
            <div className="inst-disclaimer">
              ⚠️ Once started, the timer cannot be paused. Ensure you have a stable internet connection.
            </div>
            <div className="inst-actions">
              <button onClick={onBack} className="btn btn-ghost">← Go Back</button>
              <button onClick={onStart} className="btn btn-primary btn-lg">
                🚀 Start Test Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── Test Runner ── */
function TestRunner({ test, onSubmit }) {
  const navigate = useNavigate()
  const [currentQ, setCurrentQ] = useState(0)
  const [answers, setAnswers] = useState({}) // { questionId: optionIndex }
  const [markedReview, setMarkedReview] = useState(new Set())
  const [timeLeft, setTimeLeft] = useState(test.duration * 60) // in seconds
  const [submitted, setSubmitted] = useState(false)
  const timerRef = useRef(null)
  const questions = test.questions

  const handleSubmit = useCallback((autoSubmit = false) => {
    clearInterval(timerRef.current)
    setSubmitted(true)

    // Calculate results
    let correct = 0, incorrect = 0, unattempted = 0
    questions.forEach(q => {
      if (answers[q.id] === undefined) {
        unattempted++
      } else if (answers[q.id] === q.correct) {
        correct++
      } else {
        incorrect++
      }
    })

    const results = {
      test,
      answers,
      correct,
      incorrect,
      unattempted,
      total: questions.length,
      score: correct,
      maxScore: test.totalMarks,
      percentage: Math.round((correct / questions.length) * 100),
      timeTaken: test.duration * 60 - timeLeft,
      autoSubmit
    }

    navigate('/result', { state: results })
  }, [answers, questions, test, timeLeft, navigate])

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current)
          handleSubmit(true)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(timerRef.current)
  }, [handleSubmit])

  const formatTime = (secs) => {
    const h = Math.floor(secs / 3600)
    const m = Math.floor((secs % 3600) / 60)
    const s = secs % 60
    if (h > 0) return `${h}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`
    return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`
  }

  const getQuestionStatus = (idx) => {
    const q = questions[idx]
    if (markedReview.has(q.id)) return 'review'
    if (answers[q.id] !== undefined) return 'answered'
    if (idx === currentQ) return 'current'
    return 'unattempted'
  }

  const isUrgent = timeLeft < 300 // last 5 minutes

  const q = questions[currentQ]
  const attempted = Object.keys(answers).length
  const unattempted = questions.length - attempted

  return (
    <div className="test-runner">
      {/* Top Bar */}
      <div className="runner-topbar">
        <div className="runner-title">{test.title}</div>
        <div className={`runner-timer ${isUrgent ? 'timer-urgent' : ''}`}>
          <span>⏱</span>
          <span>{formatTime(timeLeft)}</span>
        </div>
        <button className="btn btn-danger btn-sm" onClick={() => handleSubmit(false)}>
          Submit Test
        </button>
      </div>

      <div className="runner-body">
        {/* Question Panel */}
        <div className="runner-main">
          <div className="question-header">
            <div className="q-meta">
              <span className="badge badge-primary">Q {currentQ + 1} / {questions.length}</span>
              <span className="badge badge-warning">{q.subject}</span>
              {q.topic && <span className="badge" style={{ background: 'var(--bg-glass)', color: 'var(--text-secondary)', border: '1px solid var(--border)' }}>{q.topic}</span>}
            </div>
            <button
              className={`mark-review-btn ${markedReview.has(q.id) ? 'marked' : ''}`}
              onClick={() => {
                const newSet = new Set(markedReview)
                if (newSet.has(q.id)) newSet.delete(q.id)
                else newSet.add(q.id)
                setMarkedReview(newSet)
              }}
            >
              🔖 {markedReview.has(q.id) ? 'Marked' : 'Mark for Review'}
            </button>
          </div>

          <div className="question-text">
            <span className="question-num">Q{currentQ + 1}.</span> {q.question}
          </div>

          <div className="options-list">
            {q.options.map((opt, i) => (
              <div
                key={i}
                className={`option-item ${answers[q.id] === i ? 'selected' : ''}`}
                onClick={() => setAnswers({ ...answers, [q.id]: i })}
              >
                <div className="option-letter">{String.fromCharCode(65 + i)}</div>
                <div className="option-text">{opt}</div>
              </div>
            ))}
          </div>

          <div className="runner-nav-buttons">
            <button
              className="btn btn-ghost"
              disabled={currentQ === 0}
              onClick={() => setCurrentQ(currentQ - 1)}
            >
              ← Prev
            </button>
            <div className="runner-progress">
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${(attempted / questions.length) * 100}%` }} />
              </div>
              <div className="runner-progress-text">
                {attempted} of {questions.length} attempted
              </div>
            </div>
            <button
              className="btn btn-primary"
              disabled={currentQ === questions.length - 1}
              onClick={() => setCurrentQ(currentQ + 1)}
            >
              Next →
            </button>
          </div>
        </div>

        {/* Sidebar - Question Palette */}
        <div className="runner-sidebar">
          <div className="sidebar-title">Question Palette</div>
          <div className="legend">
            {[
              { color: '#2ECC71', label: `Answered (${attempted})` },
              { color: '#6C63FF', label: 'Current' },
              { color: '#FFD93D', label: `Marked Review (${markedReview.size})` },
              { color: 'var(--bg-glass)', label: `Unattempted (${unattempted})` },
            ].map((l, i) => (
              <div key={i} className="legend-item">
                <div className="legend-dot" style={{ background: l.color, border: '1px solid rgba(255,255,255,0.2)' }} />
                <span>{l.label}</span>
              </div>
            ))}
          </div>
          <div className="question-palette">
            {questions.map((_, idx) => {
              const status = getQuestionStatus(idx)
              return (
                <button
                  key={idx}
                  className={`palette-btn palette-${status}`}
                  onClick={() => setCurrentQ(idx)}
                >
                  {idx + 1}
                </button>
              )
            })}
          </div>
          <div className="sidebar-submit">
            <button className="btn btn-danger w-full" onClick={() => handleSubmit(false)}>
              🏁 Submit Test
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
