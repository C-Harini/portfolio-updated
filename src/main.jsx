import React, { useEffect, useRef, useState } from 'react'
import { Medal, Award, Film, Satellite, Database, BrainCircuit, Mic } from 'lucide-react'
import Toolbox from './Toolbox'
import GitHubCity from './GitHubCity'
import { Command } from 'cmdk'
import { createRoot } from 'react-dom/client'
import { motion, MotionConfig, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Check, ChevronDown, ChevronLeft, ChevronRight, Code2, Download, Github, Instagram, Linkedin, Mail, Ellipsis, Pause, Phone, Play, Rocket, Search, Trophy, Volume2, VolumeX, X } from 'lucide-react'
import { asset, internships, personal, socials } from './portfolio'
import InternshipSection from './Internships'
import AchievementDiary from './AchievementDiary'
import { projects } from './work'
import './style.css'
import Introductions from './Introductions'

const nav = [
  ['home', 'Home'], ['skills', 'Skills'],
  ['projects', 'Projects'], ['internships', 'Internships'], ['achievements', 'Achievements'],
  ['coding', 'Coding'], ['contact', 'Contact'],
]

function Resume() {
  return personal.resume && <a className="button secondary" href={personal.resume} download><Download size={16}/> Resume</a>
}

const primaryLinks = { skills: 'Skills', projects: 'Projects', internships: 'Experience' }

function Header({ onContact, onSearch }) {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const [compact, setCompact] = useState(false)
  const [tucked, setTucked] = useState(false)
  const header = useRef(null)
  const anchor = useRef(0)
  const more = useRef(null)
  const toggle = useRef(null)
  const reduced = useReducedMotion()
  const marker = !reduced && <motion.span className="nav-marker" layoutId="nav-marker" transition={{ type: 'spring', stiffness: 420, damping: 36 }}/>
  useEffect(() => {
    if (!open) return
    function dismiss(event) {
      if (!more.current.contains(event.target)) setOpen(false)
    }
    function escape(event) {
      if (event.key === 'Escape' || ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k')) {
        setOpen(false)
        toggle.current.focus()
      }
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
      document.removeEventListener('keydown', escape)
    }
  }, [open])
  useEffect(() => {
    function update() {
      const current = [...nav].reverse().find(([id]) => document.getElementById(id).getBoundingClientRect().top < innerHeight * .36)
      setCompact(window.scrollY > 64)
      const y = Math.max(0, window.scrollY)
      if (y <= 64) {
        setTucked(false)
        anchor.current = y
      } else if (y < anchor.current) {
        anchor.current = y
      } else if (y - anchor.current > 36 && !header.current.querySelector(':focus-visible')) {
        setOpen(false)
        setTucked(true)
        anchor.current = y
      }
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
  return <header ref={header} className={'header' + (compact ? ' compact' : '') + (tucked ? ' tucked' : '')}>
    {tucked && <button className="nav-hanger" aria-label="Show navigation" aria-controls="main-nav"
      onClick={event => {
        anchor.current = window.scrollY
        setTucked(false)
        if (!event.detail) requestAnimationFrame(() => toggle.current?.focus({preventScroll:true}))
      }}><ChevronDown size={18}/></button>}
    <a inert={tucked} className="wordmark" href="#home" onClick={() => setOpen(false)}>harini<span>.</span></a>
    <nav inert={tucked} id="main-nav" className="island" aria-label="Main navigation">
      {Object.entries(primaryLinks).map(([id, label]) =>
        <a className="island-link" key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}>
          {active === id && marker}{label}
        </a>)}
      <div ref={more}>
        <button ref={toggle} className="island-more" aria-label="More sections and search" aria-expanded={open}
          aria-controls="more-links" onClick={() => setOpen(!open)}>
          {!primaryLinks[active] && active !== 'home' && active !== 'contact' && marker}
          <Ellipsis size={21}/>
        </button>
        <div className="island-panel" id="more-links" hidden={!open}>
          <button aria-haspopup="dialog" aria-keyshortcuts="Control+K Meta+K" onClick={() => {
            setOpen(false)
            toggle.current.focus()
            onSearch()
          }}><Search size={16}/> Search portfolio</button>
          {nav.map(([id, label]) => <a key={id} className={primaryLinks[id] || id === 'home' ? 'mobile-link' : undefined}
            href={'#' + id} aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}>
            {primaryLinks[id] || label}
          </a>)}
          <Resume/>
        </div>
      </div>
    </nav>
    <button inert={tucked} className="talk" aria-haspopup="dialog" onClick={onContact}>Let’s talk <ArrowUpRight size={17}/></button>
  </header>
}

function Heading({ label, children }) {
  const reduced = useReducedMotion()
  return <motion.div className="heading" initial={reduced ? false : { y: 15 }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: .45 }}>
    <p className="eyebrow">{label}</p><h2>{children}</h2>
  </motion.div>
}

function Skills() {
  return <section id="skills" className="wrap">
    <Heading label="Technical skills">My toolbox</Heading>
    <Toolbox/>
  </section>
}

const cycle = (index) => ((index % projects.length) + projects.length) % projects.length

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
  const centered = Math.round(position + phase)
  const active = cycle(Math.round(position + phase + offset))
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
    setPosition(centered + steps)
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
              onProject(index)
            }}>
            {project.img ? <img draggable="false" loading="lazy" src={asset(project.img)} alt=""/> : <span className="project-flow" aria-hidden="true">
              <span className="flow-title">{project.title}</span>
              {project.flow?.map(step => <span key={step}>{step}</span>)}
            </span>}
          </button>
        })}
      </div>
    </div>
    <div className="project-selection" onMouseEnter={() => setEngaged(true)} onMouseLeave={() => setEngaged(false)}
      onFocus={() => setEngaged(true)} onBlur={() => setEngaged(false)}>
      <button className="project-caption" onClick={() => onProject(active)} aria-label={'View project: ' + featured.title}>
        <span key={active} className="caption-art" aria-hidden="true">
          {featured.img ? <img src={asset(featured.img)} alt=""/> : <Satellite/>}
        </span>
        <span className="caption-copy" aria-live={rotating ? 'off' : 'polite'}>
          <span key={active}><small>{featured.tag}</small><strong>{featured.title}</strong></span>
        </span>
        <span className="caption-arrow"><ArrowUpRight size={23}/></span>
      </button>
      <div className="project-dots" role="group" aria-label="Choose a project preview">
        {projects.map((item,i) => <button key={item.title} aria-label={'Preview ' + item.title}
          aria-pressed={active === i} onClick={() => {
            const forward = cycle(i - active)
            rotateBy(forward > projects.length / 2 ? forward - projects.length : forward)
          }}/>)}
      </div>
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

function ProjectDetails({ index, update, close }) {
  const project = projects[index]
  const strip = useRef(null)
  const body = useRef(null)
  const reduced = useReducedMotion()
  const [chapter, setChapter] = useState('Overview')
  const notes = [['Problem',project.problem], ['Solution',project.solution], ['My contribution',project.contribution], ['Challenges',project.challenges]].filter(([,value]) => value)
  const chapters = ['Overview', 'Features', ...(notes.length ? ['Process'] : [])]
  function select(next) {
    if (next === index) return
    setChapter('Overview')
    update(cycle(next))
  }
  useEffect(() => {
    const reel = strip.current
    const frame = reel.children[index]
    reel.scrollTo({left:frame.offsetLeft - (reel.clientWidth-frame.clientWidth)/2, behavior:reduced ? 'instant' : 'smooth'})
    body.current.scrollTop = 0
  }, [index, reduced])
  return <Dialog kind="screening" label={project.title} close={close} initialFocus=".screening h2">
    <div className="cinema" onKeyDown={e => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
      e.preventDefault()
      const next = cycle(index + (e.key === 'ArrowRight' ? 1 : -1))
      select(next)
      if (strip.current.contains(e.target)) strip.current.children[next].focus({preventScroll:true})
    }}>
      <div className="show-title"><Film size={20}/> Selected work <span>{String(index+1).padStart(2,'0')} / {String(projects.length).padStart(2,'0')}</span></div>
      <div className="show-body" ref={body}>
        <div className="show-screen" key={index}>
          {project.img ? <img src={asset(project.img)} alt={project.title+' preview'}/> :
            <ol className="show-flow" aria-label="Architecture and workflow">{project.flow?.map((step,i) => {
              const Icon = [Satellite, Database, BrainCircuit, Mic][i] || Code2
              return <li key={step} style={{animationDelay:i*.1+'s'}}><Icon size={22}/>{step}</li>
            })}</ol>}
        </div>
        <div className="show-notes">
          <p className="eyebrow">{project.tag}</p>
          <h2 tabIndex={-1} aria-live="polite">{project.title}</h2>
          <div className="show-tabs" role="group" aria-label="Project details">
            {chapters.map(name => <button key={name} aria-pressed={chapter===name} onClick={() => setChapter(name)}>{name}</button>)}
          </div>
          <div className="show-copy" key={index+chapter}>
            {chapter==='Overview' && <p>{project.desc}</p>}
            {chapter==='Features' && project.features.map(feature => <p className="show-feature" key={feature}><Check size={17}/>{feature}</p>)}
            {chapter==='Process' && notes.map(([title,text]) => <p key={title}><b>{title}</b> {text}</p>)}
          </div>
          <div className="show-stack">{project.stack.map(tool => <span key={tool}>{tool}</span>)}</div>
          <div className="show-links">
            {project.demo && <a className="button" href={project.demo} target="_blank" rel="noopener noreferrer">Live demo <ArrowUpRight size={16}/></a>}
            {project.github && <a className="button secondary" href={project.github} target="_blank" rel="noopener noreferrer"><Github size={16}/>Repository</a>}
          </div>
        </div>
      </div>
      <div className="show-controls">
        <button className="icon" aria-label="Previous project" onClick={() => select(index-1)}><ChevronLeft/></button>
        <div ref={strip} className="show-reel" role="group" aria-label="Project filmstrip">
          {projects.map((entry,i) => <button key={entry.title} aria-label={entry.title} title={entry.title}
            aria-pressed={i===index} onClick={() => select(i)}>
            {entry.img ? <img src={asset(entry.img)} alt=""/> : <Satellite/>}
            <span>{String(i+1).padStart(2,'0')}</span>
          </button>)}
        </div>
        <button className="icon" aria-label="Next project" onClick={() => select(index+1)}><ChevronRight/></button>
      </div>
    </div>
  </Dialog>
}


const codingProfiles = [
  { name: 'GitHub', handle: '@C-Harini', icon: Github, accent: 'mint', detail: '50 repositories' },
  { name: 'LeetCode', handle: '@josh_naa', icon: Code2, accent: 'amber', detail: 'Rank #359,107' },
  { name: 'SkillRack', handle: 'C Harini', icon: Trophy, accent: 'blue', detail: 'Rank #506' },
]

function profileLink(name) {
  return socials.find(([label]) => label === name)[1]
}

function openMiniWindow(name) {
  const width = Math.min(940, screen.availWidth)
  const height = Math.min(740, screen.availHeight)
  const left = Math.round(window.screenX + (window.outerWidth - width) / 2)
  const top = Math.round(window.screenY + (window.outerHeight - height) / 2)
  const popup = window.open('', '_blank', 'popup,width=' + width + ',height=' + height + ',left=' + left + ',top=' + top)
  if (!popup) return false
  popup.opener = null
  popup.location.replace(profileLink(name))
  return true
}

function ProfileWindow({profile, close}) {
  const {name, handle, icon: Icon} = profile
  return <Dialog kind="coding-profile-preview" label={name + ' profile'} close={close} initialFocus=".close">
    <div className="profile-bar">
      <Icon size={22}/>
      <div><h3>{name}</h3><small>{handle}</small></div>
    </div>
      <div className="profile-retry">
        <p>Your browser blocked the mini window.</p>
        <a className="button" href={profileLink(name)} onClick={event => {
          if (openMiniWindow(name)) event.preventDefault()
          close()
        }}>Open {name} profile <ArrowUpRight size={16}/></a>
      </div>
  </Dialog>
}

// Daily activity levels from the supplied calendar, through December 22.
const activityMonths = [
  ['Jan', '4000040040444000040400000000000'],
  ['Feb', '0000000000000000000000000000'],
  ['Mar', '0000020130000020000000000000100'],
  ['Apr', '000040000000000001000000000000'],
  ['May', '3341114111002131211113143121121'],
  ['Jun', '410100011211034343410443021043'],
  ['Jul', '2100001411123031042110113141101'],
  ['Aug', '4413134233313432111121313212123'],
  ['Sep', '432111344441341111143411121112'],
  ['Oct', '2121212041301413111113434113121'],
  ['Nov', '111311122112111421124311311144'],
  ['Dec', '4411133112013234314420'],
]
const activityColors = ['#e6ded1', '#b5dcc8', '#76bea1', '#368968', '#125944']

const LeetCodeScore = React.memo(function LeetCodeScore() {
  return <span id="leetcode-score">
    <span className="earned-badges"><Award size={18}/> 3 badges earned</span>
    <svg viewBox="-110 -110 220 220" role="img" aria-label="386 solved. Daily activity from January to December. Darker green dots show higher activity.">
      {activityMonths.map(([month,days],i) => {
        const angle = i * Math.PI / 6
        return <g key={month}>
          <text x={96*Math.sin(angle)} y={-96*Math.cos(angle)}>{month}</text>
          {Array.from(days,(level,j) => {
            const theta = angle + (Math.floor(j/7)-2)*.091
            const radius = 45 + j%7*6.1
            return <circle key={j} cx={radius*Math.sin(theta)} cy={-radius*Math.cos(theta)}
              r={1.85 + j%7*.115} fill={activityColors[level]}/>
          })}
        </g>
      })}
      <text className="lc-total" y="-6">386</text>
      <text y="16">Solved</text>
    </svg>
    <span className="lc-levels">
      <span><b>184</b>Easy</span><span><b>171</b>Medium</span><span><b>31</b>Hard</span>
    </span>
  </span>
})

function SkillRackBook() {
  return <span id="skillrack-book">
    <span className="score-page">
      <span>Programs solved</span><strong>3,021</strong>
      <span className="score-daily"><b>503</b>Daily challenges</span>
      <span className="score-daily"><b>440</b>Daily tests</span>
    </span>
    <span className="score-page">
      <span>Rank</span><strong>#506</strong>
      <span className="score-bronze"><Medal size={34} strokeWidth={1.6}/><b>1,838</b>Bronze medals</span>
    </span>
  </span>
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


  function launchProfile(name) {
    if (launchTimer.current !== null) return
    function openDestination() {
      launchTimer.current = null
      launchAudio.current?.pause()
      setLaunching(null)
      if (!openMiniWindow(name)) setOpenProfile(name)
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
      {codingProfiles.map(({ name, handle, icon: Icon, accent, detail }) => {
        const content = <>
          <span className="coding-glyph"><Icon size={36} aria-hidden="true"/><span className="coding-tile-open" aria-hidden="true"><Rocket size={15}/></span></span>
          <span className="coding-tile-name">{name}</span>
          <span className="coding-tile-handle">{handle}</span>
          <span className="coding-tile-detail">{detail}</span>
        </>
        return <button key={name} id={'coding-' + name.toLowerCase()} type="button" className={'coding-tile' + (launching === name ? ' is-launching' : '')} data-accent={accent}
          aria-label={'Open ' + name + ' profile'}
          aria-describedby={{GitHub:'github-city', SkillRack:'skillrack-book', LeetCode:'leetcode-score'}[name]}
          onClick={() => launchProfile(name)}>
          {content}
          {name === 'GitHub' && <GitHubCity/>}
          {name === 'SkillRack' && <SkillRackBook/>}
          {name === 'LeetCode' && <LeetCodeScore/>}
        </button>
      })}
    </div>
    {openProfile && <ProfileWindow profile={codingProfiles.find(p => p.name === openProfile)} close={() => setOpenProfile(null)}/>}
  </section>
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
          {nav.map(([id, label]) =>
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

function TheatreOpening() {
  const reduced = useReducedMotion()
  const [visible, setVisible] = useState(() => !location.hash && !window.scrollY)
  if (!visible || reduced) return null
  return <div className="theatre-opening" aria-hidden="true"
    onAnimationEnd={event => {
      if (event.target === event.currentTarget) setVisible(false)
    }}>
    <div className="theatre-wing"><div/></div>
    <div className="theatre-wing"><div/></div>
    <span className="theatre-mark wordmark">harini<span>.</span></span>
  </div>
}

function App() {
  const [project, setProject] = useState(null)
  const [contactOpen, setContactOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [internship, setInternship] = useState(null)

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

  function openProject(index) {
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

  return <MotionConfig reducedMotion="user"><TheatreOpening/><a className="skip" href="#home">Skip to content</a><Header onContact={() => setContactOpen(true)} onSearch={() => setSearchOpen(true)}/><main>
    <Introductions resume={<Resume/>}/><Skills/><Projects onProject={openProject} dialogOpen={project !== null || contactOpen || searchOpen}/><section id="internships" className="wrap"><Heading label="Internships">Learning by building</Heading><InternshipSection selected={internship} setSelected={setInternship}/></section><section id="achievements" className="wrap"><Heading label="Achievements">My achievement diary</Heading><AchievementDiary/></section><Coding/><Contact onOpen={() => setContactOpen(true)}/>
  </main><footer className="wrap footer"><span>© {new Date().getFullYear()} Harini C</span><a href="#home">Back to top</a></footer>
  {contactOpen && <ContactMessage close={() => setContactOpen(false)}/>}
  {searchOpen && <PortfolioSearch close={() => setSearchOpen(false)} jump={jumpTo} openProject={index => { setSearchOpen(false); openProject(index) }}/> }
  {project !== null && <ProjectDetails index={project} update={setProject} close={() => setProject(null)}/>}</MotionConfig>
}

createRoot(document.getElementById('root')).render(<App/>)






















