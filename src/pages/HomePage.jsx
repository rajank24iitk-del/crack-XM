import { Link } from 'react-router-dom'
import './HomePage.css'

const modules = [
  {
    id: 'crack-kvs',
    title: 'Crack-KVS',
    subtitle: 'Kendriya Vidyalaya Sangathan',
    badge: 'PRT · TGT · PGT',
    description: 'Complete preparation for KVS recruitment — Notification, Syllabus, Mock Tests, Practice Sets & Previous Year Papers.',
    icon: '🏫',
    gradient: 'linear-gradient(135deg, #6C63FF 0%, #4ECDC4 100%)',
    glow: 'rgba(108, 99, 255, 0.4)',
    available: true,
    path: '/crack-kvs',
    stats: [
      { label: 'Mock Tests', value: '5+' },
      { label: 'Practice Sets', value: '50+' },
      { label: 'PYQs', value: '100+' },
    ]
  },
  {
    id: 'crack-ctet',
    title: 'Crack-CTET',
    subtitle: 'Central Teacher Eligibility Test',
    badge: 'Paper I · Paper II',
    description: 'Master CTET with comprehensive study material, mock tests, and previous year question papers for both papers.',
    icon: '📚',
    gradient: 'linear-gradient(135deg, #FF6B6B 0%, #FFD93D 100%)',
    glow: 'rgba(255, 107, 107, 0.4)',
    available: false,
    path: '#',
    stats: [
      { label: 'Mock Tests', value: '10+' },
      { label: 'Practice Sets', value: '80+' },
      { label: 'PYQs', value: '200+' },
    ]
  },
  {
    id: 'crack-dsssb',
    title: 'Crack-DSSSB',
    subtitle: 'Delhi Subordinate Services Selection Board',
    badge: 'PRT · TGT · PGT',
    description: 'Targeted preparation for DSSSB teaching positions with Delhi-specific content and exam strategies.',
    icon: '🦁',
    gradient: 'linear-gradient(135deg, #2ECC71 0%, #4ECDC4 100%)',
    glow: 'rgba(46, 204, 113, 0.4)',
    available: false,
    path: '#',
    stats: [
      { label: 'Mock Tests', value: '8+' },
      { label: 'Practice Sets', value: '60+' },
      { label: 'PYQs', value: '150+' },
    ]
  },
  {
    id: 'crack-uptet',
    title: 'Crack-UPTET',
    subtitle: 'Uttar Pradesh Teacher Eligibility Test',
    badge: 'Level 1 · Level 2',
    description: 'UP-specific teacher eligibility test preparation with complete syllabus coverage and practice material.',
    icon: '🎓',
    gradient: 'linear-gradient(135deg, #9B59B6 0%, #6C63FF 100%)',
    glow: 'rgba(155, 89, 182, 0.4)',
    available: false,
    path: '#',
    stats: [
      { label: 'Mock Tests', value: '6+' },
      { label: 'Practice Sets', value: '40+' },
      { label: 'PYQs', value: '100+' },
    ]
  },
  {
    id: 'crack-reet',
    title: 'Crack-REET',
    subtitle: 'Rajasthan Eligibility Exam for Teachers',
    badge: 'Level 1 · Level 2',
    description: 'Rajasthan teacher eligibility preparation with state-specific syllabus, MCQs, and full mock tests.',
    icon: '🏰',
    gradient: 'linear-gradient(135deg, #E74C3C 0%, #FF6B6B 100%)',
    glow: 'rgba(231, 76, 60, 0.4)',
    available: false,
    path: '#',
    stats: [
      { label: 'Mock Tests', value: '5+' },
      { label: 'Practice Sets', value: '35+' },
      { label: 'PYQs', value: '80+' },
    ]
  },
  {
    id: 'crack-htet',
    title: 'Crack-HTET',
    subtitle: 'Haryana Teacher Eligibility Test',
    badge: 'PRT · TGT · PGT',
    description: 'Complete HTET preparation with Haryana-specific content, subject-wise practice sets and mock exams.',
    icon: '🌾',
    gradient: 'linear-gradient(135deg, #FF9F43 0%, #FECA57 100%)',
    glow: 'rgba(255, 159, 67, 0.4)',
    available: false,
    path: '#',
    stats: [
      { label: 'Mock Tests', value: '4+' },
      { label: 'Practice Sets', value: '30+' },
      { label: 'PYQs', value: '70+' },
    ]
  }
];

export default function HomePage() {
  return (
    <div className="home-page page-enter">
      <header className="home-header">
        <div className="container">
          <nav className="home-nav">
            <div className="home-logo">
              <div className="logo-icon">
                <StudentIcon />
              </div>
              <div className="logo-text">
                <span className="logo-brand gradient-text">Crack</span>
                <span className="logo-separator">-</span>
                <span className="logo-xm gradient-text-gold">XM</span>
              </div>
            </div>
            <div className="nav-links">
              <a href="#modules">Modules</a>
              <a href="#features">Features</a>
              <Link to="/crack-kvs" className="btn btn-primary btn-sm">Start Preparing</Link>
            </div>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">
              <div className="dot-pulse" />
              <span>India's Premium Teaching Exam Preparation Platform</span>
            </div>
            <h1 className="hero-title display-font">
              Crack Any<br />
              <span className="gradient-text">Teaching Exam</span><br />
              With Confidence
            </h1>
            <p className="hero-subtitle">
              Comprehensive preparation for KVS, CTET, DSSSB, UPTET, REET & more.
              Timed mock tests, subject-wise practice sets, official syllabus, and previous year papers — all in one place.
            </p>
            <div className="hero-actions">
              <Link to="/crack-kvs" className="btn btn-primary btn-lg">
                <span>🚀</span> Start with Crack-KVS
              </Link>
              <a href="#modules" className="btn btn-ghost btn-lg">
                <span>📖</span> Explore Modules
              </a>
            </div>
            <div className="hero-stats">
              <div className="hero-stat">
                <span className="stat-value gradient-text">500+</span>
                <span className="stat-label">MCQ Questions</span>
              </div>
              <div className="hero-stat-divider" />
              <div className="hero-stat">
                <span className="stat-value gradient-text">5+</span>
                <span className="stat-label">Full Mock Tests</span>
              </div>
              <div className="hero-stat-divider" />
              <div className="hero-stat">
                <span className="stat-value gradient-text">6</span>
                <span className="stat-label">Exam Modules</span>
              </div>
              <div className="hero-stat-divider" />
              <div className="hero-stat">
                <span className="stat-value gradient-text">Free</span>
                <span className="stat-label">Forever</span>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <HeroIllustration />
          </div>
        </div>
      </section>

      {/* Modules Grid */}
      <section className="modules-section" id="modules">
        <div className="container">
          <div className="section-header text-center">
            <div className="badge badge-primary mb-md">📋 Exam Modules</div>
            <h2 className="section-title">Choose Your <span className="gradient-text">Exam</span></h2>
            <p className="section-subtitle" style={{margin: '0 auto'}}>
              Premium preparation modules for all major teaching recruitment exams. 
              New modules added regularly.
            </p>
          </div>
          <div className="modules-grid" id="modules">
            {modules.map((mod, i) => (
              <ModuleCard key={mod.id} module={mod} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section" id="features">
        <div className="container">
          <div className="section-header text-center">
            <div className="badge badge-primary mb-md">✨ Why crack-xm?</div>
            <h2 className="section-title">Everything You <span className="gradient-text">Need</span></h2>
          </div>
          <div className="features-grid">
            {[
              { icon: '⏱️', title: 'Timed Mock Tests', desc: 'Real exam conditions with countdown timer, auto-submit, and section navigation.' },
              { icon: '📊', title: 'Detailed Analytics', desc: 'Get subject-wise scores, accuracy rates, and time analysis after each test.' },
              { icon: '📖', title: 'Official Resources', desc: 'Direct links to official notifications, eligibility criteria, and syllabi.' },
              { icon: '🎯', title: 'Topic-wise Practice', desc: '25-question practice sets for every topic from the official syllabus.' },
              { icon: '📅', title: 'Previous Year Papers', desc: 'Year-wise MCQs from all previous KVS PRT examinations.' },
              { icon: '📚', title: 'NCERT Books', desc: 'Full NCERT Maths textbooks (Class 1-5) available for download.' },
            ].map((f, i) => (
              <div key={i} className="feature-card glass-card">
                <div className="feature-icon">{f.icon}</div>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-card">
            <div className="cta-content">
              <h2 className="cta-title">Ready to <span className="gradient-text">Crack KVS PRT?</span></h2>
              <p className="cta-subtitle">Join thousands of aspirants preparing with crack-xm. Start your preparation today — for free.</p>
              <Link to="/crack-kvs" className="btn btn-primary btn-lg">
                Begin Your Journey →
              </Link>
            </div>
            <div className="cta-decoration">🎓</div>
          </div>
        </div>
      </section>

      <footer className="home-footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <span className="gradient-text font-bold">crack-xm</span>
              <p className="text-sm" style={{color: 'var(--text-muted)', marginTop: 8}}>
                India's premium teaching exam preparation platform
              </p>
            </div>
            <p className="footer-note">
              Educational content only. All official notifications/PDFs link to respective government websites.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

function ModuleCard({ module, index }) {
  const content = (
    <div
      className={`module-card ${!module.available ? 'coming-soon' : ''}`}
      style={{ animationDelay: `${index * 0.08}s` }}
    >
      <div className="module-card-glow" style={{ background: module.gradient, opacity: 0.1 }} />
      <div className="module-header">
        <div className="module-icon-wrap" style={{ background: module.gradient }}>
          <span className="module-icon">{module.icon}</span>
        </div>
        <div className="module-badges">
          {!module.available && <span className="badge badge-warning">Coming Soon</span>}
          {module.available && <span className="badge badge-success">Available Now</span>}
        </div>
      </div>
      <div className="module-title">{module.title}</div>
      <div className="module-subtitle">{module.subtitle}</div>
      <div className="badge badge-primary" style={{ marginTop: 8, marginBottom: 12 }}>{module.badge}</div>
      <p className="module-desc">{module.description}</p>
      <div className="module-stats">
        {module.stats.map((s, i) => (
          <div key={i} className="module-stat">
            <span className="mstat-value">{s.value}</span>
            <span className="mstat-label">{s.label}</span>
          </div>
        ))}
      </div>
      <div className="module-cta" style={{ background: module.gradient }}>
        {module.available ? 'Start Preparation →' : 'Coming Soon'}
      </div>
    </div>
  );

  if (module.available) {
    return <Link to={module.path} className="module-card-link">{content}</Link>;
  }
  return <div className="module-card-link">{content}</div>;
}

function StudentIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="18" cy="10" r="6" fill="url(#grad1)" />
      <path d="M6 28c0-6.627 5.373-12 12-12s12 5.373 12 12" stroke="url(#grad1)" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="12" y="18" width="12" height="9" rx="2" fill="url(#grad2)" />
      <path d="M15 21h6M15 24h4" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
      <defs>
        <linearGradient id="grad1" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6C63FF" />
          <stop offset="1" stopColor="#4ECDC4" />
        </linearGradient>
        <linearGradient id="grad2" x1="12" y1="18" x2="24" y2="27" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6C63FF" />
          <stop offset="1" stopColor="#4ECDC4" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function HeroIllustration() {
  return (
    <div className="hero-illustration">
      <div className="illustration-card floating-card">
        <div className="illus-icon">⏱️</div>
        <div>
          <div className="illus-title">Mock Test</div>
          <div className="illus-sub">02:45:00 remaining</div>
        </div>
      </div>
      <div className="illustration-center">
        <div className="student-figure">
          <svg viewBox="0 0 200 280" fill="none" xmlns="http://www.w3.org/2000/svg" width="200">
            {/* Body */}
            <ellipse cx="100" cy="220" rx="55" ry="40" fill="rgba(108,99,255,0.15)" />
            {/* Torso */}
            <rect x="70" y="130" width="60" height="85" rx="10" fill="url(#bodyGrad)" />
            {/* Head */}
            <circle cx="100" cy="100" r="35" fill="url(#headGrad)" />
            {/* Eyes */}
            <circle cx="88" cy="97" r="5" fill="white" />
            <circle cx="112" cy="97" r="5" fill="white" />
            <circle cx="89" cy="98" r="2.5" fill="#2D2D5E" />
            <circle cx="113" cy="98" r="2.5" fill="#2D2D5E" />
            {/* Smile */}
            <path d="M88 112 Q100 122 112 112" stroke="white" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            {/* Book (left arm) */}
            <rect x="25" y="140" width="50" height="65" rx="4" fill="#4ECDC4" />
            <rect x="28" y="143" width="44" height="59" rx="3" fill="white" />
            <line x1="33" y1="155" x2="67" y2="155" stroke="#6C63FF" strokeWidth="2" />
            <line x1="33" y1="163" x2="67" y2="163" stroke="#6C63FF" strokeWidth="2" />
            <line x1="33" y1="171" x2="55" y2="171" stroke="#6C63FF" strokeWidth="2" />
            <line x1="33" y1="179" x2="60" y2="179" stroke="#E0E0E0" strokeWidth="2" />
            <line x1="33" y1="187" x2="52" y2="187" stroke="#E0E0E0" strokeWidth="2" />
            {/* Arms */}
            <path d="M70 145 Q45 150 50 175" stroke="url(#skinGrad)" strokeWidth="14" strokeLinecap="round" fill="none" />
            <path d="M130 145 Q155 150 150 175" stroke="url(#skinGrad)" strokeWidth="14" strokeLinecap="round" fill="none" />
            {/* Pencil (right hand) */}
            <rect x="143" y="165" width="8" height="25" rx="2" fill="#FFD93D" transform="rotate(-20 143 165)" />
            <path d="M148 188 L145 195 L152 192 Z" fill="#FF6B6B" transform="rotate(-20 143 165)" />
            {/* Legs */}
            <rect x="80" y="210" width="18" height="45" rx="8" fill="url(#bodyGrad)" />
            <rect x="102" y="210" width="18" height="45" rx="8" fill="url(#bodyGrad)" />
            {/* Shoes */}
            <ellipse cx="89" cy="255" rx="14" ry="7" fill="#2D2D5E" />
            <ellipse cx="111" cy="255" rx="14" ry="7" fill="#2D2D5E" />
            {/* Graduation cap */}
            <rect x="70" y="63" width="60" height="10" rx="3" fill="#2D2D5E" />
            <path d="M70 63 L100 48 L130 63" fill="#2D2D5E" />
            <rect x="125" y="63" width="3" height="20" fill="#2D2D5E" />
            <circle cx="126.5" cy="84" r="5" fill="#FFD93D" />
            <defs>
              <linearGradient id="bodyGrad" x1="70" y1="130" x2="130" y2="215" gradientUnits="userSpaceOnUse">
                <stop stopColor="#6C63FF" />
                <stop offset="1" stopColor="#4A42CC" />
              </linearGradient>
              <linearGradient id="headGrad" x1="65" y1="65" x2="135" y2="135" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FDBCB4" />
                <stop offset="1" stopColor="#E8A598" />
              </linearGradient>
              <linearGradient id="skinGrad" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
                <stop stopColor="#FDBCB4" />
                <stop offset="1" stopColor="#E8A598" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <div className="illustration-card floating-card-2">
        <div className="score-ring">
          <svg viewBox="0 0 60 60" width="60">
            <circle cx="30" cy="30" r="24" stroke="rgba(78,205,196,0.3)" strokeWidth="6" fill="none" />
            <circle cx="30" cy="30" r="24" stroke="#4ECDC4" strokeWidth="6" fill="none"
              strokeDasharray="100 50.87" strokeDashoffset="12" strokeLinecap="round" />
            <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fill="white" fontSize="13" fontWeight="bold">78%</text>
          </svg>
        </div>
        <div>
          <div className="illus-title">Score</div>
          <div className="illus-sub">Mock Test 3</div>
        </div>
      </div>
    </div>
  );
}
