import { useState, useMemo } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { kvsSubjects } from '../data/kvsData'
import { mathsPYQTopics, mathsNCERTBooks } from '../data/mathsPYQData'
import { evsPYQTopics, evsNCERTBooks } from '../data/evsPYQData'
import { pedagogyPYQTopics, pedagogyReferenceBooks } from '../data/pedagogyPYQData'
import './SubjectPYQPage.css'

const subjectDataMap = {
  maths: { topics: mathsPYQTopics, books: mathsNCERTBooks, booksTitle: 'NCERT Maths Books (Class 1–5)' },
  evs: { topics: evsPYQTopics, books: evsNCERTBooks, booksTitle: 'NCERT Looking Around Books (Class 3–5)' },
  cdp: { topics: pedagogyPYQTopics, books: pedagogyReferenceBooks, booksTitle: 'Reference Books & Documents' },
}

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export default function SubjectPYQPage() {
  const { subjectId } = useParams()
  const navigate = useNavigate()
  const subject = kvsSubjects.find(s => s.id === subjectId)
  const data = subjectDataMap[subjectId] || { topics: [], books: [], booksTitle: 'Reference Books' }

  const [selectedTopic, setSelectedTopic] = useState('all')
  const [answers, setAnswers] = useState({})
  const [expandedExpl, setExpandedExpl] = useState({})
  const [showBooks, setShowBooks] = useState(false)

  const allQuestions = useMemo(() =>
    data.topics.flatMap(t => t.questions.map(q => ({ ...q, topicName: t.name, topicId: t.id }))),
    [data.topics]
  )

  const displayQuestions = useMemo(() => {
    if (selectedTopic === 'all') return allQuestions
    return data.topics.find(t => t.id === selectedTopic)?.questions.map(q => ({
      ...q,
      topicName: data.topics.find(t => t.id === selectedTopic)?.name,
      topicId: selectedTopic,
    })) || []
  }, [selectedTopic, allQuestions, data.topics])

  // Group by year
  const byYear = useMemo(() => {
    const map = {}
    displayQuestions.forEach(q => {
      if (!map[q.year]) map[q.year] = []
      map[q.year].push(q)
    })
    return Object.entries(map).sort((a, b) => b[0] - a[0])
  }, [displayQuestions])

  const attempted = Object.keys(answers).filter(id => displayQuestions.some(q => q.id === id)).length
  const correct = displayQuestions.filter(q => answers[q.id] === q.correct).length
  const totalQ = displayQuestions.length

  const handleAnswer = (qId, idx) => {
    if (answers[qId] !== undefined) return
    setAnswers(prev => ({ ...prev, [qId]: idx }))
  }

  if (!subject) {
    return (
      <div className="pyq-page page-enter" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '4rem', marginBottom: 16 }}>🔍</div>
          <h2>Subject not found</h2>
          <Link to="/crack-kvs" className="btn btn-primary" style={{ marginTop: 16 }}>Back to KVS</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="pyq-full-page page-enter">
      {/* Header */}
      <div className="pyq-full-header" style={{ background: subject.gradient }}>
        <div className="container">
          <div className="kvs-breadcrumb" style={{ color: 'rgba(255,255,255,0.8)' }}>
            <Link to="/" style={{ color: 'rgba(255,255,255,0.8)' }}>🏠 crack-xm</Link>
            <span>›</span>
            <Link to="/crack-kvs" style={{ color: 'rgba(255,255,255,0.8)' }}>Crack-KVS</Link>
            <span>›</span>
            <Link to={`/crack-kvs/subject/${subjectId}`} style={{ color: 'rgba(255,255,255,0.8)' }}>{subject.shortName}</Link>
            <span>›</span>
            <span style={{ color: 'white' }}>Previous Year Questions</span>
          </div>
          <div className="pyq-full-hero">
            <div>
              <div className="pyq-full-icon">{subject.icon}</div>
              <h1 className="pyq-full-title">Previous Year Questions</h1>
              <p className="pyq-full-sub">{subject.name} · Topic-wise · Year-wise · Interactive MCQs</p>
            </div>
            <div className="pyq-score-box">
              <div className="pyq-score-label">Live Score</div>
              <div className="pyq-score-val">{correct}<span>/{attempted}</span></div>
              <div className="pyq-score-pct">{attempted > 0 ? Math.round((correct / attempted) * 100) : 0}% correct</div>
            </div>
          </div>
          <div className="pyq-full-actions">
            <button
              className="btn-pyq-action btn-books"
              onClick={() => setShowBooks(!showBooks)}
            >
              📖 {showBooks ? 'Hide' : 'Show'} {data.booksTitle}
            </button>
            <Link
              to={`/crack-kvs/subject/${subjectId}/mixed`}
              className="btn-pyq-action btn-mixed"
            >
              🎯 Mixed Practice Set (25 Qs)
            </Link>
          </div>
        </div>
      </div>

      {/* Books Panel */}
      {showBooks && (
        <div className="pyq-books-panel">
          <div className="container">
            <h3 className="pyq-books-title">📚 {data.booksTitle}</h3>
            <div className="pyq-books-grid">
              {data.books.map((book, i) => (
                <div key={i} className="pyq-book-card">
                  <div className="pyq-book-badge" style={{ background: book.color }}>
                    {book.class ? `Class ${book.class}` : '📄'}
                  </div>
                  <div className="pyq-book-icon" style={{ color: book.color }}>📘</div>
                  <h4 className="pyq-book-name">{book.title}</h4>
                  <p className="pyq-book-sub">{book.subtitle}</p>
                  <div className="pyq-book-chapters">
                    {book.chapters.slice(0, 3).map((ch, ci) => (
                      <div key={ci} className="pyq-chapter-item">
                        <span style={{ color: book.color }}>▸</span> {ch}
                      </div>
                    ))}
                    {book.chapters.length > 3 && (
                      <div className="pyq-chapter-more">+{book.chapters.length - 3} more chapters</div>
                    )}
                  </div>
                  <div className="pyq-book-btns">
                    <a href={book.downloadUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm" style={{ flex: 1 }}>
                      📥 Download
                    </a>
                    <a href={book.url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm" style={{ flex: 1 }}>
                      🔗 View
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Main Layout */}
      <div className="pyq-layout container">
        {/* Sidebar */}
        <aside className="pyq-sidebar">
          <div className="pyq-sidebar-title">Topics</div>
          <button
            className={`pyq-topic-btn ${selectedTopic === 'all' ? 'active' : ''}`}
            onClick={() => setSelectedTopic('all')}
          >
            <span className="pyq-topic-icon">📋</span>
            <span className="pyq-topic-name">All Topics</span>
            <span className="pyq-topic-count">{allQuestions.length}</span>
          </button>
          {data.topics.map(t => {
            const tc = t.questions.filter(q => answers[q.id] === q.correct).length
            const ta = t.questions.filter(q => answers[q.id] !== undefined).length
            return (
              <button
                key={t.id}
                className={`pyq-topic-btn ${selectedTopic === t.id ? 'active' : ''}`}
                onClick={() => setSelectedTopic(t.id)}
              >
                <span className="pyq-topic-icon">{t.icon}</span>
                <div className="pyq-topic-info">
                  <span className="pyq-topic-name">{t.name}</span>
                  {ta > 0 && <span className="pyq-topic-progress">{tc}/{ta} correct</span>}
                </div>
                <span className="pyq-topic-count">{t.questions.length}</span>
              </button>
            )
          })}
          <div className="pyq-sidebar-divider" />
          <div className="pyq-sidebar-stats">
            <div className="pyq-stat">
              <span className="pyq-stat-val" style={{ color: '#6C63FF' }}>{totalQ}</span>
              <span className="pyq-stat-label">Questions</span>
            </div>
            <div className="pyq-stat">
              <span className="pyq-stat-val" style={{ color: '#2ECC71' }}>{correct}</span>
              <span className="pyq-stat-label">Correct</span>
            </div>
            <div className="pyq-stat">
              <span className="pyq-stat-val" style={{ color: '#FFD93D' }}>{attempted}</span>
              <span className="pyq-stat-label">Attempted</span>
            </div>
          </div>
        </aside>

        {/* Questions Area */}
        <main className="pyq-main-area">
          {selectedTopic !== 'all' && (
            <div className="pyq-topic-header">
              <div className="pyq-topic-hero-icon">{data.topics.find(t => t.id === selectedTopic)?.icon}</div>
              <div>
                <h2 className="pyq-topic-hero-title">{data.topics.find(t => t.id === selectedTopic)?.name}</h2>
                <p className="pyq-topic-hero-desc">{data.topics.find(t => t.id === selectedTopic)?.description}</p>
              </div>
            </div>
          )}

          {byYear.length === 0 ? (
            <div className="pyq-empty-state">
              <div style={{ fontSize: '3rem' }}>🔍</div>
              <h3>No questions found</h3>
              <p>Select a different topic.</p>
            </div>
          ) : (
            byYear.map(([year, questions]) => (
              <div key={year} className="pyq-year-group">
                <div className="pyq-year-header">
                  <div className="pyq-year-badge">📅 {year}</div>
                  <div className="pyq-year-line" />
                  <div className="pyq-year-count">{questions.length} questions</div>
                </div>
                <div className="pyq-questions-list">
                  {questions.map((q, qi) => {
                    const ua = answers[q.id]
                    const isAnswered = ua !== undefined
                    const isCorrect = ua === q.correct
                    const showExpl = expandedExpl[q.id]
                    return (
                      <div
                        key={q.id}
                        className={`pyq-q-card ${isAnswered ? (isCorrect ? 'pyq-q-correct' : 'pyq-q-wrong') : ''}`}
                      >
                        <div className="pyq-q-meta">
                          <span className="pyq-q-num">Q{qi + 1}</span>
                          {q.class && <span className="pyq-q-class">Class {q.class}</span>}
                          {selectedTopic === 'all' && <span className="pyq-q-topic-tag">{q.topicName}</span>}
                          {isAnswered && (
                            <span className={`pyq-q-verdict ${isCorrect ? 'verdict-c' : 'verdict-w'}`}>
                              {isCorrect ? '✓ Correct' : '✗ Wrong'}
                            </span>
                          )}
                        </div>
                        <div className="pyq-q-text">{q.question}</div>
                        <div className="pyq-q-options">
                          {q.options.map((opt, oi) => {
                            const isSelected = ua === oi
                            const isOptCorrect = oi === q.correct
                            const isOptWrong = isSelected && !isOptCorrect
                            return (
                              <div
                                key={oi}
                                className={`pyq-q-opt ${isSelected ? 'opt-selected' : ''} ${isAnswered && isOptCorrect ? 'opt-correct' : ''} ${isOptWrong ? 'opt-wrong' : ''}`}
                                onClick={() => handleAnswer(q.id, oi)}
                              >
                                <div className={`opt-letter ${isAnswered && isOptCorrect ? 'ol-correct' : ''} ${isOptWrong ? 'ol-wrong' : ''}`}>
                                  {isAnswered ? (isOptCorrect ? '✓' : isSelected ? '✗' : String.fromCharCode(65 + oi)) : String.fromCharCode(65 + oi)}
                                </div>
                                <span>{opt}</span>
                              </div>
                            )
                          })}
                        </div>
                        {isAnswered && q.explanation && (
                          <div className="pyq-q-expl">
                            <button
                              className="expl-toggle"
                              onClick={() => setExpandedExpl(p => ({ ...p, [q.id]: !p[q.id] }))}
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
              </div>
            ))
          )}
        </main>
      </div>
    </div>
  )
}
