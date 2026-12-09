import React, { useEffect, useRef, useState } from 'react'
import { Command } from 'cmdk'
import { createRoot } from 'react-dom/client'
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Check, ChevronLeft, ChevronRight, Code2, Download, FileBadge, Github, GraduationCap, Instagram, Linkedin, Mail, Menu, Pause, Phone, Play, Rocket, RotateCw, Search, Trophy, Volume2, VolumeX, X } from 'lucide-react'
import { activities, asset, internships, personal, skills, socials } from './portfolio'
import { credentials, projects } from './work'
import './style.css'

const nav = [
  ['home', 'Home'], ['about', 'About'], ['education', 'Education'], ['skills', 'Skills'],
  ['projects', 'Projects'], ['internships', 'Internships'], ['certifications', 'Certifications'],
  ['coding', 'Coding'], ['contact', 'Contact'],
]

function Resume() {
  return personal.resume && <a className="button secondary" href={personal.resume} download><Download size={16}/> Resume</a>
}

function Header({ onContact, onSearch }) {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  useEffect(() => {
    function update() {
      const current = [...nav].reverse().find(([id]) => document.getElementById(id).getBoundingClientRect().top < innerHeight * .36)
      setActive(current?.[0] ?? 'home')
    }
    update()
    addEventListener('scroll', update, { passive: true })
    addEventListener('resize', update)
    return () => {
      removeEventListener('scroll', update)
      removeEventListener('resize', update)
    }
  }, [])
  return <header className="header">
    <a className="wordmark" href="#home" onClick={() => setOpen(false)}>harini<span>.</span></a>
    <button className="menu icon" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    <nav id="navigation" aria-label="Main navigation" className={open ? 'open' : ''}>
      {nav.map(([id, label]) => <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}>{label}</a>)}
      <Resume/>
    </nav>
    <button className="header-call" aria-label="Search portfolio" aria-haspopup="dialog" aria-keyshortcuts="Control+K Meta+K" onClick={onSearch}><Search size={17} aria-hidden="true"/></button>
    <button className="header-call" aria-label="Open contact form" aria-haspopup="dialog" onClick={() => {
      setOpen(false)
      onContact()
    }}><Phone size={16} aria-hidden="true"/></button>
  </header>
}

function Heading({ label, children }) {
  const reduced = useReducedMotion()
  return <motion.div className="heading" initial={reduced ? false : { y: 15 }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: .45 }}>
    <p className="eyebrow">{label}</p><h2>{children}</h2>
  </motion.div>
}

function Hero() {
  const reduced = useReducedMotion()
  return <section id="home" className="hero wrap">
    <motion.div className="intro" initial={reduced ? false : { y: 18 }} animate={{ y: 0 }} transition={{ duration: .55 }}>
      <p className="eyebrow"><span className="dot"/> AI / ML & Full-Stack Development</p>
      <h1>Harini <em>C.</em></h1>
      <p className="tagline">I build software for everyday problems.</p>
      <p className="lede">Computer science engineering student working across AI, machine learning, and full-stack development.</p>
      <div className="actions"><a className="button" href="#projects">Explore projects</a><Resume/><a className="button secondary" href="#contact">Get in touch</a></div>
    </motion.div>
    <HeroBlinds/>
    <div className="hero-foot"><a href="#about"><ArrowDown size={16}/> About me</a><a href={socials[0][1]}><Github size={17}/> GitHub</a></div>
  </section>
}

function HeroBlinds() {
  const [amount, setAmount] = useState(0)
  const drag = useRef(null)
  const open = amount >= .85

  function stop(event) {
    if (!drag.current) return
    const { y, start } = drag.current
    drag.current = null
    if (event.type === 'pointercancel') {
      setAmount(start)
    } else if (Math.abs(event.clientY - y) > 6) {
      const distance = event.clientY - y
      setAmount(distance > 25 ? 1 : distance < -25 ? 0 : start)
    }
  }

  return <div className="hero-blinds">
    <div className={'window' + (open ? ' window-open' : '')}>
      <div className="bio" id="hero-introduction" aria-hidden={!open}>
        <p className="eyebrow">{personal.school}</p>
        <h2>Curious by nature.<br/>An engineer in the making.</h2>
        <p>I enjoy turning ideas into practical software, from web apps to machine learning experiments.</p>
      </div>
      <div className="slats" aria-hidden="true">{Array.from({ length: 14 }, (_, i) => <i key={i} style={{ transform: 'rotateX(' + amount * 86 + 'deg)', transitionDelay: i * 9 + 'ms' }}/>)}</div>
      <div className="cord" aria-hidden="true" onPointerDown={event => {
        drag.current = { y: event.clientY, start: amount }
        event.currentTarget.setPointerCapture(event.pointerId)
      }} onPointerMove={event => {
        if (drag.current) setAmount(Math.min(1, Math.max(0, drag.current.start + (event.clientY - drag.current.y) / 100)))
      }} onPointerUp={stop} onPointerCancel={stop}><span/></div>
    </div>
    <button className="button secondary blinds-toggle" aria-controls="hero-introduction" aria-expanded={open}
      onClick={() => setAmount(open ? 0 : 1)}>{open ? 'Close blinds' : 'Open blinds'}</button>
  </div>
}

function About() {
  return <section id="about" className="wrap split">
    <Heading label="About me">Beyond the classroom</Heading>
    <div className="about-copy">
      <p>{personal.bio}</p>
      <p>My interests include data structures, algorithms, and building software that can grow with its users.</p>
    </div>
  </section>
}

function Education() {
  return <section id="education" className="wrap education">
    <Heading label="Education">Academic journey</Heading>
    <div className="academic"><div><GraduationCap size={28}/><h3>{personal.school}</h3><p>{personal.degree}</p>{personal.period && <p>{personal.period}</p>}</div><div className="grade"><strong>{personal.cgpa}</strong><span>CGPA</span></div></div>
  </section>
}

function Skills({ onProject }) {
  const [selection, setSelection] = useState('Python')
  const [hovered, setHovered] = useState(null)
  const current = hovered ?? selection
  const related = projects.filter(project => project.stack.includes(current))
  return <section id="skills" className="wrap">
    <Heading label="Technical skills">My toolbox</Heading>
    <div className="toolbox">
      <div>{skills.map(([group, tools]) => <div className="skill-row" key={group}><h3>{group}</h3><div className="chips">{tools.map(tool => <button key={tool} aria-pressed={selection === tool} onMouseEnter={() => setHovered(tool)} onMouseLeave={() => setHovered(null)} onClick={() => setSelection(tool)}>{tool}</button>)}</div></div>)}</div>
      <aside className="skill-detail"><Code2/><h3>{current}</h3><p>Related portfolio projects</p>{related.length ? related.map(project => <button className="text-link" key={project.title} onClick={() => onProject(projects.indexOf(project))}>{project.title}</button>) : <p>Projects using this technology aren’t listed here yet.</p>}</aside>
    </div>
  </section>
}

const cycle = (index) => (index + projects.length) % projects.length

function Projects({ onProject, dialogOpen }) {
  const [position, setPosition] = useState(0)
  const [offset, setOffset] = useState(0)
  const reduced = useReducedMotion()
  const section = useRef(null)
  const [playing, setPlaying] = useState(true)
  const [inView, setInView] = useState(false)
  const [phase, setPhase] = useState(0)
  const progress = useRef(0)
  const [engaged, setEngaged] = useState(false)
  const pointer = useRef(null)
  const suppressClick = useRef(false)
  const active = ((position % projects.length) + projects.length) % projects.length
  const featured = projects[active]

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting))
    observer.observe(section.current)
    return () => observer.disconnect()
  }, [])

  const rotating = playing && !reduced && inView && !engaged && !dialogOpen
  useEffect(() => {
    if (!rotating) return
    let previous
    let frame
    function animate(now) {
      if (previous !== undefined && !document.hidden) {
        progress.current += Math.min(now - previous, 50) / 3200
        if (progress.current >= 1) {
          progress.current -= 1
          setPosition(current => current + 1)
        }
        setPhase(progress.current)
      }
      previous = now
      frame = requestAnimationFrame(animate)
    }
    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [rotating])

  function rotateBy(steps) {
    progress.current = 0
    setPhase(0)
    setPosition(current => current + steps)
  }

  function endDrag(event) {
    const gesture = pointer.current
    if (!gesture || gesture.id !== event.pointerId) return
    pointer.current = null
    setEngaged(false)
    suppressClick.current = gesture.moved
    setOffset(0)
    if (event.type !== 'pointercancel' && gesture.moved) {
      const distance = gesture.x - event.clientX
      if (Math.abs(distance) >= 32) rotateBy(Math.sign(distance) * Math.max(1, Math.round(Math.abs(distance) / 130)))
    }
  }

  return <section id="projects" className="projects" ref={section}>
    <div className="wrap project-head">
      <Heading label="Projects">Selected work</Heading>
      <div className="carousel-controls">
        <span aria-live={rotating ? 'off' : 'polite'}>{active + 1} / {projects.length}</span>
        {!reduced && <button className="icon" aria-label={playing ? 'Pause automatic rotation' : 'Play automatic rotation'} onClick={() => setPlaying(!playing)}>
          {playing ? <Pause size={18}/> : <Play size={18}/>}
        </button>}
        <button className="icon" aria-label="Previous project preview" onClick={() => rotateBy(-1)}><ChevronLeft/></button>
        <button className="icon" aria-label="Next project preview" onClick={() => rotateBy(1)}><ChevronRight/></button>
      </div>
    </div>
    <div className="orbit" role="group" aria-label="3D project gallery" onKeyDown={event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
      event.preventDefault()
      rotateBy(event.key === 'ArrowLeft' ? -1 : 1)
      const gallery = event.currentTarget
      requestAnimationFrame(() => gallery.querySelector('.is-featured')?.focus({ preventScroll: true }))
    }} onPointerDown={event => {
      if (!event.isPrimary || event.button !== 0) return
      setEngaged(true)
      suppressClick.current = false
      pointer.current = { id: event.pointerId, x: event.clientX, moved: false }
    }} onPointerMove={event => {
      const gesture = pointer.current
      if (!gesture || gesture.id !== event.pointerId) return
      const distance = gesture.x - event.clientX
      if (!gesture.moved && Math.abs(distance) < 8) return
      if (!gesture.moved) event.currentTarget.setPointerCapture(event.pointerId)
      gesture.moved = true
      setOffset(distance / 130)
    }} onPointerUp={endDrag} onPointerCancel={endDrag} onLostPointerCapture={event => { if (event.target === event.currentTarget) endDrag(event) }} onPointerLeave={event => {
      if (pointer.current && !pointer.current.moved) endDrag(event)
    }}>
      <div className="orbit-shadow" aria-hidden="true"/>
      <div className={'orbit-cards' + (rotating || offset ? ' is-moving' : '')}>
        {projects.map((project, index) => {
          const angle = (index - position - phase - offset) * 2 * Math.PI / projects.length
          const side = Math.sin(angle)
          const depth = Math.cos(angle)
          const foreground = index === active
          const style = {
            '--side': side,
            '--height': depth * .5 - side * .3,
            '--depth': depth,
            '--turn': side * -54 + 'deg',
            '--lean': side * 9 - 5 + 'deg',
            '--light': .73 + (depth + 1) * .135,
          }
          return <button key={project.title} className={'orbit-card' + (foreground ? ' is-featured' : '')} style={style}
            tabIndex={foreground ? 0 : -1} aria-label={'Open ' + project.title}
            onClick={event => {
              if (suppressClick.current && event.detail !== 0) return
              onProject(index, event.currentTarget.getBoundingClientRect())
            }}>
            {project.img ? <img draggable="false" loading="lazy" src={asset(project.img)} alt=""/> : <span className="project-flow" aria-hidden="true">
              <span className="flow-title">{project.title}</span>
              {project.flow?.map(step => <span key={step}>{step}</span>)}
            </span>}
          </button>
        })}
      </div>
    </div>
    <div className="wrap project-selection">
      <div aria-live={rotating ? 'off' : 'polite'}><p className="eyebrow">{featured.tag}</p><h3>{featured.title}</h3></div>
      <div className="project-actions"><p>Drag or swipe to browse</p><button className="button" onClick={() => onProject(active)}>View project</button></div>
    </div>
  </section>
}

function Dialog({ children, close, kind, label, initialFocus, style }) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    const trigger = document.activeElement
    dialog.showModal()
    if (initialFocus) dialog.querySelector(initialFocus)?.focus({ preventScroll: true })
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.body.style.overflow = overflow
      if (initialFocus) trigger?.focus({ preventScroll: true })
    }
  }, [initialFocus])
  return <dialog ref={ref} className={kind} style={style} aria-label={label} onCancel={event => { event.preventDefault(); close() }}>
    <button className="icon close" aria-label="Close dialog" onClick={close}><X/></button>
    {children}
  </dialog>
}

function ProjectDetails({ index, update, close, origin }) {
  const reveal = origin && {
    '--case-origin': 'inset(' + Math.max(0, origin.top) + 'px ' +
      Math.max(0, innerWidth - origin.right) + 'px ' +
      Math.max(0, innerHeight - origin.bottom) + 'px ' +
      Math.max(0, origin.left) + 'px round 14px)',
  }
  const project = projects[index]
  const title = useRef(null)
  function select(next) {
    update(cycle(next))
    title.current.focus()
    title.current.closest('dialog').scrollTop = 0
  }
  return <Dialog kind={reveal ? 'case-study case-morph' : 'case-study'} style={reveal} label={project.title} close={close} initialFocus=".case-inner h2">
    <div className="case-inner">
      <aside className="case-rail" aria-label="Project information">
        <p className="eyebrow">{project.tag}</p>
        <h2 ref={title} tabIndex={-1}>{project.title}</h2>
        <div className="case-stack">
          <h3>Technology stack</h3>
          <ul>{project.stack.map(tool => <li key={tool}>{tool}</li>)}</ul>
        </div>
        {(project.github || project.demo) && <div className="case-links">
          {project.github && <a href={project.github}><Github size={17}/> View repository</a>}
          {project.demo && <a href={project.demo}>Live demo <ArrowUpRight size={16}/></a>}
        </div>}
      </aside>
      <div className="case-notebook">
        <section className="case-entry">
          <h3>Overview</h3>
          <p>{project.desc}</p>
          {project.img && <figure className="case-figure">
            <img className="case-image" src={asset(project.img)} alt={project.title + ' project preview'}/>
          </figure>}
        </section>
        {[[ 'Problem', project.problem ], [ 'Solution', project.solution ], [ 'My contribution', project.contribution ], ['Challenges and solutions', project.challenges]].map(([label, description]) => description && <section className="case-entry" key={label}><h3>{label}</h3><p>{description}</p></section>)}
        <section className="case-entry"><h3>Features</h3><ul className="case-checklist">
          {project.features.map(feature => <li key={feature}><Check size={17} aria-hidden="true"/>{feature}</li>)}
        </ul></section>
        {project.flow && <section className="case-entry"><h3>Architecture &amp; workflow</h3><ol className="case-flow">
          {project.flow.map(step => <li key={step}>{step}</li>)}
        </ol></section>}
        <div className="page-controls"><button className="button secondary" onClick={() => select(index - 1)}><ChevronLeft size={18}/> Previous project</button><button className="button secondary" onClick={() => select(index + 1)}>Next project <ChevronRight size={18}/></button></div>
      </div>
    </div>
  </Dialog>
}

const internshipBrands = {
  'IIT Ropar': { logo: 'iit-ropar.png', color: '#111d37', tint: '#ffe4a3', theme: 'badge-ropar' },
  'Hinelix Technologies': { logo: 'hinelix.png', color: '#234eaa', tint: '#e3edff' },
  'Prodigy Infotech': { logo: 'prodigy.svg', color: '#a81855', tint: '#fbe3ef' },
}

function InternshipBadge({ job, brand }) {
  const [flipped, setFlipped] = useState(false)
  const flip = () => setFlipped(current => !current)

  return <div className="badge-sleeve">
    <div className={'badge-flip' + (flipped ? ' is-flipped' : '')} onClick={event => {
      if (!event.target.closest('a')) flip()
    }}>
      <article className="badge-front badge-face" inert={flipped}>
        <div className="badge-brand">
          <img className="badge-logo" src={asset(brand.logo)} alt=""/>
          <h3>{job.company}</h3>
        </div>
        <div className="badge-identity">
          <figure className="badge-photo">
            <img className="badge-portrait" src={asset('harini-badge.png')} alt=""/>
            <figcaption>{personal.name}</figcaption>
          </figure>
          <div className="badge-role"><strong>{job.role}</strong><span>{job.date}</span></div>
        </div>
      </article>
      <article className="badge-back badge-face" inert={!flipped}>
        <h3>{job.company}</h3>
        <div className="badge-details">
          <p>{job.description}</p>
          <ul aria-label="Technologies">{job.stack.split(' · ').map(tool => <li key={tool}>{tool}</li>)}</ul>
          {job.certificate && <a className="text-link" href={job.certificate}>View certificate</a>}
        </div>
      </article>
    </div>
    <button className="badge-flip-control" type="button" onClick={flip} aria-label={(flipped ? 'Show front of ' : 'Show details for ') + job.company}>
      <RotateCw size={16} aria-hidden="true"/> {flipped ? 'Show front' : 'Flip for details'}
    </button>
  </div>
}

function Internships({ selected, setSelected }) {
  const reducedMotion = useReducedMotion()
  const job = internships[selected]
  const brand = internshipBrands[job.company]

  return <section id="internships" className="wrap">
    <Heading label="Internships">Learning by building</Heading>
    <div className="internship-display" style={{ '--badge-color': brand.color, '--badge-tint': brand.tint }}>
      <div className="badge-stage" aria-live="polite" aria-atomic="true">
        <AnimatePresence initial={false} mode={reducedMotion ? 'sync' : 'wait'}>
          <motion.div key={job.company} className={brand.theme ? 'hanging-badge ' + brand.theme : 'hanging-badge'}
            style={{ '--badge-color': brand.color, '--badge-tint': brand.tint }}
            initial={reducedMotion ? false : { y: -150, rotateZ: 15, rotateY: 28, opacity: 0 }}
            animate={reducedMotion ? { opacity: 1 } : {
              y: 0, rotateZ: -3, rotateY: -8, opacity: 1,
              transition: { type: 'spring', stiffness: 230, damping: 18, opacity: { duration: .2 } },
            }}
            exit={reducedMotion ? undefined : {
              y: -148, rotateZ: -17, rotateY: -24, opacity: 0,
              transition: { duration: .27, ease: 'easeIn' },
            }}>
            <span className="badge-strap" aria-hidden="true"/>
            <span className="badge-clip" aria-hidden="true"/>
            <InternshipBadge job={job} brand={brand}/>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="internship-dock" role="group" aria-label="Choose an internship">
        {internships.map((entry, index) => <button type="button" key={entry.company}
          aria-label={entry.company} title={entry.company} aria-pressed={index === selected}
          onClick={() => setSelected(index)}>
          <img src={asset(internshipBrands[entry.company].logo)} alt=""/>
        </button>)}
      </div>
    </div>
  </section>
}

function CertificatePage({ certificate }) {
  return <div className="certificate-book-page">
    <h3>{certificate.name}</h3>
    {certificate.issuer && <p>{certificate.issuer}</p>}
    <p className="certificate-date">{certificate.date}</p>
    {certificate.grade && <p>Grade {certificate.grade}</p>}
    {certificate.distinction && <p>{certificate.distinction}</p>}
    {certificate.certificatePreview && <img className="certificate-original-preview" src={certificate.certificatePreview} alt={certificate.name + ' certificate'}/>}
    {certificate.certificate && <a className="text-link" href={certificate.certificate}>View original certificate <ArrowUpRight size={16} aria-hidden="true"/></a>}
  </div>
}

function Credentials() {
  const [index, setIndex] = useState(0)
  const [turning, setTurning] = useState(null)
  const reduced = useReducedMotion()
  const certificate = credentials[index]
  const next = turning && credentials[turning.index]
  const forward = turning?.step === 1

  function turn(step) {
    const target = index + step
    if (turning || target < 0 || target >= credentials.length) return
    if (reduced) setIndex(target)
    else setTurning({ index: target, step })
  }

  function finishTurn() {
    if (!turning) return
    setIndex(turning.index)
    setTurning(null)
  }

  return <section id="certifications" className="wrap">
    <Heading label="Certifications">Certificate diary</Heading>
    <div className="certificate-book">
      <article className="certificate-spread" aria-live="polite">
        <span className="certificate-bookmark" aria-hidden="true"/>
        <div className="certificate-seal-page" aria-hidden="true">
          <div className="certificate-seal">
            {certificate.img ? <img src={asset(certificate.img)} alt="" loading="lazy"/> : <FileBadge size={34}/>}
            <span>{certificate.date.slice(-4)}</span>
          </div>
        </div>
        <div className="certificate-leaf-stack">
          <div className="certificate-base-leaf" inert={Boolean(turning)}><CertificatePage certificate={certificate}/></div>
          {turning && <>
            {forward && <div className="certificate-next-leaf" inert><CertificatePage certificate={next}/></div>}
            <div className="certificate-turning-leaf" data-turn={forward ? 'forward' : 'back'}
              inert onAnimationEnd={event => { if (event.target === event.currentTarget) finishTurn() }}>
              <div className="certificate-leaf-front"><CertificatePage certificate={forward ? certificate : next}/></div>
              <div className="certificate-leaf-back"/>
            </div>
          </>}
          <div className="certificate-book-controls">
            <button className="icon" type="button" aria-label="Previous certificate" disabled={index === 0} aria-disabled={!!turning || index === 0} onClick={() => turn(-1)}><ChevronLeft size={19}/></button>
            <span aria-live="polite">{index + 1} / {credentials.length}</span>
            <button className="icon" type="button" aria-label="Next certificate" disabled={index === credentials.length - 1} aria-disabled={!!turning || index === credentials.length - 1} onClick={() => turn(1)}><ChevronRight size={19}/></button>
          </div>
        </div>
      </article>
    </div>
  </section>
}

const codingProfiles = [
  { name: 'GitHub', handle: '@C-Harini', icon: Github, accent: 'mint' },
  { name: 'LeetCode', handle: '@josh_naa', icon: Code2, accent: 'amber' },
  { name: 'SkillRack', handle: 'C Harini', icon: Trophy, accent: 'blue' },
]

const githubSnapshot = { public_repos: 50, followers: 3 }
const codingSnapshotDate = '5 Dec 2026'
const leetCodeSnapshotRank = 394944

const skillRackSnapshot = {
  summary: [['Rank', 522], ['Level', '0/10'], ['Gold', 0], ['Silver', 0], ['Bronze', 1809]],
  programs: [['Programs solved', 2990], ['Code Test', 34], ['Code Track', 1648], ['DC', 488], ['DT', 426], ['Code Tutor', 394]],
  languages: [['C', 1524], ['Java', 575], ['CPP23', 482], ['Python3', 355], ['SQL', 53], ['CPP', 1]],
  certificates: 38,
}

function ProfileStats({ stats }) {
  return <dl className="coding-stats">{stats.map(([label, value]) => <div key={label}>
    <dt>{label}</dt><dd>{value.toLocaleString('en-US')}</dd>
  </div>)}</dl>
}

function SkillRackScorecard() {
  const { summary, programs, languages, certificates } = skillRackSnapshot
  const highest = languages[0][1]
  return <div className="skillrack-scorecard">
    <h4>Programming summary</h4>
    <ProfileStats stats={summary}/>
    <h4>Program counts</h4>
    <ProfileStats stats={programs}/>
    <h4>Languages</h4>
    <ul className="skillrack-languages">
      {languages.map(([language, count]) => <li key={language}>
        <span>{language}</span>
        <span className="skillrack-track" aria-hidden="true"><span style={{ width: (count / highest * 100) + '%' }}/></span>
        <strong>{count.toLocaleString('en-US')}</strong>
      </li>)}
    </ul>
    <p className="skillrack-certificates"><Trophy size={19} aria-hidden="true"/> {certificates} certificates listed on SkillRack</p>
  </div>
}

function Coding() {
  const [openProfile, setOpenProfile] = useState(null)
  const [launching, setLaunching] = useState(null)
  const launchTimer = useRef(null)
  const launchAudio = useRef(null)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const reducedMotion = useReducedMotion()

  useEffect(() => () => {
    window.clearTimeout(launchTimer.current)
    launchAudio.current?.pause()
  }, [])
  const [github, setGithub] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    fetch('https://api.github.com/users/C-Harini', { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error('GitHub profile unavailable')
        return response.json()
      })
      .then(data => {
        if (Number.isInteger(data.public_repos) && Number.isInteger(data.followers)) setGithub(data)
      })
      .catch(() => {
        // Keep the dated snapshot when the API is unavailable.
      })
    return () => controller.abort()
  }, [])

  const githubCounts = github ?? githubSnapshot
  const profileUrl = socials.find(([name]) => name === openProfile)?.[1]

  function launchProfile(name) {
    if (launchTimer.current !== null) return
    function openDestination() {
      launchTimer.current = null
      launchAudio.current?.pause()
      setLaunching(null)
      if (name !== 'SkillRack') {
        const url = socials.find(([label]) => label === name)[1]
        const popup = window.open('', '_blank', 'popup,width=760,height=680')
        if (popup) {
          popup.opener = null
          popup.location.replace(url)
          return
        }
      }
      setOpenProfile(name)
    }

    if (soundEnabled && !reducedMotion) {
      const audio = launchAudio.current ?? new Audio(asset('sts131-launch.mp3'))
      launchAudio.current = audio
      audio.currentTime = 0
      audio.volume = .45
      audio.play().catch(() => {})
    }

    if (reducedMotion) {
      openDestination()
    } else {
      setLaunching(name)
      launchTimer.current = window.setTimeout(openDestination, 1750)
    }
  }

  return <section id="coding" className="wrap">
    <div className="coding-heading">
      <Heading label="Coding profiles">Code in the open</Heading>
      {!reducedMotion && <button type="button" className="icon" aria-label="Launch sound" aria-pressed={soundEnabled}
        onClick={() => { if (soundEnabled) launchAudio.current?.pause(); setSoundEnabled(!soundEnabled) }}>
        {soundEnabled ? <Volume2 size={20}/> : <VolumeX size={20}/>}
      </button>}
    </div>
    {launching && <div className="coding-launch-scene" aria-hidden="true">
      <div className="coding-launch-smoke"/>
      <div className="coding-launch-ship">
        <span className="coding-launch-fins"/>
        <span className="coding-launch-body"><span/></span>
        <span className="coding-launch-flame"/>
      </div>
    </div>}
    <div className="coding-tiles">
      {codingProfiles.map(({ name, handle, icon: Icon, accent }) => {
        const content = <>
          <span className="coding-glyph"><Icon size={36} aria-hidden="true"/><span className="coding-tile-open" aria-hidden="true"><Rocket size={15}/></span></span>
          <span className="coding-tile-name">{name}</span>
          <span className="coding-tile-handle">{handle}</span>
          <span className="coding-tile-detail">{name === 'GitHub' ? 'No public platform rank'
            : 'Rank #' + (name === 'SkillRack' ? skillRackSnapshot.summary[0][1] : leetCodeSnapshotRank).toLocaleString('en-US')}</span>
          {name !== 'GitHub' && <small>Snapshot · {codingSnapshotDate}</small>}
        </>
        return <button key={name} id={'coding-' + name.toLowerCase()} type="button" className={'coding-tile' + (launching === name ? ' is-launching' : '')} data-accent={accent}
          aria-label={'Open ' + name + ' profile'} aria-haspopup={name === 'SkillRack' ? 'dialog' : undefined} onClick={() => launchProfile(name)}>{content}</button>
      })}
    </div>
    {openProfile && <Dialog kind="coding-profile-preview" label={openProfile + ' profile'} close={() => setOpenProfile(null)}>
      <div className="coding-profile-preview-title">
        <h3>{openProfile} profile</h3>
        <a href={profileUrl} target="_blank" rel="noopener noreferrer">Open in new tab <ArrowUpRight size={15} aria-hidden="true"/></a>
      </div>
      {openProfile === 'SkillRack' ? <>
        <iframe title="Original SkillRack profile" src={profileUrl} sandbox="allow-scripts allow-same-origin" referrerPolicy="no-referrer"/>
        <details className="skillrack-snapshot"><summary>Saved scorecard · {codingSnapshotDate}</summary><SkillRackScorecard/></details>
      </> : <div className="coding-profile-preview-content">
        {openProfile === 'GitHub' ? <>
          <h4><Github size={24} aria-hidden="true"/> @C-Harini</h4>
          <p>{github ? 'Live GitHub data' : 'Snapshot · ' + codingSnapshotDate}</p>
          <ProfileStats stats={ [['Public repositories', githubCounts.public_repos], ['Followers', githubCounts.followers]] }/>
          <h4>Repositories from this portfolio</h4>
          <ul>{projects.filter(project => project.github).slice(0, 4).map(project =>
            <li key={project.title}><a href={project.github} target="_blank" rel="noopener noreferrer">{project.title}</a></li>
          )}</ul>
        </> : <>
          <h4><Code2 size={24} aria-hidden="true"/> @josh_naa</h4>
          <ProfileStats stats={ [['Profile rank', leetCodeSnapshotRank]] }/>
          <p>Snapshot · {codingSnapshotDate}</p>
          <a className="button secondary" href={profileUrl} target="_blank" rel="noopener noreferrer">View LeetCode activity</a>
        </>}
      </div>}
    </Dialog>}
  </section>
}

function Activities() {
  return <section id="activities" className="wrap"><Heading label="Activities">Beyond the coursework</Heading><div className="activity-list">{activities.map(item => <article key={item.name}><span className="eyebrow">{item.date}</span><h3>{item.name}</h3><p>{item.result}</p></article>)}</div></section>
}

function Contact({ onOpen }) {
  return <section id="contact" className="contact" aria-label="Contact">
    <button className="phone-launch" onClick={onOpen} aria-label="Start a conversation" aria-haspopup="dialog">
      <svg viewBox="0 0 280 280" className="contact-ring" aria-hidden="true">
        <defs>
          <path id="contact-upper" d="M 36,140 A 104,104 0 0,1 244,140"/>
          <path id="contact-lower" d="M 36,140 A 104,104 0 0,0 244,140"/>
        </defs>
        <text textAnchor="middle"><textPath href="#contact-upper" startOffset="50%">Start a</textPath></text>
        <text textAnchor="middle"><textPath href="#contact-lower" startOffset="50%">Conversation</textPath></text>
      </svg>
      <Phone className="contact-handset" strokeWidth={1.45} aria-hidden="true"/>
    </button>
  </section>
}

const contactIcons = { GitHub: Github, LinkedIn: Linkedin, Instagram }

function ContactMessage({ close }) {
  function draft(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const body = ['Hi Harini,', '', String(form.get('message')).trim(), '', 'Name: ' + form.get('name'), 'Phone: ' + form.get('phone'), form.get('email') ? 'Email: ' + form.get('email') : ''].join('\n')
    window.location.href = 'mailto:' + personal.email + '?subject=' + encodeURIComponent('Portfolio inquiry from ' + form.get('name')) + '&body=' + encodeURIComponent(body)
  }
  return <Dialog close={close} kind="message-dialog" label="Message Harini C" initialFocus="textarea">
    <div className="message-layout">
      <div className="message-compose">
        <div className="message-letter"><Mail size={22} strokeWidth={1.6} aria-hidden="true"/></div>
        <h2>Drop me a note.</h2>
        <form className="message-form" onSubmit={draft}>
          <label>Message<textarea name="message" placeholder="What’s on your mind?" rows="4" required/></label>
          <div className="message-fields">
            <label>Name<input name="name" autoComplete="name" required pattern={'.*\\S.*'}/></label>
            <label>Phone number<input name="phone" type="tel" autoComplete="tel" required pattern={'(?=(?:[^0-9]*[0-9]){7})[+0-9 .\\(\\)\\-]{7,24}'} title="Enter a phone number using 7 to 24 characters."/></label>
          </div>
          <label>Email (optional)<input name="email" type="email" autoComplete="email"/></label>
          <button className="button message-submit" type="submit">Open email draft <ArrowUpRight size={17} aria-hidden="true"/></button>
        </form>
        <div className="socials">
          {socials.filter(([label]) => Object.hasOwn(contactIcons, label)).map(([label, url]) => {
            const Icon = contactIcons[label]
            return <a href={url} key={label} aria-label={label} title={label}><Icon size={20} aria-hidden="true"/></a>
          })}
        </div>
      </div>
    </div>
  </Dialog>
}

function PortfolioSearch({ close, openProject, jump }) {
  return <Dialog kind="portfolio-search" label="Search portfolio" close={close} initialFocus="input">
    <Command label="Search portfolio" disablePointerSelection={false}>
      <div className="portfolio-search-input"><Search size={20} aria-hidden="true"/><Command.Input placeholder="Search projects, profiles, sections…" /></div>
      <Command.List>
        <Command.Empty>No matching results.</Command.Empty>
        <Command.Group heading="Sections">
          {[...nav, ['activities', 'Activities']].map(([id, label]) =>
            <Command.Item key={id} value={'section ' + label} onSelect={() => jump(id)}>{label}</Command.Item>)}
        </Command.Group>
        <Command.Group heading="Projects">
          {projects.map((project, index) => <Command.Item key={project.title} value={project.title} keywords={project.stack}
            onSelect={() => openProject(index)}>{project.title}</Command.Item>)}
        </Command.Group>
        <Command.Group heading="Internships">
          {internships.map((job, index) => <Command.Item key={job.company} value={job.company} keywords={[job.role]}
            onSelect={() => jump('internships', index)}>{job.company}</Command.Item>)}
        </Command.Group>
        <Command.Group heading="Coding profiles">
          {codingProfiles.map(profile => <Command.Item key={profile.name} value={profile.name}
            onSelect={() => jump('coding-' + profile.name.toLowerCase())}>{profile.name}</Command.Item>)}
        </Command.Group>
      </Command.List>
    </Command>
  </Dialog>
}

function App() {
  const [project, setProject] = useState(null)
  const [projectOrigin, setProjectOrigin] = useState(null)
  const [contactOpen, setContactOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [internship, setInternship] = useState(0)

  useEffect(() => {
    function shortcut(event) {
      if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== 'k' || event.repeat) return
      event.preventDefault()
      if (searchOpen) setSearchOpen(false)
      else if (!document.querySelector('dialog[open]')) setSearchOpen(true)
    }
    addEventListener('keydown', shortcut)
    return () => removeEventListener('keydown', shortcut)
  }, [searchOpen])

  function openProject(index, origin = null) {
    setProjectOrigin(origin)
    setProject(index)
  }

  function jumpTo(id, selected) {
    if (selected !== undefined) setInternship(selected)
    setSearchOpen(false)
    requestAnimationFrame(() => {
      const target = document.getElementById(id)
      if (!target) return
      if (target.tagName !== 'BUTTON') target.tabIndex = -1
      target.focus({ preventScroll: true })
      target.scrollIntoView({ block: target.tagName === 'BUTTON' ? 'center' : 'start' })
    })
  }

  return <MotionConfig reducedMotion="user"><a className="skip" href="#home">Skip to content</a><Header onContact={() => setContactOpen(true)} onSearch={() => setSearchOpen(true)}/><main>
    <Hero/><About/><Education/><Skills onProject={openProject}/><Projects onProject={openProject} dialogOpen={project !== null || contactOpen || searchOpen}/><Internships selected={internship} setSelected={setInternship}/><Credentials/><Coding/><Activities/><Contact onOpen={() => setContactOpen(true)}/>
  </main><footer className="wrap footer"><span>© {new Date().getFullYear()} Harini C</span><a href="#home">Back to top</a></footer>
  {contactOpen && <ContactMessage close={() => setContactOpen(false)}/>}
  {searchOpen && <PortfolioSearch close={() => setSearchOpen(false)} jump={jumpTo} openProject={index => { setSearchOpen(false); openProject(index) }}/> }
  {project !== null && <ProjectDetails origin={projectOrigin} index={project} update={setProject} close={() => setProject(null)}/>}</MotionConfig>
}

createRoot(document.getElementById('root')).render(<App/>)






















