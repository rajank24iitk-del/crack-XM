import { useParams, Link, useNavigate } from 'react-router-dom'
import { kvsSubjects } from '../data/kvsData'
import { mockTests } from '../data/questions'
import { evsNCERTBooks } from '../data/evsPYQData'
import { pedagogyReferenceBooks } from '../data/pedagogyPYQData'
import './SubjectPage.css'

const practiceTopics = {
  maths: [
    { id: 'numbers-cls1', topic: 'Numbers (Class 1)', class: 1, questions: 25 },
    { id: 'addition-cls1', topic: 'Addition & Subtraction (Class 1)', class: 1, questions: 25 },
    { id: 'shapes-cls1', topic: 'Shapes & Space (Class 1)', class: 1, questions: 25 },
    { id: 'numbers-cls2', topic: 'Place Value & Numbers (Class 2)', class: 2, questions: 25 },
    { id: 'operations-cls2', topic: 'Operations (Class 2)', class: 2, questions: 25 },
    { id: 'money-cls2', topic: 'Money & Time (Class 2)', class: 2, questions: 25 },
    { id: 'multiplication-cls3', topic: 'Multiplication & Division (Class 3)', class: 3, questions: 25 },
    { id: 'fractions-cls3', topic: 'Fractions (Class 3)', class: 3, questions: 25 },
    { id: 'measurement-cls3', topic: 'Measurement (Class 3)', class: 3, questions: 25 },
    { id: 'factors-cls4', topic: 'Factors & Multiples (Class 4)', class: 4, questions: 25 },
    { id: 'geometry-cls4', topic: 'Geometry - Area & Perimeter (Class 4)', class: 4, questions: 25 },
    { id: 'fractions-decimals-cls4', topic: 'Fractions & Decimals (Class 4)', class: 4, questions: 25 },
    { id: 'decimals-cls5', topic: 'Decimals & Percentages (Class 5)', class: 5, questions: 25 },
    { id: 'ratio-cls5', topic: 'Ratio & Proportion (Class 5)', class: 5, questions: 25 },
    { id: 'data-cls5', topic: 'Data Handling (Class 5)', class: 5, questions: 25 },
    { id: 'pedagogy-maths', topic: 'Pedagogy of Mathematics', class: null, questions: 25 },
  ],
  cdp: [
    { id: 'piaget', topic: 'Piaget\'s Theory of Development', questions: 25 },
    { id: 'vygotsky', topic: 'Vygotsky & Sociocultural Theory', questions: 25 },
    { id: 'kohlberg', topic: 'Kohlberg\'s Moral Development', questions: 25 },
    { id: 'learning-theories', topic: 'Learning Theories (Behaviorism, Constructivism)', questions: 25 },
    { id: 'inclusive-edu', topic: 'Inclusive Education & CWSN', questions: 25 },
    { id: 'assessment', topic: 'Assessment & CCE', questions: 25 },
    { id: 'ncf-nep', topic: 'NCF 2005 & NEP 2020', questions: 25 },
    { id: 'rte', topic: 'RTE Act 2009', questions: 25 },
    { id: 'motivation', topic: 'Motivation & Intelligence', questions: 25 },
    { id: 'language-dev', topic: 'Language Development', questions: 25 },
  ],
  english: [
    { id: 'grammar', topic: 'Grammar & Usage', questions: 25 },
    { id: 'comprehension', topic: 'Reading Comprehension', questions: 25 },
    { id: 'vocabulary', topic: 'Vocabulary & Word Power', questions: 25 },
    { id: 'pedagogy-eng', topic: 'Pedagogy of English', questions: 25 },
    { id: 'literature', topic: 'English Literature', questions: 25 },
  ],
  hindi: [
    { id: 'vyakaran', topic: 'हिंदी व्याकरण', questions: 25 },
    { id: 'comprehension-h', topic: 'पठन बोध', questions: 25 },
    { id: 'sahitya', topic: 'हिंदी साहित्य', questions: 25 },
    { id: 'pedagogy-h', topic: 'हिंदी शिक्षण शास्त्र', questions: 25 },
  ],
  evs: [
    { id: 'plants-animals', topic: 'Plants & Animals', questions: 25 },
    { id: 'water-air', topic: 'Water, Air & Weather', questions: 25 },
    { id: 'food-nutrition', topic: 'Food & Nutrition', questions: 25 },
    { id: 'family-society', topic: 'Family, Society & Transport', questions: 25 },
    { id: 'environment', topic: 'Environment & Conservation', questions: 25 },
    { id: 'pedagogy-evs', topic: 'Pedagogy of EVS', questions: 25 },
  ],
  gk: [
    { id: 'history', topic: 'History of India', questions: 25 },
    { id: 'geography', topic: 'Geography', questions: 25 },
    { id: 'polity', topic: 'Indian Polity & Constitution', questions: 25 },
    { id: 'current-affairs', topic: 'Current Affairs 2024-25', questions: 25 },
    { id: 'education', topic: 'Education Policies & KVS', questions: 25 },
  ],
  reasoning: [
    { id: 'series', topic: 'Number & Letter Series', questions: 25 },
    { id: 'analogy', topic: 'Analogy & Classification', questions: 25 },
    { id: 'coding', topic: 'Coding-Decoding', questions: 25 },
    { id: 'relations', topic: 'Blood Relations & Direction', questions: 25 },
    { id: 'puzzles', topic: 'Puzzles & Data Interpretation', questions: 25 },
  ]
}

const ncertMathsBooks = [
  {
    class: 1,
    title: 'Joyful Mathematics',
    subtitle: 'Class 1 - NEP 2020 aligned',
    url: 'https://ncert.nic.in/textbook.php?aemh1=0-13',
    downloadUrl: 'https://ncert.nic.in/textbook/pdf/aemh1dd.pdf',
    color: '#6C63FF',
    chapters: ['Shapes Around Us', 'Numbers from 1 to 9', 'Addition', 'Subtraction', 'Numbers from 10 to 20', 'Fun with 1 to 9 and 0']
  },
  {
    class: 2,
    title: 'Math-Magic',
    subtitle: 'Class 2',
    url: 'https://ncert.nic.in/textbook.php?bemh1=0-13',
    downloadUrl: 'https://ncert.nic.in/textbook/pdf/iemh2dd.pdf',
    color: '#FF6B6B',
    chapters: ['What is Long, What is Round?', 'Counting in Groups', 'How Much Can You Carry?', 'Counting in Tens', 'Patterns', 'Footprints']
  },
  {
    class: 3,
    title: 'Math-Magic',
    subtitle: 'Class 3',
    url: 'https://ncert.nic.in/textbook.php?cemh1=0-13',
    downloadUrl: 'https://ncert.nic.in/textbook/pdf/iemh3dd.pdf',
    color: '#4ECDC4',
    chapters: ['Where to Look From?', 'Fun with Numbers', 'Give and Take', 'Long and Short', 'Shapes and Designs', 'Fun with Give and Take']
  },
  {
    class: 4,
    title: 'Math-Magic',
    subtitle: 'Class 4',
    url: 'https://ncert.nic.in/textbook.php?demh1=0-13',
    downloadUrl: 'https://ncert.nic.in/textbook/pdf/iemh4dd.pdf',
    color: '#2ECC71',
    chapters: ['Building with Bricks', 'Long and Short', 'A Trip to Bhopal', 'Tick-Tick-Tick', 'The Way the World Looks', 'The Junk Seller']
  },
  {
    class: 5,
    title: 'Math-Magic',
    subtitle: 'Class 5',
    url: 'https://ncert.nic.in/textbook.php?eemh1=0-13',
    downloadUrl: 'https://ncert.nic.in/textbook/pdf/iemh5dd.pdf',
    color: '#9B59B6',
    chapters: ['The Fish Tale', 'Shapes and Angles', 'How Many Squares?', 'Parts and Wholes', 'Does it Look the Same?', 'Be My Multiple, I\'ll be Your Factor']
  }
]

export default function SubjectPage() {
  const { subjectId } = useParams()
  const navigate = useNavigate()
  const subject = kvsSubjects.find(s => s.id === subjectId)
  const topics = practiceTopics[subjectId] || []

  if (!subject) {
    return (
      <div className="page-enter" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '4rem', marginBottom: 16 }}>🔍</div>
          <h2>Subject not found</h2>
          <Link to="/crack-kvs" className="btn btn-primary" style={{ marginTop: 16 }}>Back to KVS</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="subject-page page-enter">
      {/* Header */}
      <header className="subject-header" style={{ background: subject.gradient }}>
        <div className="container">
          <div className="subject-breadcrumb">
            <Link to="/">🏠 crack-xm</Link>
            <span>›</span>
            <Link to="/crack-kvs">Crack-KVS</Link>
            <span>›</span>
            <span>{subject.name}</span>
          </div>
          <div className="subject-header-content">
            <div className="subject-hero-icon">{subject.icon}</div>
            <div>
              <h1 className="subject-hero-title">{subject.name}</h1>
              <p className="subject-hero-sub">{subject.description}</p>
              <div className="subject-hero-tags">
                <span className="badge" style={{ background: 'rgba(255,255,255,0.2)', color: 'white' }}>
                  {subject.questionCount} Questions in Exam
                </span>
                <span className="badge" style={{ background: 'rgba(255,255,255,0.2)', color: 'white' }}>
                  {subject.weightage}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="subject-main">
        <div className="container">

          {/* Topics Grid */}
          <section className="subject-section">
            <div className="section-label">📚 Practice Sets</div>
            <h2 className="kvs-section-title">Topic-wise Practice (25 MCQs each)</h2>
            <div className="topics-grid">
              {topics.map((topic, i) => (
                <Link
                  key={topic.id}
                  to={`/crack-kvs/practice/${subjectId}/${topic.id}`}
                  className="topic-card-link"
                >
                  <div className="topic-card" style={{ animationDelay: `${i * 0.05}s` }}>
                    <div className="topic-num">{String(i + 1).padStart(2, '0')}</div>
                    <div className="topic-info">
                      <div className="topic-name">{topic.topic}</div>
                      {topic.class && (
                        <div className="topic-class">Class {topic.class} NCERT</div>
                      )}
                    </div>
                    <div className="topic-questions">{topic.questions} Q</div>
                    <div className="topic-arrow" style={{ background: subject.gradient }}>→</div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* NCERT Books (Maths) */}
          {subjectId === 'maths' && (
            <section className="subject-section">
              <div className="section-label">📖 NCERT Textbooks</div>
              <h2 className="kvs-section-title">Download NCERT Maths Books (Class 1–5)</h2>
              <div className="ncert-books-grid">
                {ncertMathsBooks.map((book) => (
                  <NCERTBookCard key={book.class} book={book} />
                ))}
              </div>
            </section>
          )}

          {/* NCERT Books (EVS) */}
          {subjectId === 'evs' && (
            <section className="subject-section">
              <div className="section-label">📖 NCERT Textbooks</div>
              <h2 className="kvs-section-title">Download NCERT EVS Books — Looking Around (Class 3–5)</h2>
              <div className="ncert-books-grid">
                {evsNCERTBooks.map((book) => (
                  <NCERTBookCard key={book.class} book={book} />
                ))}
              </div>
            </section>
          )}

          {/* Reference Books (CDP / Pedagogy) */}
          {subjectId === 'cdp' && (
            <section className="subject-section">
              <div className="section-label">📖 Reference Documents</div>
              <h2 className="kvs-section-title">Key Documents for Pedagogy Preparation</h2>
              <div className="ncert-books-grid">
                {pedagogyReferenceBooks.map((book, i) => (
                  <NCERTBookCard key={i} book={book} />
                ))}
              </div>
            </section>
          )}

          {/* PYQ + Mixed Practice Banner (Maths, EVS, CDP) */}
          {['maths', 'evs', 'cdp'].includes(subjectId) && (
            <section className="subject-section">
              <div className="section-label">📅 Previous Year Questions</div>
              <h2 className="kvs-section-title">PYQ Bank — Topic-wise, Year-wise</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
                <Link
                  to={`/crack-kvs/subject/${subjectId}/pyq`}
                  style={{ textDecoration: 'none' }}
                >
                  <div className="quick-test-banner" style={{ background: `linear-gradient(135deg, ${subject.color}22, ${subject.color}11)`, border: `1px solid ${subject.color}44`, cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <h3 style={{ margin: '0 0 0.3rem' }}>📅 Previous Year Questions</h3>
                      <p style={{ margin: 0, fontSize: '0.85rem' }}>Topic-wise · Year-wise · Instant Feedback · Live Score</p>
                    </div>
                    <span className="btn btn-primary" style={{ whiteSpace: 'nowrap' }}>Browse PYQs →</span>
                  </div>
                </Link>
                <Link
                  to={`/crack-kvs/subject/${subjectId}/mixed`}
                  style={{ textDecoration: 'none' }}
                >
                  <div className="quick-test-banner" style={{ background: `linear-gradient(135deg, #2ecc7122, #2ecc7111)`, border: '1px solid rgba(46,204,113,0.35)', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <h3 style={{ margin: '0 0 0.3rem' }}>🎯 Mixed Practice Set</h3>
                      <p style={{ margin: 0, fontSize: '0.85rem' }}>25 Questions · All Topics Mixed · Submit → Full Score</p>
                    </div>
                    <span className="btn btn-success" style={{ whiteSpace: 'nowrap' }}>Start Now →</span>
                  </div>
                </Link>
              </div>
            </section>
          )}

          {/* Subject Quick Test */}
          <section className="subject-section">
            <div className="quick-test-banner" style={{ background: `linear-gradient(135deg, ${subject.color}22, ${subject.color}11)`, border: `1px solid ${subject.color}33` }}>
              <div>
                <h3>Quick Test: {subject.name}</h3>
                <p>Take a full 30-question timed test on {subject.name}</p>
              </div>
              <button
                className="btn btn-primary"
                onClick={() => navigate('/crack-kvs/test-me')}
              >
                Start Test →
              </button>
            </div>
          </section>

        </div>
      </main>
    </div>
  )
}

function NCERTBookCard({ book }) {
  return (
    <div className="ncert-book-card card">
      <div className="ncert-class-badge" style={{ background: book.color }}>Class {book.class}</div>
      <div className="ncert-book-icon" style={{ color: book.color }}>📘</div>
      <h3 className="ncert-book-title">{book.title}</h3>
      <p className="ncert-book-sub">{book.subtitle}</p>
      <div className="ncert-chapters">
        {book.chapters.slice(0, 4).map((ch, i) => (
          <div key={i} className="ncert-chapter">
            <span style={{ color: book.color }}>▸</span> {ch}
          </div>
        ))}
        {book.chapters.length > 4 && (
          <div className="ncert-chapter" style={{ color: 'var(--text-muted)' }}>
            + {book.chapters.length - 4} more chapters
          </div>
        )}
      </div>
      <div className="ncert-actions">
        <a href={book.downloadUrl} target="_blank" rel="noopener noreferrer"
          className="btn btn-primary btn-sm" style={{ flex: 1 }}>
          📥 Download PDF
        </a>
        <a href={book.url} target="_blank" rel="noopener noreferrer"
          className="btn btn-ghost btn-sm" style={{ flex: 1 }}>
          🔗 NCERT.nic.in
        </a>
      </div>
    </div>
  )
}
