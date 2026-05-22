import { useState, useMemo } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { kvsSubjects } from '../data/kvsData'
import { mathsPYQTopics } from '../data/mathsPYQData'
import { evsPYQTopics } from '../data/evsPYQData'
import { pedagogyPYQTopics } from '../data/pedagogyPYQData'
import './MixedPracticePage.css'

const subjectTopicsMap = {
  maths: mathsPYQTopics,
  evs: evsPYQTopics,
  cdp: pedagogyPYQTopics,
}

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function buildPracticeSet(topics, count = 25) {
  // Build a balanced set: pick questions proportionally across topics
  const all = []
  topics.forEach(t => {
    t.questions.forEach(q => all.push({ ...q, topicName: t.name, topicIcon: t.icon }))
  })
  return shuffle(all).slice(0, count)
}

export default function MixedPracticePage() {
  const { subjectId } = useParams()
  const navigate = useNavigate()
  const subject = kvsSubjects.find(s => s.id === subjectId)
  const topics = subjectTopicsMap[subjectId] || []

  const [questions] = useState(() => buildPracticeSet(topics, 25))
  const [currentQ, setCurrentQ] = useState(0)
  const [answers, setAnswers] = useState({})
  const [showExpl, setShowExpl] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  if (submitted) {
    return <ScoreCard questions={questions} answers={answers} subject={subject} subjectId={subjectId} />
  }

  if (!questions.length) {
    return (
      <div className="mp-page page-enter" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '3rem' }}>⚠️</div>
          <h2>No questions available</h2>
          <Link to="/crack-kvs" className="btn btn-primary" style={{ marginTop: 16 }}>Back to KVS</Link>
        </div>
      </div>
    )
  }

  const q = questions[currentQ]
  const ua = answers[q?.id]
  const answered = Object.keys(answers).length

  const handleAnswer = (idx) => {
    if (ua !== undefined) return
    setAnswers(prev => ({ ...prev, [q.id]: idx }))
    setShowExpl(false)
  }

  const handleNext = () => {
    setShowExpl(false)
    if (currentQ < questions.length - 1) setCurrentQ(currentQ + 1)
  }

  const handlePrev = () => {
    setShowExpl(false)
    if (currentQ > 0) setCurrentQ(currentQ - 1)
  }

  const pct = Math.round((answered / questions.length) * 100)

  return (
    <div className="mp-page page-enter">
      {/* Header */}
      <div className="mp-header" style={{ background: subject?.gradient }}>
        <div className="container">
          <div className="kvs-breadcrumb" style={{ color: 'rgba(255,255,255,0.8)' }}>
            <Link to="/" style={{ color: 'rgba(255,255,255,0.8)' }}>🏠</Link>
            <span>›</span>
            <Link to="/crack-kvs" style={{ color: 'rgba(255,255,255,0.8)' }}>Crack-KVS</Link>
            <span>›</span>
            <Link to={`/crack-kvs/subject/${subjectId}`} style={{ color: 'rgba(255,255,255,0.8)' }}>{subject?.shortName}</Link>
            <span>›</span>
            <span style={{ color: 'white' }}>Mixed Practice</span>
          </div>
          <div className="mp-header-content">
            <div>
              <h1 className="mp-title">🎯 Mixed Practice Set</h1>
              <p className="mp-sub">{subject?.name} · 25 Questions · All Topics Mixed</p>
            </div>
            <div className="mp-progress-box">
              <div className="mp-prog-label">{answered}/{questions.length} Answered</div>
              <div className="mp-prog-bar">
                <div className="mp-prog-fill" style={{ width: `${pct}%` }} />
              </div>
              <div className="mp-prog-pct">{pct}%</div>
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="container mp-body">
        <div className="mp-main">
          {/* Question */}
          <div className="mp-q-card">
            <div className="mp-q-top">
              <div className="mp-q-meta">
                <span className="mp-q-num">Q{currentQ + 1} / {questions.length}</span>
                <span className="mp-q-topic">{q.topicIcon} {q.topicName}</span>
                {q.class && <span className="mp-q-class">Class {q.class}</span>}
                {q.year && <span className="mp-q-year">📅 {q.year}</span>}
              </div>
              <div className="mp-q-progress-dots">
                {questions.map((_, i) => {
                  const a = answers[questions[i].id]
                  const status = i === currentQ ? 'current'
                    : a === undefined ? 'unattempted'
                    : a === questions[i].correct ? 'correct' : 'wrong'
                  return <div key={i} className={`mp-dot mp-dot-${status}`} />
                })}
              </div>
            </div>

            <div className="mp-q-text">{q.question}</div>

            <div className="mp-options">
              {q.options.map((opt, oi) => {
                const isSelected = ua === oi
                const isAnswered = ua !== undefined
                const isCorrect = oi === q.correct
                const isWrong = isSelected && !isCorrect
                return (
                  <div
                    key={oi}
                    className={`mp-opt ${isSelected ? 'mp-opt-selected' : ''} ${isAnswered && isCorrect ? 'mp-opt-correct' : ''} ${isWrong ? 'mp-opt-wrong' : ''}`}
                    onClick={() => handleAnswer(oi)}
                  >
                    <div className={`mp-opt-letter ${isAnswered && isCorrect ? 'mol-correct' : ''} ${isWrong ? 'mol-wrong' : ''}`}>
                      {isAnswered ? (isCorrect ? '✓' : oi === ua ? '✗' : String.fromCharCode(65 + oi)) : String.fromCharCode(65 + oi)}
                    </div>
                    <span>{opt}</span>
                  </div>
                )
              })}
            </div>

            {ua !== undefined && (
              <div className={`mp-verdict ${ua === q.correct ? 'mp-verdict-c' : 'mp-verdict-w'}`}>
                {ua === q.correct ? '✅ Correct!' : `❌ Wrong! Correct answer: ${String.fromCharCode(65 + q.correct)}`}
                {q.explanation && (
                  <button className="expl-toggle" onClick={() => setShowExpl(!showExpl)}>
                    💡 {showExpl ? 'Hide' : 'Show'} Explanation
                  </button>
                )}
              </div>
            )}
            {showExpl && ua !== undefined && (
              <div className="expl-text mp-expl">{q.explanation}</div>
            )}
          </div>

          {/* Navigation */}
          <div className="mp-nav">
            <button className="btn btn-ghost" onClick={handlePrev} disabled={currentQ === 0}>← Prev</button>
            <div className="mp-nav-center">
              {ua === undefined && (
                <span className="mp-nav-hint">Select an option to answer</span>
              )}
            </div>
            {currentQ === questions.length - 1 ? (
              <button className="btn btn-success mp-submit-btn" onClick={() => setSubmitted(true)}>
                Submit & Get Score ✓
              </button>
            ) : (
              <button className="btn btn-primary" onClick={handleNext}>
                Next →
              </button>
            )}
          </div>
        </div>

        {/* Sidebar Palette */}
        <aside className="mp-sidebar">
          <div className="mp-palette-title">Question Palette</div>
          <div className="mp-palette">
            {questions.map((pq, i) => {
              const a = answers[pq.id]
              const status = i === currentQ ? 'current'
                : a === undefined ? 'unattempted'
                : a === pq.correct ? 'correct' : 'wrong'
              return (
                <button
                  key={i}
                  className={`palette-btn palette-${status}`}
                  onClick={() => { setCurrentQ(i); setShowExpl(false) }}
                >
                  {i + 1}
                </button>
              )
            })}
          </div>
          <div className="mp-palette-legend">
            <div className="mpl-item"><span className="mpl-dot" style={{ background: 'var(--primary)' }} /> Current</div>
            <div className="mpl-item"><span className="mpl-dot" style={{ background: '#2ECC71' }} /> Correct</div>
            <div className="mpl-item"><span className="mpl-dot" style={{ background: '#FF6B6B' }} /> Wrong</div>
            <div className="mpl-item"><span className="mpl-dot" style={{ background: 'var(--bg-hover)' }} /> Skipped</div>
          </div>
          <button className="btn btn-success w-full btn-sm mp-finish-btn" onClick={() => setSubmitted(true)}>
            Finish & Get Score
          </button>
        </aside>
      </div>
    </div>
  )
}

/* ── Score Card ───────────────────────────────── */
function ScoreCard({ questions, answers, subject, subjectId }) {
  const [reviewMode, setReviewMode] = useState(false)
  const [expandedExpl, setExpandedExpl] = useState({})
  const navigate = useNavigate()

  let correct = 0, wrong = 0, unattempted = 0
  questions.forEach(q => {
    const a = answers[q.id]
    if (a === undefined) unattempted++
    else if (a === q.correct) correct++
    else wrong++
  })
  const pct = Math.round((correct / questions.length) * 100)

  const getGrade = () => {
    if (pct >= 80) return { label: 'Excellent! 🏆', color: '#2ECC71' }
    if (pct >= 60) return { label: 'Good! 👍', color: '#F39C12' }
    if (pct >= 40) return { label: 'Keep Practicing 💪', color: '#E67E22' }
    return { label: 'Needs Improvement 📚', color: '#E74C3C' }
  }
  const grade = getGrade()

  return (
    <div className="mp-score-page page-enter">
      <div className="container-sm" style={{ paddingTop: 40, paddingBottom: 60 }}>
        {/* Score Card */}
        <div className="mp-score-card">
          <div className="mp-score-header">
            <div className="mp-score-circle">
              <svg viewBox="0 0 120 120" width="140" height="140">
                <circle cx="60" cy="60" r="50" stroke="var(--border)" strokeWidth="10" fill="none" />
                <circle cx="60" cy="60" r="50" stroke={grade.color} strokeWidth="10" fill="none"
                  strokeDasharray={`${pct * 3.14} 314`}
                  strokeDashoffset="78.5"
                  strokeLinecap="round"
                  style={{ transition: 'stroke-dasharray 1s ease' }}
                />
                <text x="60" y="55" textAnchor="middle" dominantBaseline="middle" fill="white" fontSize="22" fontWeight="900">{pct}%</text>
                <text x="60" y="75" textAnchor="middle" dominantBaseline="middle" fill={grade.color} fontSize="11" fontWeight="700">{grade.label}</text>
              </svg>
            </div>
            <div className="mp-score-info">
              <h2 className="mp-score-title">Practice Set Complete!</h2>
              <p className="mp-score-sub">{subject?.name} · Mixed 25 Questions</p>
              <p style={{ color: grade.color, fontWeight: 700, fontSize: '1.1rem', margin: '0.5rem 0 0' }}>{grade.label}</p>
            </div>
          </div>

          <div className="mp-score-stats">
            <div className="mp-stat-box" style={{ borderColor: 'rgba(46,204,113,0.3)', background: 'rgba(46,204,113,0.08)' }}>
              <span className="mp-stat-num" style={{ color: '#2ECC71' }}>{correct}</span>
              <span className="mp-stat-lbl" style={{ color: '#2ECC71' }}>✓ Correct</span>
            </div>
            <div className="mp-stat-box" style={{ borderColor: 'rgba(255,107,107,0.3)', background: 'rgba(255,107,107,0.08)' }}>
              <span className="mp-stat-num" style={{ color: '#FF6B6B' }}>{wrong}</span>
              <span className="mp-stat-lbl" style={{ color: '#FF6B6B' }}>✗ Wrong</span>
            </div>
            <div className="mp-stat-box" style={{ borderColor: 'rgba(255,217,61,0.3)', background: 'rgba(255,217,61,0.08)' }}>
              <span className="mp-stat-num" style={{ color: '#FFD93D' }}>{unattempted}</span>
              <span className="mp-stat-lbl" style={{ color: '#FFD93D' }}>— Skipped</span>
            </div>
          </div>

          <div className="mp-score-actions">
            <Link to={`/crack-kvs/subject/${subjectId}`} className="btn btn-ghost">← Back to Subject</Link>
            <Link to={`/crack-kvs/subject/${subjectId}/pyq`} className="btn btn-ghost">📅 View PYQs</Link>
            <button className="btn btn-primary" onClick={() => setReviewMode(!reviewMode)}>
              {reviewMode ? '↑ Hide Review' : '📋 Review Answers'}
            </button>
            <button className="btn btn-success" onClick={() => window.location.reload()}>🔄 Try Again</button>
          </div>
        </div>

        {/* Answer Review */}
        {reviewMode && (
          <div className="mp-review-section">
            <h3 className="mp-review-title">📋 Answer Review</h3>
            {questions.map((q, idx) => {
              const ua = answers[q.id]
              const isCorrect = ua === q.correct
              const isSkipped = ua === undefined
              const showE = expandedExpl[q.id]
              return (
                <div
                  key={q.id}
                  className={`mp-review-card ${isSkipped ? 'rv-skipped' : isCorrect ? 'rv-correct' : 'rv-wrong'}`}
                >
                  <div className="mp-review-meta">
                    <span className="mp-q-num">Q{idx + 1}</span>
                    <span className="mp-q-topic">{q.topicIcon} {q.topicName}</span>
                    {q.class && <span className="mp-q-class">Class {q.class}</span>}
                    <span className={`rv-status ${isSkipped ? 'rv-s-skip' : isCorrect ? 'rv-s-correct' : 'rv-s-wrong'}`}>
                      {isSkipped ? '— Skipped' : isCorrect ? '✓ Correct' : '✗ Wrong'}
                    </span>
                  </div>
                  <div className="mp-review-q">{q.question}</div>
                  <div className="mp-review-options">
                    {q.options.map((opt, oi) => {
                      const isUserAns = ua === oi
                      const isOptCorrect = oi === q.correct
                      return (
                        <div
                          key={oi}
                          className={`mp-review-opt ${isOptCorrect ? 'ropt-correct' : ''} ${isUserAns && !isOptCorrect ? 'ropt-wrong' : ''}`}
                        >
                          <span className={`ropt-letter ${isOptCorrect ? 'rl-correct' : ''} ${isUserAns && !isOptCorrect ? 'rl-wrong' : ''}`}>
                            {isOptCorrect ? '✓' : isUserAns ? '✗' : String.fromCharCode(65 + oi)}
                          </span>
                          <span>{opt}</span>
                          {isOptCorrect && <span className="ropt-tag">Correct Answer</span>}
                          {isUserAns && !isOptCorrect && <span className="ropt-tag-wrong">Your Answer</span>}
                        </div>
                      )
                    })}
                  </div>
                  {q.explanation && (
                    <div className="mp-review-expl">
                      <button className="expl-toggle" onClick={() => setExpandedExpl(p => ({ ...p, [q.id]: !p[q.id] }))}>
                        💡 {showE ? 'Hide' : 'Show'} Explanation
                      </button>
                      {showE && <div className="expl-text">{q.explanation}</div>}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
