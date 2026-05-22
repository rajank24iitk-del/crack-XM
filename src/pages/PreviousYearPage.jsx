import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { previousYearQuestions } from '../data/questions'
import './PreviousYearPage.css'

const years = ['All', '2023', '2022']
const subjects = ['All', 'CDP', 'Mathematics', 'EVS', 'English', 'GK']

export default function PreviousYearPage() {
  const navigate = useNavigate()
  const [yearFilter, setYearFilter] = useState('All')
  const [subjectFilter, setSubjectFilter] = useState('All')
  const [answers, setAnswers] = useState({})
  const [expandedExpl, setExpandedExpl] = useState({})

  const filtered = previousYearQuestions.filter(q => {
    const yearOk = yearFilter === 'All' || q.year === yearFilter
    const subjectOk = subjectFilter === 'All' || q.subject === subjectFilter
    return yearOk && subjectOk
  })

  const attempted = Object.keys(answers).filter(id => filtered.some(q => q.id === id)).length
  const correct = filtered.filter(q => answers[q.id] === q.correct).length

  return (
    <div className="pyq-page page-enter">
      <div className="pyq-header">
        <div className="container">
          <div className="kvs-breadcrumb">
            <Link to="/">🏠 crack-xm</Link>
            <span>›</span>
            <Link to="/crack-kvs">Crack-KVS</Link>
            <span>›</span>
            <span>Previous Year Papers</span>
          </div>
          <div className="pyq-header-content">
            <div>
              <h1 className="section-title">📅 Previous Year <span className="gradient-text">Papers</span></h1>
              <p className="section-subtitle">Practice with actual KVS PRT questions from previous examinations.</p>
            </div>
            <div className="pyq-live-score">
              <div className="pls-label">Live Score</div>
              <div className="pls-score">{correct} / {filtered.length}</div>
              <div className="pls-pct">{filtered.length > 0 ? Math.round((correct / filtered.length) * 100) : 0}% Correct</div>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        {/* Filters */}
        <div className="pyq-filters">
          <div className="filter-group">
            <label className="filter-label">📅 Year</label>
            <div className="filter-buttons">
              {years.map(y => (
                <button
                  key={y}
                  className={`filter-btn ${yearFilter === y ? 'active' : ''}`}
                  onClick={() => setYearFilter(y)}
                >
                  {y}
                </button>
              ))}
            </div>
          </div>
          <div className="filter-group">
            <label className="filter-label">📚 Subject</label>
            <div className="filter-buttons">
              {subjects.map(s => (
                <button
                  key={s}
                  className={`filter-btn ${subjectFilter === s ? 'active' : ''}`}
                  onClick={() => setSubjectFilter(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="pyq-count">Showing {filtered.length} questions</div>

        {/* Questions */}
        <div className="pyq-list">
          {filtered.map((q, idx) => {
            const ua = answers[q.id]
            const isAnswered = ua !== undefined
            const isCorrect = ua === q.correct
            const showExpl = expandedExpl[q.id]

            return (
              <div key={q.id} className={`pyq-card card ${isAnswered ? (isCorrect ? 'pyq-correct' : 'pyq-wrong') : ''}`}>
                <div className="pyq-card-meta">
                  <div className="pyq-meta-left">
                    <span className="badge badge-primary">Q{idx + 1}</span>
                    <span className="badge" style={{ background: 'var(--bg-glass)', color: 'var(--text-secondary)', border: '1px solid var(--border)' }}>
                      {q.subject}
                    </span>
                    <span className="badge badge-warning">{q.year}</span>
                    <span className="tag" style={{ fontSize: '0.7rem' }}>{q.examType}</span>
                  </div>
                  {isAnswered && (
                    <div className={isCorrect ? 'pyq-result-badge correct' : 'pyq-result-badge wrong'}>
                      {isCorrect ? '✓ Correct' : '✗ Wrong'}
                    </div>
                  )}
                </div>

                <div className="pyq-question">{q.question}</div>

                <div className="pyq-options">
                  {q.options.map((opt, i) => {
                    const isSelected = ua === i
                    const isOptCorrect = i === q.correct
                    const isOptWrong = isSelected && !isOptCorrect

                    return (
                      <div
                        key={i}
                        className={`pyq-option ${isSelected ? 'selected' : ''} ${isAnswered && isOptCorrect ? 'correct' : ''} ${isOptWrong ? 'wrong' : ''}`}
                        onClick={() => !isAnswered && setAnswers({ ...answers, [q.id]: i })}
                      >
                        <div className={`pyq-opt-letter ${isAnswered && isOptCorrect ? 'l-correct' : ''} ${isOptWrong ? 'l-wrong' : ''}`}>
                          {isAnswered ? (isOptCorrect ? '✓' : isSelected ? '✗' : String.fromCharCode(65 + i)) : String.fromCharCode(65 + i)}
                        </div>
                        <span>{opt}</span>
                      </div>
                    )
                  })}
                </div>

                {isAnswered && q.explanation && (
                  <div className="pyq-expl-zone">
                    <button
                      className="expl-toggle"
                      onClick={() => setExpandedExpl({ ...expandedExpl, [q.id]: !showExpl })}
                    >
                      💡 {showExpl ? 'Hide' : 'Show'} Explanation
                    </button>
                    {showExpl && <div className="expl-text">{q.explanation}</div>}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {filtered.length === 0 && (
          <div className="pyq-empty">
            <div style={{ fontSize: '3rem', marginBottom: 16 }}>🔍</div>
            <h3>No questions found</h3>
            <p>Try changing your filter selection.</p>
          </div>
        )}
      </div>
    </div>
  )
}
