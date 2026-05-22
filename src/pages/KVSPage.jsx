import { Link } from 'react-router-dom'
import { kvsSubjects, kvsExamPattern, kvsOfficialLinks } from '../data/kvsData'
import './KVSPage.css'

export default function KVSPage() {
  return (
    <div className="kvs-page page-enter">
      <KVSHeader />
      <main className="kvs-main">
        <div className="container">
          {/* Quick Stats Bar */}
          <div className="exam-stats-bar">
            {[
              { icon: '📋', label: 'Total Questions', value: kvsExamPattern.totalQuestions },
              { icon: '🎯', label: 'Total Marks', value: kvsExamPattern.totalMarks },
              { icon: '⏱️', label: 'Duration', value: `${kvsExamPattern.duration} min` },
              { icon: '✅', label: 'Passing Marks', value: kvsExamPattern.passingMarks },
              { icon: '❌', label: 'Negative Marking', value: 'None' },
            ].map((s, i) => (
              <div key={i} className="exam-stat-chip">
                <span className="estat-icon">{s.icon}</span>
                <div>
                  <div className="estat-value">{s.value}</div>
                  <div className="estat-label">{s.label}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Resources Section */}
          <section className="kvs-section">
            <div className="section-label">📎 Official Resources</div>
            <h2 className="kvs-section-title">Essential Documents</h2>
            <div className="resources-grid">
              <ResourceCard
                icon="📄"
                title="Official Notification 2025"
                desc="Latest KVS PRT recruitment notification with vacancy details, dates, and guidelines."
                color="#6C63FF"
                link={kvsOfficialLinks.notification}
                tags={['3,630 Vacancies', 'Nov 2025']}
                isExternal
              />
              <ResourceCard
                icon="📋"
                title="Eligibility Criteria"
                desc="Educational qualifications, age limit, CTET requirement, and other eligibility conditions."
                color="#FF6B6B"
                link={kvsOfficialLinks.eligibility}
                tags={['B.Ed Required', 'CTET Mandatory']}
                isExternal
              />
              <ResourceCard
                icon="📖"
                title="PRT Syllabus PDF"
                desc="Complete official syllabus for KVS PRT — all subjects, topics, and exam pattern."
                color="#4ECDC4"
                link={kvsOfficialLinks.syllabus}
                tags={['180 Questions', '200 Marks']}
                isExternal
              />
            </div>
          </section>

          {/* Exam Pattern */}
          <section className="kvs-section">
            <div className="section-label">🗒️ Exam Pattern</div>
            <h2 className="kvs-section-title">KVS PRT 2025 Exam Structure</h2>
            <div className="exam-pattern-card card">
              <div className="exam-pattern-content">
                <table className="pattern-table">
                  <thead>
                    <tr>
                      <th>Part</th>
                      <th>Subject</th>
                      <th>Questions</th>
                      <th>Marks</th>
                    </tr>
                  </thead>
                  <tbody>
                    {kvsExamPattern.parts.map((part, i) => (
                      <tr key={i}>
                        <td><span className="badge badge-primary">{part.name}</span></td>
                        <td>{part.subject}</td>
                        <td><strong>{part.questions}</strong></td>
                        <td><strong>{part.marks}</strong></td>
                      </tr>
                    ))}
                    <tr className="total-row">
                      <td colSpan={2}><strong>Total</strong></td>
                      <td><strong>{kvsExamPattern.totalQuestions}</strong></td>
                      <td><strong>{kvsExamPattern.totalMarks}</strong></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Subject-wise Preparation */}
          <section className="kvs-section">
            <div className="section-label">🎓 Subject-wise Preparation</div>
            <h2 className="kvs-section-title">Prepare by Subject</h2>
            <div className="subjects-grid">
              {kvsSubjects.map((subject) => (
                <SubjectCard key={subject.id} subject={subject} />
              ))}
            </div>
          </section>

          {/* Test-ME and Practice Sections */}
          <section className="kvs-section">
            <div className="section-label">⚡ Quick Access</div>
            <h2 className="kvs-section-title">Practice & Test</h2>
            <div className="quick-access-grid">
              <QuickAccessCard
                icon="🕐"
                title="Test-ME"
                subtitle="Full Mock Tests"
                desc="Attempt full-length timed mock tests simulating the actual KVS PRT exam. Auto-submit on time out."
                gradient="linear-gradient(135deg, #6C63FF 0%, #4ECDC4 100%)"
                path="/crack-kvs/test-me"
                stats={['5 Full Mocks', '180 Questions each', 'Instant Results']}
              />
              <QuickAccessCard
                icon="📝"
                title="Practice Sets"
                subtitle="Topic-wise Practice"
                desc="25-question practice sets for every topic. Work at your own pace without time pressure."
                gradient="linear-gradient(135deg, #2ECC71 0%, #4ECDC4 100%)"
                path="/crack-kvs/subject/maths"
                stats={['50+ Practice Sets', '25 Questions each', 'With Explanations']}
              />
              <QuickAccessCard
                icon="📅"
                title="Previous Year Papers"
                subtitle="PYQ Archive"
                desc="Practice with actual questions from KVS PRT examinations. Year-wise and subject-wise filters."
                gradient="linear-gradient(135deg, #FF6B6B 0%, #FFD93D 100%)"
                path="/crack-kvs/previous-year"
                stats={['100+ PYQs', 'With Solutions', '2022-2025']}
              />
            </div>
          </section>

        </div>
      </main>
    </div>
  )
}

function KVSHeader() {
  return (
    <header className="kvs-header">
      <div className="container">
        <div className="kvs-breadcrumb">
          <Link to="/" className="breadcrumb-home">
            <span>🏠</span> crack-xm
          </Link>
          <span className="breadcrumb-sep">›</span>
          <span className="breadcrumb-current">Crack-KVS</span>
        </div>
        <div className="kvs-header-content">
          <div className="kvs-header-icon">🏫</div>
          <div>
            <div className="kvs-header-badge">
              <span className="badge badge-new">Latest 2025</span>
              <span className="badge badge-success">3,630 Vacancies</span>
            </div>
            <h1 className="kvs-header-title">Crack-KVS <span className="gradient-text">PRT</span></h1>
            <p className="kvs-header-sub">
              Kendriya Vidyalaya Sangathan — Primary Teacher Recruitment<br />
              Your complete preparation hub: Syllabus, Mock Tests, Practice Sets & PYQs
            </p>
          </div>
        </div>
      </div>
    </header>
  )
}

function ResourceCard({ icon, title, desc, color, link, tags, isExternal }) {
  return (
    <a
      href={link}
      target={isExternal ? '_blank' : undefined}
      rel="noopener noreferrer"
      className="resource-card card"
    >
      <div className="resource-icon-wrap" style={{ background: color + '22', border: `1px solid ${color}44` }}>
        <span className="resource-icon">{icon}</span>
      </div>
      <h3 className="resource-title">{title}</h3>
      <p className="resource-desc">{desc}</p>
      <div className="resource-tags">
        {tags.map((t, i) => <span key={i} className="tag">{t}</span>)}
      </div>
      <div className="resource-cta" style={{ color }}>
        View / Download →
      </div>
    </a>
  )
}

function SubjectCard({ subject }) {
  return (
    <Link to={`/crack-kvs/subject/${subject.id}`} className="subject-card-link">
      <div className="subject-card card">
        <div className="subject-card-top" style={{ background: subject.gradient }}>
          <span className="subject-icon">{subject.icon}</span>
          <div className="subject-card-info">
            <div className="subject-name">{subject.shortName}</div>
            <div className="subject-qcount">{subject.questionCount} Questions</div>
          </div>
        </div>
        <div className="subject-card-body">
          <h3 className="subject-full-name">{subject.name}</h3>
          <p className="subject-desc">{subject.description}</p>
          <div className="subject-topics">
            {subject.topics.slice(0, 3).map((t, i) => (
              <span key={i} className="tag">{t}</span>
            ))}
            {subject.topics.length > 3 && <span className="tag">+{subject.topics.length - 3} more</span>}
          </div>
          <div className="subject-cta">Prepare Now →</div>
        </div>
      </div>
    </Link>
  )
}

function QuickAccessCard({ icon, title, subtitle, desc, gradient, path, stats }) {
  return (
    <Link to={path} className="quick-access-link">
      <div className="quick-access-card">
        <div className="qa-icon-wrap" style={{ background: gradient }}>
          <span className="qa-icon">{icon}</span>
        </div>
        <div className="qa-content">
          <div className="qa-subtitle">{subtitle}</div>
          <h3 className="qa-title">{title}</h3>
          <p className="qa-desc">{desc}</p>
          <div className="qa-stats">
            {stats.map((s, i) => (
              <div key={i} className="qa-stat">✓ {s}</div>
            ))}
          </div>
        </div>
        <div className="qa-arrow" style={{ background: gradient }}>→</div>
      </div>
    </Link>
  )
}
