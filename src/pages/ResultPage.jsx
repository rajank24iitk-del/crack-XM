import { useLocation, Link, useNavigate } from 'react-router-dom'
import './ResultPage.css'

export default function ResultPage() {
  const { state } = useLocation()
  const navigate = useNavigate()

  if (!state) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', flexDirection: 'column', gap: 16 }}>
        <div style={{ fontSize: '4rem' }}>❌</div>
        <h2>No result data found</h2>
        <Link to="/crack-kvs/test-me" className="btn btn-primary">Go to Tests</Link>
      </div>
    )
  }

  const { test, answers, correct, incorrect, unattempted, total, score, maxScore, percentage, timeTaken, autoSubmit } = state
  const questions = test.questions

  const formatTime = (secs) => {
    const h = Math.floor(secs / 3600)
    const m = Math.floor((secs % 3600) / 60)
    const s = secs % 60
    if (h > 0) return `${h}h ${m}m ${s}s`
    return `${m}m ${s}s`
  }

  const getGrade = () => {
    if (percentage >= 90) return { grade: 'A+', label: 'Excellent!', color: '#2ECC71' }
    if (percentage >= 75) return { grade: 'A', label: 'Very Good!', color: '#4ECDC4' }
    if (percentage >= 60) return { grade: 'B', label: 'Good', color: '#6C63FF' }
    if (percentage >= 45) return { grade: 'C', label: 'Average', color: '#FFD93D' }
    return { grade: 'D', label: 'Needs Improvement', color: '#FF6B6B' }
  }

  const gradeInfo = getGrade()

  return (
    <div className="result-page page-enter">
      <div className="result-header">
        <div className="container">
          <div className="result-breadcrumb">
            <Link to="/">🏠 crack-xm</Link>
            <span>›</span>
            <Link to="/crack-kvs">Crack-KVS</Link>
            <span>›</span>
            <Link to="/crack-kvs/test-me">Test-ME</Link>
            <span>›</span>
            <span>Result</span>
          </div>
          {autoSubmit && (
            <div className="auto-submit-notice">
              ⏱️ Time's up! Your test was auto-submitted.
            </div>
          )}
        </div>
      </div>

      <div className="container">
        {/* Score Card */}
        <div className="score-hero card">
          <div className="score-grade" style={{ color: gradeInfo.color }}>
            {gradeInfo.grade}
          </div>
          <div className="score-label" style={{ color: gradeInfo.color }}>{gradeInfo.label}</div>
          <div className="score-ring-big">
            <svg viewBox="0 0 160 160" width="160">
              <circle cx="80" cy="80" r="66" stroke="var(--border)" strokeWidth="12" fill="none" />
              <circle cx="80" cy="80" r="66"
                stroke={gradeInfo.color}
                strokeWidth="12"
                fill="none"
                strokeDasharray={`${percentage * 4.147} ${414.7}`}
                strokeDashoffset="103.7"
                strokeLinecap="round"
                style={{ transition: 'stroke-dasharray 1.5s ease' }}
              />
              <text x="50%" y="44%" dominantBaseline="middle" textAnchor="middle" fill="white" fontSize="28" fontWeight="800">{percentage}%</text>
              <text x="50%" y="60%" dominantBaseline="middle" textAnchor="middle" fill="var(--text-secondary)" fontSize="12">Score</text>
            </svg>
          </div>
          <div className="score-numbers">
            <div className="score-num-item">
              <span className="sni-val">{score}</span>
              <span className="sni-label">Your Score</span>
            </div>
            <div className="score-num-sep" />
            <div className="score-num-item">
              <span className="sni-val">{maxScore}</span>
              <span className="sni-label">Max Score</span>
            </div>
          </div>
          <div className="score-test-name">{test.title}</div>
        </div>

        {/* Stats Grid */}
        <div className="result-stats-grid">
          {[
            { icon: '✅', label: 'Correct', value: correct, color: '#2ECC71', bg: 'rgba(46,204,113,0.1)' },
            { icon: '❌', label: 'Incorrect', value: incorrect, color: '#FF6B6B', bg: 'rgba(255,107,107,0.1)' },
            { icon: '⏭️', label: 'Unattempted', value: unattempted, color: '#FFD93D', bg: 'rgba(255,217,61,0.1)' },
            { icon: '⏱️', label: 'Time Taken', value: formatTime(timeTaken), color: '#6C63FF', bg: 'rgba(108,99,255,0.1)' },
            { icon: '🎯', label: 'Accuracy', value: `${attempted => Math.round((correct / (correct + incorrect || 1)) * 100)}%`.replace('attempted =>', '').replace('=>', '').trim(), color: '#4ECDC4', bg: 'rgba(78,205,196,0.1)' },
            { icon: '📊', label: 'Total Qs', value: total, color: 'var(--text-secondary)', bg: 'var(--bg-glass)' },
          ].map((s, i) => (
            <div key={i} className="result-stat-card" style={{ background: s.bg }}>
              <span className="rsc-icon">{s.icon}</span>
              <div className="rsc-value" style={{ color: s.color }}>{typeof s.value === 'number' && i !== 4 ? s.value : (i === 4 ? `${Math.round((correct / Math.max(correct + incorrect, 1)) * 100)}%` : s.value)}</div>
              <div className="rsc-label">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Answer Review */}
        <section className="answers-section">
          <h2 className="section-title" style={{ fontSize: '1.5rem' }}>📝 Answer Review</h2>
          <div className="answers-list">
            {questions.map((q, idx) => {
              const userAnswer = answers[q.id]
              const isCorrect = userAnswer === q.correct
              const isUnattempted = userAnswer === undefined

              return (
                <div key={q.id} className={`answer-card ${isCorrect ? 'correct' : isUnattempted ? 'unattempted' : 'incorrect'}`}>
                  <div className="answer-card-header">
                    <div className="answer-q-num">
                      <span className={`answer-status-icon ${isCorrect ? 'icon-correct' : isUnattempted ? 'icon-skip' : 'icon-wrong'}`}>
                        {isCorrect ? '✓' : isUnattempted ? '–' : '✗'}
                      </span>
                      <span className="answer-q-label">Q{idx + 1}</span>
                      <span className="badge" style={{ fontSize: '0.7rem', padding: '2px 8px' }}>{q.subject}</span>
                    </div>
                    <div className="answer-mark">
                      {isCorrect ? '+1' : isUnattempted ? '0' : '0'}
                    </div>
                  </div>
                  <div className="answer-question">{q.question}</div>
                  <div className="answer-options">
                    {q.options.map((opt, i) => (
                      <div key={i} className={`ao-item ${i === q.correct ? 'ao-correct' : ''} ${i === userAnswer && !isCorrect ? 'ao-wrong' : ''}`}>
                        <span className="ao-letter">{String.fromCharCode(65 + i)}</span>
                        <span>{opt}</span>
                        {i === q.correct && <span className="ao-tag ao-tag-correct">✓ Correct</span>}
                        {i === userAnswer && !isCorrect && <span className="ao-tag ao-tag-wrong">Your Answer</span>}
                      </div>
                    ))}
                  </div>
                  {q.explanation && (
                    <div className="answer-explanation">
                      <span>💡</span> {q.explanation}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </section>

        {/* Action Buttons */}
        <div className="result-actions">
          <Link to="/crack-kvs/test-me" className="btn btn-ghost">
            ← Back to Tests
          </Link>
          <Link to="/crack-kvs" className="btn btn-ghost">
            🏠 KVS Dashboard
          </Link>
          <button onClick={() => window.location.reload()} className="btn btn-primary">
            🔄 Retake Test
          </button>
        </div>
      </div>
    </div>
  )
}
