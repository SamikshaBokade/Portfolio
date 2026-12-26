import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
} from 'react'
import {
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Menu,
  X,
} from 'lucide-react'
import {
  portfolioData,
  type Project,
  type ProjectDomain,
} from './data/portfolioData'
import './App.css'

const filters: Array<'All' | ProjectDomain> = [
  'All',
  'AI / ML',
  'Full-Stack',
  'Research',
  'Developer Tools',
]

function validLink(value?: string) {
  return Boolean(value && !value.includes('[') && !value.includes(']'))
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  return reduced
}

function tiltCard(event: ReactMouseEvent<HTMLElement>) {
  const finePointer = window.matchMedia('(pointer: fine)').matches
  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches
  if (!finePointer || reducedMotion) return

  const rect = event.currentTarget.getBoundingClientRect()
  const x = (event.clientX - rect.left) / rect.width
  const y = (event.clientY - rect.top) / rect.height
  event.currentTarget.style.setProperty('--tilt-x', `${(0.5 - y) * 8}deg`)
  event.currentTarget.style.setProperty('--tilt-y', `${(x - 0.5) * 8}deg`)
  event.currentTarget.style.setProperty('--spot-x', `${x * 100}%`)
  event.currentTarget.style.setProperty('--spot-y', `${y * 100}%`)
}

function resetTilt(event: ReactMouseEvent<HTMLElement>) {
  event.currentTarget.style.setProperty('--tilt-x', '0deg')
  event.currentTarget.style.setProperty('--tilt-y', '0deg')
  event.currentTarget.style.setProperty('--spot-x', '50%')
  event.currentTarget.style.setProperty('--spot-y', '50%')
}

function answerFromPortfolio(query: string) {
  const q = query.toLowerCase()
  const smartDocQ = portfolioData.projects.find(
    (project) => project.id === 'PRJ-01',
  )
  const multimodal = portfolioData.projects.find(
    (project) => project.id === 'PRJ-02',
  )
  const silentCatch = portfolioData.projects.find(
    (project) => project.id === 'PRJ-03',
  )

  if (
    q.includes('smartdocq') ||
    (q.includes('smart') && q.includes('doc'))
  ) {
    return `${smartDocQ?.whatItDoes} It uses ${smartDocQ?.stack.join(', ')}.`
  }

  if (
    q.includes('silentcatch') ||
    q.includes('logging audit') ||
    q.includes('logging gaps') ||
    q.includes('logging mistakes')
  ) {
    return `${silentCatch?.whatItDoes} Its stack is ${silentCatch?.stack.join(', ')}.`
  }

  if (
    q.includes('strongest') ||
    q.includes('best') ||
    q.includes('most complete')
  ) {
    return 'The most fully documented AI project is SmartDocQ. It combines hybrid RAG, vector search, BM25, Reciprocal Rank Fusion, ChromaDB and Gemini in a React and Node.js application.'
  }

  if (
    q.includes('hire') ||
    q.includes('internship') ||
    q.includes('role') ||
    q.includes('fit')
  ) {
    return 'Samiksha is a final-year B.Tech Artificial Intelligence & Data Science student. Her documented work includes SmartDocQ, ongoing multimodal XAI research and SilentCatch: Python Logging Audit Tool. Her listed core stack includes Python, RAG, React, Node.js, Flask and MongoDB Atlas.'
  }

  if (q.includes('education') || q.includes('degree') || q.includes('study')) {
    return `${portfolioData.profile.education} (${portfolioData.profile.educationPeriod}).`
  }

  if (q.includes('cert') || q.includes('workshop')) {
    return `Listed certifications and workshops: ${portfolioData.certifications.join('; ')}.`
  }

  if (q.includes('multimodal') || q.includes('clip') || q.includes('xai')) {
    return `${multimodal?.whatItDoes} It is marked In Progress.`
  }

  if (q.includes('project') || q.includes('work')) {
    return `Documented projects: ${portfolioData.projects
      .map((project) => `${project.id} ${project.title}`)
      .join('; ')}.`
  }

  if (q.includes('skill') || q.includes('stack') || q.includes('language')) {
    return 'The listed stack includes Python, Java, C++, JavaScript, TypeScript, SQL, Hybrid RAG, vector search, BM25, Reciprocal Rank Fusion, ChromaDB, Gemini, CLIP, Explainable AI, React, Node.js, Flask, MongoDB Atlas, REST APIs, Git, GitHub, GitHub Actions, Docker, API testing, AST, Streamlit, pytest, Ruff and OpenAI API.'
  }

  return 'That detail is not in the portfolio data. Try asking about SmartDocQ, the projects, education, skills, certifications or the AI/ML internship fit.'
}

function ProjectVisual({ project }: { project: Project }) {
  const reducedMotion = usePrefersReducedMotion()
  const nodes = project.architecture
  const nodeWidth = 130
  const gap = 50
  const width =
    60 + nodes.length * nodeWidth + Math.max(0, nodes.length - 1) * gap

  return (
    <>
      <div className="space-y-3 p-4 md:hidden">
        {nodes.map((node, index) => (
          <div
            key={node.label}
            className="rounded-lg border border-slate-200 bg-slate-50 p-3"
          >
            <p className="text-[12px] font-bold text-slate-900">
              {index + 1}. {node.label}
            </p>
            <p className="mt-1 text-[12px] leading-5 text-slate-600">
              {node.detail}
            </p>
          </div>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${width} 150`}
        role="img"
        aria-label={`${project.title} architecture preview`}
        className="project-visual hidden h-full w-full md:block"
      >
        <rect width={width} height="150" rx="12" fill="#F8FAFC" />
        {nodes.map((node, index) => {
          const x = 30 + index * (nodeWidth + gap)
          return (
            <g key={node.label}>
              {index < nodes.length - 1 && (
                <path
                  d={`M${x + nodeWidth} 75 H${x + nodeWidth + gap}`}
                  className="diagram-connector"
                  stroke="#94A3B8"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                />
              )}
              <rect
                x={x}
                y="45"
                width={nodeWidth}
                height="60"
                rx="8"
                fill="#FFFFFF"
                stroke="#CBD5E1"
              />
              <circle
                cx={x + 18}
                cy="65"
                r="4"
                fill="#2563EB"
                className="diagram-status-dot"
              />
              <text
                x={x + 30}
                y="70"
                fill="#111827"
                fontSize="13"
                fontFamily="ui-monospace, monospace"
              >
                {node.label.slice(0, 15)}
              </text>
              <text
                x={x + 16}
                y="90"
                fill="#64748B"
                fontSize="10"
                fontFamily="ui-sans-serif, sans-serif"
              >
                {index === 0 ? 'INPUT' : index === nodes.length - 1 ? 'OUTPUT' : 'PROCESS'}
              </text>
            </g>
          )
        })}
        {!reducedMotion && nodes.length > 1 && (
          <circle r="5" fill="#B6FF3B" className="project-dot">
            <animateMotion
              dur="3.6s"
              repeatCount="indefinite"
              path={nodes
                .slice(0, -1)
                .map(
                  (_, index) =>
                    `M${30 + index * (nodeWidth + gap) + nodeWidth} 75 H${30 + (index + 1) * (nodeWidth + gap)}`,
                )
                .join(' ')}
            />
          </circle>
        )}
      </svg>
    </>
  )
}

function ArchitectureDiagram({ project }: { project: Project }) {
  const nodeWidth = 155
  const gap = 28
  const width = project.architecture.length * nodeWidth + (project.architecture.length - 1) * gap

  return (
    <>
      <div className="space-y-3 md:hidden">
        {project.architecture.map((node, index) => (
          <div
            key={node.label}
            className="rounded-lg border border-slate-200 bg-white p-3"
          >
            <p className="text-[12px] font-bold text-slate-900">
              {index + 1}. {node.label}
            </p>
            <p className="mt-1 text-[12px] leading-5 text-slate-600">
              {node.detail}
            </p>
          </div>
        ))}
      </div>
      <div className="hidden overflow-x-auto pb-2 md:block">
        <svg
          viewBox={`0 0 ${width} 120`}
          role="img"
          aria-label={`${project.title} architecture diagram`}
          className="architecture-diagram min-w-[680px]"
        >
          {project.architecture.map((node, index) => {
            const x = index * (nodeWidth + gap)
            return (
              <g key={node.label}>
                {index < project.architecture.length - 1 && (
                  <path
                    d={`M${x + nodeWidth} 60 H${x + nodeWidth + gap}`}
                    className="diagram-connector"
                    stroke="#94A3B8"
                    strokeWidth="2"
                    strokeDasharray="5 5"
                  />
                )}
                <rect
                  x={x}
                  y="20"
                  width={nodeWidth}
                  height="80"
                  rx="8"
                  fill="#FFFFFF"
                  stroke="#CBD5E1"
                />
                <circle
                  cx={x + 18}
                  cy="42"
                  r="5"
                  fill="#2563EB"
                  className="diagram-status-dot"
                />
                <text
                  x={x + 32}
                  y="47"
                  fill="#111827"
                  fontSize="13"
                  fontWeight="700"
                  fontFamily="ui-monospace, monospace"
                >
                  {node.label}
                </text>
                <foreignObject x={x + 14} y="58" width={nodeWidth - 28} height="36">
                  <div className="text-[10px] leading-4 text-slate-500">
                    {node.detail}
                  </div>
                </foreignObject>
              </g>
            )
          })}
        </svg>
      </div>
    </>
  )
}

function ProjectModal({
  project,
  onClose,
}: {
  project: Project
  onClose: () => void
}) {
  const modalRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      if (event.key !== 'Tab' || !modalRef.current) return
      const focusable = modalRef.current.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      )
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
      previous?.focus()
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-start justify-between border-b border-slate-200 bg-white px-6 py-5">
          <div>
            <p className="font-mono text-xs tracking-widest text-blue-600">
              {project.id} // CASE STUDY
            </p>
            <h2 id="case-study-title" className="mt-2 text-2xl font-bold text-slate-900">
              {project.title}
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            <X size={20} />
          </button>
        </div>
        <div className="space-y-8 px-6 py-7">
          <section>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">
              Problem
            </h3>
            <p className="mt-2 leading-7 text-slate-600">{project.problem}</p>
          </section>
          <section>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">
              What it does
            </h3>
            <p className="mt-2 leading-7 text-slate-600">{project.whatItDoes}</p>
          </section>
          <section>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">
              Architecture
            </h3>
            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <ArchitectureDiagram project={project} />
            </div>
          </section>
          <section>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">
              Key learnings
            </h3>
            <ul className="mt-3 space-y-2">
              {project.learnings.map((learning) => (
                <li key={learning} className="flex gap-3 text-slate-600">
                  <Check size={18} className="mt-0.5 shrink-0 text-blue-600" />
                  <span>{learning}</span>
                </li>
              ))}
            </ul>
          </section>
          {project.stack.length > 0 && (
            <section>
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                Stack
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs text-slate-700"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </section>
          )}
          {project.screenshots && project.screenshots.length > 0 && (
            <section>
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                Screenshots
              </h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {project.screenshots.map((screenshot) => (
                  <img
                    key={screenshot.src}
                    src={screenshot.src}
                    alt={screenshot.alt}
                    loading="lazy"
                    className="w-full rounded-lg border border-slate-200"
                  />
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  )
}

function App() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [summaryTab, setSummaryTab] = useState<'AI / ML' | 'Software Engineering'>(
    'AI / ML',
  )
  const [filter, setFilter] = useState<'All' | ProjectDomain>('All')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [askText, setAskText] = useState('')
  const [answer, setAnswer] = useState('')
  const [copied, setCopied] = useState(false)

  const filteredProjects = useMemo(
    () =>
      filter === 'All'
        ? portfolioData.projects
        : portfolioData.projects.filter((project) =>
            project.domains.includes(filter),
          ),
    [filter],
  )

  function ask(query: string) {
    const trimmed = query.trim()
    if (!trimmed) return
    setAskText(trimmed)
    setAnswer(answerFromPortfolio(trimmed))
  }

  async function copyEmail() {
    if (!validLink(portfolioData.profile.links.email)) return
    await navigator.clipboard.writeText(portfolioData.profile.links.email)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }

  const hasResume = validLink(portfolioData.profile.links.resume)
  const hasGithub = validLink(portfolioData.profile.links.github)
  const hasLinkedin = validLink(portfolioData.profile.links.linkedin)
  const hasEmail = validLink(portfolioData.profile.links.email)

  return (
    <div className="arcade-shell min-h-screen bg-[#FAFAFA] text-slate-900">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-[#FAFAFA]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#top" className="flex min-w-0 items-center gap-3">
            <span className="truncate font-bold text-slate-900">
              {portfolioData.profile.name}
            </span>
            <span className="hidden rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 font-mono text-[10px] text-blue-700 md:inline">
              {portfolioData.profile.status}
            </span>
          </a>
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
            {['Pipeline', 'Projects', 'Skills', 'Ask', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="nav-link text-sm font-medium text-slate-600 hover:text-blue-600"
              >
                {item}
              </a>
            ))}
            {hasResume && (
              <a
                href={portfolioData.profile.links.resume}
                download
                className="arcade-button rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Download Resume
              </a>
            )}
          </nav>
          <button
            type="button"
            className="rounded-lg border border-slate-200 p-2 lg:hidden"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {mobileOpen && (
          <nav className="border-t border-slate-200 px-5 py-4 lg:hidden" aria-label="Mobile navigation">
            <div className="flex flex-col gap-4">
              {['Pipeline', 'Projects', 'Skills', 'Ask', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMobileOpen(false)}
                  className="nav-link text-sm font-medium text-slate-700"
                >
                  {item}
                </a>
              ))}
              {hasResume && (
                <a
                  href={portfolioData.profile.links.resume}
                  download
                  className="arcade-button rounded-lg bg-blue-600 px-4 py-2 text-center text-sm font-semibold text-white"
                >
                  Download Resume
                </a>
              )}
            </div>
          </nav>
        )}
      </header>

      <main id="top">
        <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 pt-16 lg:grid-cols-[1.25fr_.75fr] lg:px-8 lg:pb-28 lg:pt-24">
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.22em] text-blue-600">
              {portfolioData.hero.eyebrow}
            </p>
            <h1 className="mt-6 max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              {portfolioData.hero.headline}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              {portfolioData.hero.subheadline}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="arcade-button inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Explore Projects <ArrowRight size={16} />
              </a>
              <a
                href="#ask"
                className="arcade-button rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:border-blue-300 hover:text-blue-700"
              >
                Ask My Portfolio
              </a>
              {hasGithub && (
                <a
                  href={portfolioData.profile.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 hover:text-blue-700"
                >
                  <ExternalLink size={18} /> GitHub
                </a>
              )}
              {hasLinkedin && (
                <a
                  href={portfolioData.profile.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 hover:text-blue-700"
                >
                  <ExternalLink size={18} /> LinkedIn
                </a>
              )}
            </div>
          </div>

          <aside
            className="tilt-card rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_12px_40px_rgba(15,23,42,.07)]"
            onMouseMove={tiltCard}
            onMouseLeave={resetTilt}
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div>
                <p className="font-mono text-[10px] tracking-widest text-slate-500">
                  CANDIDATE SUMMARY
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-900">
                  Evidence snapshot
                </p>
              </div>
              <span className="status-dot h-2 w-2 rounded-full bg-emerald-500" />
            </div>
            <div className="mt-4 grid grid-cols-2 rounded-lg bg-slate-100 p-1">
              {(['AI / ML', 'Software Engineering'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSummaryTab(tab)}
                  className={`rounded-md px-3 py-2 text-xs font-semibold ${
                    summaryTab === tab
                      ? 'bg-white text-blue-700 shadow-sm'
                      : 'text-slate-500'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            {summaryTab === 'AI / ML' ? (
              <div className="mt-5 space-y-5">
                <div>
                  <p className="font-mono text-[10px] tracking-wider text-slate-500">
                    PROJECTS
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    SmartDocQ and multimodal XAI research
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] tracking-wider text-slate-500">
                    CORE STACK
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    Python, Hybrid RAG, ChromaDB, Gemini, CLIP, XAI
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] tracking-wider text-slate-500">
                    CERTIFICATIONS
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    NVIDIA Deep Learning, LLMs using Python, IIT Bombay ML workshop
                  </p>
                </div>
              </div>
            ) : (
              <div className="mt-5 space-y-5">
                <div>
                  <p className="font-mono text-[10px] tracking-wider text-slate-500">
                    PROJECT
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    SmartDocQ: full-stack document assistant; SilentCatch:
                    Python logging audit tool
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] tracking-wider text-slate-500">
                    CORE STACK
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    React, Node.js, Python, Flask, MongoDB Atlas
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] tracking-wider text-slate-500">
                    EDUCATION
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    B.Tech AI & Data Science, final year
                  </p>
                </div>
              </div>
            )}
          </aside>
        </section>

        <section id="pipeline" className="border-y border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold tracking-[0.22em] text-blue-600">
                ENGINEERING PIPELINE
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950">
                A repeatable path from problem to software.
              </h2>
            </div>
            <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 md:grid-cols-2 lg:grid-cols-4">
              {portfolioData.pipeline.map((step) => (
                <article key={step.number} className="pipeline-card bg-white p-6">
                  <p className="font-mono text-xs text-blue-600">
                    {step.number} // {step.title}
                  </p>
                  <p className="mt-5 text-sm leading-6 text-slate-600">
                    {step.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs font-semibold tracking-[0.22em] text-blue-600">
                PROJECT LEDGER
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950">
                Proof of work
              </h2>
            </div>
            <div className="flex flex-wrap gap-2" aria-label="Project filters">
              {filters.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${
                    filter === item
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-slate-300 bg-white text-slate-600 hover:border-blue-300'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="tilt-card overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_8px_28px_rgba(15,23,42,.05)]"
                onMouseMove={tiltCard}
                onMouseLeave={resetTilt}
              >
                <div className="border-b border-slate-200 md:h-36">
                  <ProjectVisual project={project} />
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-xs text-blue-600">{project.id}</p>
                      <h3 className="mt-2 text-xl font-bold text-slate-950">
                        {project.title}
                      </h3>
                    </div>
                    {project.status && (
                      <span className="status-in-progress rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 font-mono text-[10px] text-amber-700">
                        {project.status}
                      </span>
                    )}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.domains.map((domain) => (
                      <span
                        key={domain}
                        className="tech-pill rounded-md bg-slate-100 px-2 py-1 font-mono text-[10px] text-slate-600"
                      >
                        {domain}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Problem
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {project.problem}
                    </p>
                  </div>
                  <div className="mt-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      What it does
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {project.cardSummary}
                    </p>
                  </div>
                  {project.stack.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.stack.map((item) => (
                        <span
                          key={item}
                          className="tech-pill rounded-md border border-slate-200 px-2.5 py-1 font-mono text-[10px] text-slate-600"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="arcade-button inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                    >
                      Case Study <ArrowRight size={14} />
                    </button>
                    {validLink(project.github) && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:border-blue-300"
                      >
                        <ExternalLink size={14} /> GitHub
                      </a>
                    )}
                    {validLink(project.liveDemo) && (
                      <a
                        href={project.liveDemo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:border-blue-300"
                      >
                        <ExternalLink size={14} /> Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="border-y border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
            <p className="font-mono text-xs font-semibold tracking-[0.22em] text-blue-600">
              SKILLS MATRIX
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950">
              Skills tied to evidence where it exists.
            </h2>
            <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 md:grid-cols-2">
              {portfolioData.skillGroups.map((group) => (
                <article key={group.title} className="bg-white p-6">
                  <h3 className="font-mono text-xs font-semibold tracking-wider text-slate-500">
                    {group.title.toUpperCase()}
                  </h3>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill.name}
                        className="skill-chip inline-flex items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700"
                        data-projects={skill.projectIds?.join(', ')}
                      >
                        {skill.name}
                        {skill.projectIds?.map((id) => (
                          <button
                            key={id}
                            type="button"
                            onClick={() =>
                              setSelectedProject(
                                portfolioData.projects.find(
                                  (project) => project.id === id,
                                ) ?? null,
                              )
                            }
                            className="font-mono text-[10px] font-semibold text-blue-600 hover:underline"
                          >
                            {id}
                          </button>
                        ))}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[.7fr_1.3fr]">
            <div>
              <p className="font-mono text-xs font-semibold tracking-[0.22em] text-blue-600">
                CERTIFICATIONS
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950">
                Learning log
              </h2>
            </div>
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {portfolioData.certifications.map((certification, index) => (
                <div key={certification} className="flex gap-5 py-5">
                  <span className="font-mono text-xs text-blue-600">
                    0{index + 1}
                  </span>
                  <p className="font-medium text-slate-700">{certification}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {portfolioData.internships.length > 0 && (
          <section className="border-y border-slate-200 bg-white">
            <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
              <p className="font-mono text-xs font-semibold tracking-[0.22em] text-blue-600">
                INTERNSHIPS
              </p>
              <div className="mt-8 space-y-5">
                {portfolioData.internships.map((internship) => (
                  <article key={`${internship.company}-${internship.role}`} className="rounded-xl border border-slate-200 p-6">
                    <h3 className="text-lg font-bold text-slate-900">
                      {internship.role} · {internship.company}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-slate-500">
                      {internship.dates}
                    </p>
                    <ul className="mt-4 space-y-2 text-sm text-slate-600">
                      {internship.work.map((point) => (
                        <li key={point}>• {point}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        <section id="ask" className="border-y border-slate-200 bg-slate-950 text-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 lg:grid-cols-[.7fr_1.3fr] lg:px-8">
            <div>
              <p className="font-mono text-xs font-semibold tracking-[0.22em] text-blue-400">
                ASK MY PORTFOLIO
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight">
                Grounded answers, no API key.
              </h2>
              <p className="mt-4 text-sm leading-6 text-slate-400">
                Questions are matched against the portfolio data. Unknown details are
                explicitly identified.
              </p>
            </div>
            <div className="rounded-xl border border-slate-700 bg-slate-900 p-5">
              <div className="flex flex-wrap gap-2">
                {portfolioData.presets.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => ask(preset)}
                    className="arcade-button rounded-full border border-slate-700 px-3 py-2 text-xs text-slate-300 hover:border-blue-500 hover:text-blue-300"
                  >
                    {preset}
                  </button>
                ))}
              </div>
              <form
                className="mt-5 flex gap-2"
                onSubmit={(event) => {
                  event.preventDefault()
                  ask(askText)
                }}
              >
                <label htmlFor="portfolio-question" className="sr-only">
                  Ask a question about Samiksha
                </label>
                <input
                  id="portfolio-question"
                  value={askText}
                  onChange={(event) => setAskText(event.target.value)}
                  placeholder="Ask about projects, skills or education..."
                  className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="arcade-button rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-500"
                >
                  Ask
                </button>
              </form>
              {answer && (
                <div className="mt-5 rounded-lg border border-slate-700 bg-slate-950 p-4">
                  <p className="font-mono text-[10px] tracking-wider text-blue-400">
                    GROUNDED RESPONSE
                  </p>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{answer}</p>
                </div>
              )}
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 md:p-10">
            <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-xs font-semibold tracking-[0.22em] text-blue-600">
                  CONTACT
                </p>
                <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950">
                  Let’s discuss a useful problem.
                </h2>
              </div>
              <div className="flex flex-wrap gap-3">
                {hasEmail && (
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="arcade-button inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                  >
                    {copied ? <Check size={17} /> : <Copy size={17} />}
                    {copied ? 'Copied' : 'Copy Email'}
                  </button>
                )}
                {hasGithub && (
                  <a
                    href={portfolioData.profile.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-700"
                  >
                    <ExternalLink size={17} /> GitHub
                  </a>
                )}
                {hasLinkedin && (
                  <a
                    href={portfolioData.profile.links.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-700"
                  >
                    <ExternalLink size={17} /> LinkedIn
                  </a>
                )}
                {hasResume && (
                  <a
                    href={portfolioData.profile.links.resume}
                    download
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-700"
                  >
                    Resume
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 px-5 py-8 text-center font-mono text-[10px] tracking-wider text-slate-500">
        © 2026 {portfolioData.profile.name} // BUILT WITH
        REACT, TYPESCRIPT & TAILWIND
      </footer>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  )
}

export default App
