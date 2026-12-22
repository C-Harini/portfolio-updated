import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { RotateCw, X } from 'lucide-react'
import { asset, internships, personal } from './portfolio'
import InternshipScene from './InternshipScene'
import './internships.css'

function InternshipMontage({job}) {
  const wall = useRef(null)
  const visible = useInView(wall)
  const reduced = useReducedMotion()
  const [step, setStep] = useState(0)
  useEffect(() => {
    if (!visible || reduced) return
    const timer = setInterval(() => setStep(n => n + 1), 2900)
    return () => clearInterval(timer)
  }, [visible, reduced])
  const [name,label] = job.memories[step % job.memories.length]
  return <div className="rp-stage" ref={wall}>
    <AnimatePresence mode="wait">
      <motion.div key={step} className="rp-chapter"
        initial={reduced ? false : {opacity:0, scale:.92}}
        animate={{opacity:1, scale:1}} exit={{opacity:0, scale:1.035}}
        transition={{duration:reduced ? 0 : .25}}>
        <InternshipScene name={name} label={label}/>
      </motion.div>
    </AnimatePresence>
  </div>
}

function InternshipBackground({job, reduced}) {

  return <motion.div className={'work-scene ' + job.id} aria-hidden="true"
    initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:reduced ? 0 : .45}}>
    <InternshipMontage job={job}/>
  </motion.div>
}

function Lanyard({reduced}) {
  return <motion.div className="id-strap" aria-hidden="true"
    initial={reduced ? false : {y:-155}} animate={{y:0}} exit={{y:reduced ? 0 : -155}}
    transition={reduced ? {duration:0} : {type:'spring', stiffness:210, damping:22, delay:.12}}>
    <i/><span/>
  </motion.div>
}

function BadgeFront({job}) {
  return <span className="id-face id-front">
    <span className="id-brand"><img src={asset(job.logo)} alt=""/>{job.company}</span>
    <img className="id-photo" src={asset(job.photograph)} alt={personal.name} draggable="false"/>
    <strong>{personal.name}</strong>
    <span className="id-title">{job.role}</span>
    <span className="id-dates">{job.date}{job.format && ' · ' + job.format}</span>
  </span>
}

function BadgeBack({job}) {
  return <span className="id-face id-back">
    <strong>{job.company}</strong>
    <b>My work</b>{job.responsibilities}
    <b>What I learned</b>{job.learningOutcomes}
    <span className="id-tools">{job.technologies.map(tool => <span key={tool}>{tool}</span>)}</span>
  </span>
}

function BadgeHolder({job, reduced}) {
  const [flipped, setFlipped] = useState(false)
  const angle = useMotionValue(0)
  const swing = useSpring(angle, {stiffness:145,damping:14})
  return <motion.button type="button" className="id-holder" aria-pressed={flipped}
    aria-label={job.company + (flipped ? ' – show identity' : ' – flip to explore experience')}
    aria-describedby={job.id + '-details'}
    style={{rotateZ:reduced ? 0 : swing}}
    onPointerMove={e => {
      if (reduced || e.pointerType !== 'mouse') return
      const bounds = e.currentTarget.getBoundingClientRect()
      angle.set((.5 - (e.clientX - bounds.left)/bounds.width)*6)
    }}
    onPointerLeave={() => angle.set(0)} onClick={() => setFlipped(!flipped)}>
    <span className={'id-turn' + (flipped ? ' reversed' : '')} id={job.id+'-details'}>
      <span aria-hidden={flipped}><BadgeFront job={job}/></span>
      <span aria-hidden={!flipped}><BadgeBack job={job}/></span>
    </span>
    <span className="flip-hint"><RotateCw size={14}/>{flipped ? 'Show identity' : 'Flip to explore experience'}</span>
  </motion.button>
}

function InternshipBadge({job, origin, reduced}) {
  const {x,y,scale} = origin
  return <motion.div className="id-presentation" style={{'--brand':job.color,'--tint':job.tint}}
    initial={reduced ? false : {x,y,scale,opacity:0,rotateY:32,rotateZ:9}}
    animate={{x:0,y:0,scale:1,opacity:1,rotateY:0,rotateZ:0}}
    variants={{leave: destination => reduced ? {opacity:0} : {
      ...destination,opacity:0,rotateY:-32,rotateZ:-9,transition:{duration:.34,ease:'easeIn'}
    }}}
    exit="leave"
    transition={reduced ? {duration:0} : {type:'spring',stiffness:150,damping:20,opacity:{duration:.16},rotateZ:{stiffness:115,damping:9}}}>
    <Lanyard reduced={reduced}/>
    <BadgeHolder job={job} reduced={reduced}/>
    {job.certificateUrl && <a href={job.certificateUrl}>View certificate</a>}
  </motion.div>
}

function InternshipSelector({selected, choose, buttons}) {
  return <div className="id-collection" role="group" aria-label="Choose an internship">
    {internships.map((job,i) => <button type="button" key={job.id} ref={el => {buttons.current[i]=el}}
      style={{'--brand':job.color,'--tint':job.tint,'--lean':(i-1)*5+'deg'}}
      aria-label={job.company} aria-pressed={selected===i} onClick={() => choose(i)}>
      <span className="mini-strap" aria-hidden="true"><i/></span>
      <img src={asset(job.logo)} alt=""/><strong>{job.label}</strong>
      <span className="badge-tag">{job.domain}</span>
    </button>)}
  </div>
}

export default function InternshipSection({selected,setSelected}) {
  const reduced = useReducedMotion()
  const stage = useRef(null)
  const buttons = useRef([])
  const [origin,setOrigin] = useState({x:0,y:220,scale:.3})
  const job = internships[selected]
  function position(index) {
    const box = buttons.current[index].getBoundingClientRect()
    const bounds = stage.current.getBoundingClientRect()
    return {x:box.left+box.width/2-bounds.left-bounds.width/2,y:box.top-bounds.top-96,scale:box.width/272}
  }
  const destination = useRef(origin)
  function choose(index) {
    if (job) destination.current = position(selected)
    setOrigin(position(index))
    setSelected(index)
  }
  function close() {
    destination.current = position(selected)
    buttons.current[selected]?.focus({preventScroll:true})
    setSelected(null)
  }
  return <>
    <p className="experience-intro">Every experience adds a new layer to my journey.</p>
    <div ref={stage} className={'experience-stage' + (job ? ' presenting' : '')}
      onKeyDown={e => { if (job && e.key==='Escape') close() }}>
      <AnimatePresence>
        {job && <InternshipBackground key={job.id} job={job} reduced={reduced}/>}
      </AnimatePresence>
      <AnimatePresence mode="wait" custom={destination.current}>
        {job && <InternshipBadge key={job.id} job={job} origin={origin} reduced={reduced}/>}
      </AnimatePresence>
      {job && <button className="icon close-id" onClick={close} aria-label="Return to internship collection"><X size={18}/></button>}
      <InternshipSelector selected={selected} choose={choose} buttons={buttons}/>
    </div>
  </>
}
