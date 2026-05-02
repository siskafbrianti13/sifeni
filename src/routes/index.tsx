import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'

export const Route = createFileRoute('/')({
  component: Portfolio,
})

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])
  return { ref, inView }
}

function GrainOverlay() {
  return (
    <div className="grain-overlay" aria-hidden="true">
      <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
        <filter id="noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.80"
            numOctaves="4"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise)" opacity="0.05" />
      </svg>
    </div>
  )
}

function GrowthChart({ animate = false }: { animate?: boolean }) {
  return (
    <div className={`chart-container ${animate ? 'chart-animate' : ''}`}>
      <svg viewBox="0 0 480 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        {[0, 1, 2, 3].map((i) => (
          <line
            key={i}
            x1="0"
            y1={188 - i * 52}
            x2="480"
            y2={188 - i * 52}
            stroke="currentColor"
            strokeOpacity="0.07"
            strokeDasharray="3 5"
          />
        ))}
        <path
          d="M 0,192 C 50,188 80,178 115,158 C 150,138 168,152 210,122 C 252,92 272,105 315,70 C 358,35 385,20 480,4 L 480,200 Z"
          fill="currentColor"
          fillOpacity="0.05"
        />
        <path
          d="M 0,192 C 50,185 80,172 115,152 C 150,132 168,148 210,116 C 252,84 272,98 315,64 C 358,30 385,16 480,2"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="chart-line"
        />
        {([[115, 152], [210, 116], [315, 64], [480, 2]] as [number, number][]).map(
          ([cx, cy], i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r="3"
              fill="currentColor"
              fillOpacity="0.5"
              className="chart-dot"
              style={{ animationDelay: `${1 + i * 0.18}s` }}
            />
          ),
        )}
        <text x="8" y="196" fill="currentColor" fillOpacity="0.25" fontSize="9" fontFamily="'IBM Plex Mono', monospace" letterSpacing="1">2022</text>
        <text x="440" y="196" fill="currentColor" fillOpacity="0.25" fontSize="9" fontFamily="'IBM Plex Mono', monospace" letterSpacing="1">NOW</text>
      </svg>
    </div>
  )
}

function MetricCounter({
  value,
  prefix = '',
  suffix = '',
  label,
  visible,
}: {
  value: number
  prefix?: string
  suffix?: string
  label: string
  visible: boolean
}) {
  const [displayed, setDisplayed] = useState(0)
  useEffect(() => {
    if (!visible) return
    const duration = 1800
    const start = Date.now()
    const tick = () => {
      const elapsed = Date.now() - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplayed(Math.round(eased * value))
      if (progress < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [visible, value])
  return (
    <div className="metric-item">
      <div className="metric-value">
        {prefix}
        {displayed}
        {suffix}
      </div>
      <div className="metric-label">{label}</div>
    </div>
  )
}

function ProgressBar({ label, value, visible }: { label: string; value: number; visible: boolean }) {
  return (
    <div className="progress-item">
      <div className="progress-header">
        <span className="progress-label">{label}</span>
        <span className="progress-value">{value}%</span>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: visible ? `${value}%` : '0%' }} />
      </div>
    </div>
  )
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`faq-item ${open ? 'faq-open' : ''}`}>
      <button className="faq-question" onClick={() => setOpen(!open)} aria-expanded={open}>
        <span>{question}</span>
        <span className="faq-icon">{open ? '−' : '+'}</span>
      </button>
      <div className="faq-answer" style={{ maxHeight: open ? '300px' : '0' }}>
        <p>{answer}</p>
      </div>
    </div>
  )
}

const expertise = [
  {
    title: 'Customer-Centric Growth',
    desc: 'Deep understanding of customer behavior built from frontline experience, translated into strategies that reduce churn and improve lifetime value.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    title: 'Strategy & Execution',
    desc: 'Bridging high-level thinking with ground-level execution — building the roadmaps and then following them through.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
  {
    title: 'Operations & Systems',
    desc: 'Designing scalable workflows and automated backend systems that grow without proportional headcount increases.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
  },
  {
    title: 'Team Leadership',
    desc: 'Leading cross-border teams across Indonesia, Singapore, and Malaysia with clear frameworks and structured communication.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    title: 'Problem Solving',
    desc: 'Turning ambiguous challenges into structured, measurable solutions. Strong bias toward root-cause analysis before intervention.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v4M12 16h.01" />
      </svg>
    ),
  },
]

const faqs = [
  {
    question: 'What type of roles are you open to?',
    answer:
      'Strategy & Operations roles, Growth Lead positions, and consulting engagements where both structured thinking and hands-on execution are valued. Remote and hybrid arrangements are welcome.',
  },
  {
    question: 'What industries have you worked in?',
    answer:
      'Experience spans ed-tech, fitness and wellness, and customer service sectors across Southeast Asia — particularly Indonesia, Singapore, and Malaysia.',
  },
  {
    question: 'What tools and systems do you work with?',
    answer:
      'Airtable, Notion, Make (Integromat), WATI, and various CRM platforms are my primary stack. I also have working knowledge of SQL, Python, and data visualization tools from recent certifications.',
  },
  {
    question: 'Are you available for freelance or consulting work?',
    answer:
      "Yes. Select consulting and project-based engagements are considered alongside full-time opportunities. If you have a specific challenge in mind, let's discuss scope and fit.",
  },
  {
    question: 'Where are you based and can you work internationally?',
    answer:
      'Based in Jakarta, Indonesia. Prior experience leading teams across multiple countries means comfort working across time zones in remote or hybrid setups.',
  },
]

export default function Portfolio() {
  const { ref: featuredRef, inView: featuredInView } = useInView()
  const { ref: metricsRef, inView: metricsInView } = useInView(0.3)
  const { ref: skillsRef, inView: skillsInView } = useInView(0.1)
  const { ref: expertiseRef, inView: expertiseInView } = useInView()
  const { ref: journeyRef, inView: journeyInView } = useInView(0.1)

  return (
    <div className="portfolio">
      <GrainOverlay />

      {/* ── Navigation ── */}
      <nav className="port-nav">
        <div className="nav-logo">SF</div>
        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#journey">Journey</a>
          <a href="#expertise">Expertise</a>
          <a href="#contact">Contact</a>
        </div>
        <a href="#contact" className="nav-cta">Let's Talk</a>
      </nav>

      {/* ── Hero ── */}
      <section className="hero-section">
        <div className="hero-inner">
          <div className="hero-content">
            <div className="hero-label">
              <span className="label-dot" />
              Available for New Opportunities
            </div>
            <h1 className="hero-name">
              Siska
              <br />
              <em>Febrianti</em>
            </h1>
            <div className="hero-meta">
              <p className="hero-location">Based in Jakarta, Indonesia</p>
              <p className="hero-title">Strategist + Leadership</p>
            </div>
            <div className="hero-actions">
              <a href="#journey" className="btn-primary">View Journey</a>
              <a href="#contact" className="btn-ghost">Get in Touch</a>
            </div>
          </div>
          <div className="hero-visual">
            <GrowthChart animate />
            <div className="hero-stats">
              <div className="hero-stat">
                <span className="stat-num">3+</span>
                <span className="stat-label">Years Experience</span>
              </div>
              <div className="hero-stat">
                <span className="stat-num">10+</span>
                <span className="stat-label">Teams Led</span>
              </div>
              <div className="hero-stat">
                <span className="stat-num">3</span>
                <span className="stat-label">Countries</span>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-scroll-hint">
          <div className="scroll-line" />
          <span>Scroll</span>
        </div>
      </section>

      {/* ── Featured Work ── */}
      <section id="work" className="section featured-section">
        <div className="section-inner" ref={featuredRef}>
          <div className="section-label">Featured Work</div>
          <div className="featured-grid">
            <div className={`featured-text ${featuredInView ? 'animate-in' : ''}`}>
              <h2 className="section-heading">
                Strategy meets
                <br />
                <em>execution.</em>
              </h2>
              <p className="featured-body">
                Specializing in bridging strategy and execution — helping businesses
                grow faster by optimizing operations, improving customer acquisition,
                and building scalable systems.
              </p>
              <p className="featured-body secondary">
                Complex challenges become structured, data-driven solutions that
                deliver measurable results.
              </p>
              <div className="featured-metrics" ref={metricsRef}>
                <MetricCounter value={120} suffix="%" prefix="+" label="Growth Impact" visible={metricsInView} />
                <MetricCounter value={10} suffix="+" label="Teams Managed" visible={metricsInView} />
                <MetricCounter value={3} label="Countries" visible={metricsInView} />
              </div>
            </div>
            <div
              className={`featured-chart-area ${featuredInView ? 'animate-in' : ''}`}
              style={{ animationDelay: '0.2s' }}
            >
              <div className="chart-label">Growth Trajectory</div>
              <GrowthChart />
              <div className="chart-baseline">2022 → Present</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Journey ── */}
      <section id="journey" className="section journey-section">
        <div className="section-inner" ref={journeyRef}>
          <div className="section-label">Journey</div>
          <h2 className="section-heading">
            From frontline to
            <br />
            <em>strategic leadership.</em>
          </h2>
          <div className={`journey-timeline ${journeyInView ? 'animate-in' : ''}`}>
            <div className="timeline-track">
              <div className="timeline-progress" />
            </div>
            {[
              {
                year: '2022',
                role: 'Customer Service Officer',
                desc: 'Started at the frontline — deep immersion in customer behavior, pain points, and satisfaction drivers. Built intuition for what customers actually need versus what they say.',
              },
              {
                year: '2023',
                role: 'Team Leadership',
                desc: 'Transitioned into leadership, managing 10+ team members across Indonesia, Singapore, and Malaysia. Focus on communication frameworks and cross-cultural team dynamics.',
              },
              {
                year: '2024',
                role: 'System Building',
                desc: 'Shifted focus to infrastructure — building acquisition strategies, automating backend workflows using Airtable, Notion, WATI, and Make. Scaled operations without scaling headcount.',
              },
              {
                year: '2025',
                role: 'Strategy & Operations',
                desc: 'The Swim Starter: Full ownership of Ops & Growth Strategy. Designed customer journey systems, built scalable SOPs, and drove acquisition growth through structured execution.',
              },
            ].map((item, i) => (
              <div
                key={i}
                className="timeline-item"
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                <div className="timeline-year">{item.year}</div>
                <div className="timeline-content">
                  <h3 className="timeline-role">{item.role}</h3>
                  <p className="timeline-desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="journey-closing">
            <p className="closing-statement">
              I'm Siska Febrianti — a Strategy & Operations professional with 3+ years of
              experience turning ideas into structured execution and measurable growth.
            </p>
            <div className="closing-traits">
              <span>Fast Learner</span>
              <span>Problem Solver</span>
              <span>Performance-Driven</span>
            </div>
            <p className="closing-quote">
              "Growth is not just about ideas — it's about execution, consistency, and
              measurable impact."
            </p>
            <a href="/siska-febrianti-cv.pdf" className="btn-primary" download>
              See My CV
            </a>
          </div>
        </div>
      </section>

      {/* ── Expertise ── */}
      <section id="expertise" className="section expertise-section">
        <div className="section-inner" ref={expertiseRef}>
          <div className="section-label">My Expertise</div>
          <h2 className="section-heading">
            Where strategy
            <br />
            <em>becomes system.</em>
          </h2>
          <div className={`expertise-grid ${expertiseInView ? 'animate-in' : ''}`}>
            {expertise.map((item, i) => (
              <div
                key={i}
                className="expertise-card"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="expertise-icon">{item.icon}</div>
                <h3 className="expertise-title">{item.title}</h3>
                <p className="expertise-desc">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="motivation-block">
            <div className="motivation-label">Motivation</div>
            <p className="motivation-text">
              Driven by creating meaningful impact — not just completing tasks, but building systems
              and strategies that create lasting change. Every challenge is an opportunity to design
              something better, more efficient, and more human-centered. The work that matters most
              is the work that outlasts the project.
            </p>
          </div>
        </div>
      </section>

      {/* ── Experience + Tools ── */}
      <section className="section tools-section">
        <div className="section-inner" ref={skillsRef}>
          <div className="section-label">Experience</div>
          <h2 className="section-heading">
            Built for
            <br />
            <em>measurable outcomes.</em>
          </h2>
          <div className="tools-grid">
            <div className="experience-list">
              {[
                {
                  role: 'Ops & Growth Strategy',
                  company: 'The Swim Starter',
                  period: '2024 — Present',
                  tags: ['Operations', 'Growth', 'Systems'],
                },
                {
                  role: 'Customer Service Officer',
                  company: 'Full-time Role',
                  period: '2022 — 2023',
                  tags: ['CX', 'Team Lead', 'SEA Markets'],
                },
                {
                  role: 'Freelance Consultant',
                  company: 'Various Clients',
                  period: '2023 — 2024',
                  tags: ['Strategy', 'Automation', 'Airtable'],
                },
              ].map((exp, i) => (
                <div key={i} className="exp-item">
                  <div className="exp-header">
                    <div>
                      <h3 className="exp-role">{exp.role}</h3>
                      <p className="exp-company">{exp.company}</p>
                    </div>
                    <span className="exp-period">{exp.period}</span>
                  </div>
                  <div className="exp-tags">
                    {exp.tags.map((t) => (
                      <span key={t} className="exp-tag">{t}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="skills-panel">
              <div className="skills-header">Tool Proficiency</div>
              <div className="skills-list">
                {[
                  { label: 'Airtable', value: 98 },
                  { label: 'Notion', value: 95 },
                  { label: 'Make (Integromat)', value: 88 },
                  { label: 'WATI / WhatsApp CRM', value: 92 },
                  { label: 'SQL', value: 72 },
                  { label: 'Google Workspace', value: 96 },
                ].map((skill) => (
                  <ProgressBar
                    key={skill.label}
                    label={skill.label}
                    value={skill.value}
                    visible={skillsInView}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Certifications ── */}
      <section className="section cert-section">
        <div className="section-inner">
          <div className="section-label">Certifications</div>
          <h2 className="section-heading">
            Continuously
            <br />
            <em>learning.</em>
          </h2>
          <div className="cert-grid">
            {[
              { name: 'Project Management', org: 'Coursera', year: '2026' },
              { name: 'SQL & Python Fundamentals', org: 'Coursera', year: '2026' },
              { name: 'AI Fundamentals', org: 'Online', year: '2026' },
              { name: 'Business English', org: 'EF / Online', year: '2024' },
            ].map((cert, i) => (
              <div key={i} className="cert-item">
                <div className="cert-year">{cert.year}</div>
                <div className="cert-info">
                  <h3 className="cert-name">{cert.name}</h3>
                  <p className="cert-org">{cert.org}</p>
                </div>
                <div className="cert-badge">
                  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.3">
                    <circle cx="10" cy="10" r="8" />
                    <path d="M6.5 10l2.5 2.5 4-5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="section faq-section">
        <div className="section-inner">
          <div className="section-label">Frequently Asked Questions</div>
          <h2 className="section-heading">
            Frequently asked
            <br />
            <em>questions.</em>
          </h2>
          <div className="faq-list">
            {faqs.map((faq, i) => (
              <FAQItem key={i} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact CTA ── */}
      <section id="contact" className="section cta-section">
        <div className="section-inner">
          <div className="section-label">Let's Work Together</div>
          <h2 className="cta-heading">
            Ready to build
            <br />
            <em>something great?</em>
          </h2>
          <p className="cta-body">
            Based in Jakarta, available as a Strategy & Operations Specialist focused on driving
            growth and operational efficiency. If you need someone who thinks structurally and
            executes precisely — let's connect.
          </p>
          <div className="cta-actions">
            <a href="mailto:siska@example.com" className="btn-primary btn-large">
              Contact Now
            </a>
          </div>
          <div className="social-links">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-link">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
              </svg>
              Instagram
            </a>
            <a href="https://wa.me/62" target="_blank" rel="noopener noreferrer" className="social-link">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
              WhatsApp
            </a>
            <a href="https://linkedin.com/in/" target="_blank" rel="noopener noreferrer" className="social-link">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="port-footer">
        <p>©2026 Siska Design</p>
        <p className="footer-sub">Strategy & Operations · Jakarta, Indonesia</p>
      </footer>
    </div>
  )
}
