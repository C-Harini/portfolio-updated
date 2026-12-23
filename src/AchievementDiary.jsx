import React, { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { Award, ChevronLeft, ChevronRight, Feather, Medal, Star } from 'lucide-react'
import { activities as milestones, personal } from './portfolio'
import './diary.css'

const last = milestones.length
const paperSpring = { type: 'spring', stiffness: 135, damping: 23, restDelta: .002 }

function SparkleEffect() {
  return <div className="diary-dust" aria-hidden="true">
    {Array.from({length: 22}, (_, i) => <i key={i} style={{
      left: (i * 37 % 101) + '%', top: (i * 59 % 97) + '%', animationDelay: -(i % 7) * .53 + 's'
    }}/>)}
  </div>
}

function DiaryRibbon({ open, released, reduced }) {
  const pointer = useRef(null)
  const pull = useMotionValue(0)
  const stretch = useSpring(pull, { stiffness: 560, damping: 34 })
  const height = useTransform(stretch, value => 104 + value)
  function finish(e) {
    if (!pointer.current || e.pointerId !== pointer.current.id) return
    const unlock = e.type === 'pointerup' && pull.get() >= 34
    pointer.current = null
    pull.set(0)
    if (unlock) open()
  }
  return <motion.button className="diary-cord" aria-label="Pull ribbon to open diary" style={{height}}
    animate={{ y: released ? 45 : 0, opacity: released ? 0 : 1 }}
    transition={{ ...paperSpring, ...(reduced ? {type:'tween', duration:0} : {}) }}
    onPointerDown={e => {
      if (!e.isPrimary || e.button !== 0) return
      pointer.current = { id: e.pointerId, start: e.clientY, moved: false }
      e.currentTarget.setPointerCapture(e.pointerId)
    }}
    onPointerMove={e => {
      const drag = pointer.current
      if (!drag || drag.id !== e.pointerId) return
      const delta = e.clientY - drag.start
      if (Math.abs(delta) > 6) drag.moved = true
      pull.set(Math.max(0, Math.min(95, delta)))
    }}
    onPointerUp={e => {
      const moved = pointer.current?.moved
      finish(e)
      if (!moved) open()
    }}
    onPointerCancel={finish} onLostPointerCapture={finish}
    onClick={e => { if (!e.detail) open() }}>
    <span aria-hidden="true">✦</span>
  </motion.button>
}

function DiaryCover({ index, progress, phase, open, reduced, lift }) {
  const angle = useTransform(progress, [0, 1], [0, lift - 180])
  const released = phase !== 'closed'
  return <motion.div className="diary-lid" style={{rotateY:angle}} inert={released}>
    <div className="diary-cover">
      <div className="diary-frame">
        <Feather size={36} strokeWidth={1.15}/>
        <strong>My<br/>Achievement<br/>Diary</strong>
        <span>✧</span>
        <small>{personal.name}</small>
      </div>
      <DiaryRibbon open={open} released={released} reduced={reduced}/>
    </div>
    <div className="diary-lining">{released && <DiaryPage index={index} left/>}</div>
  </motion.div>
}

function DiarySpine() {
  return <div className="diary-spine" aria-hidden="true"/>
}

function AchievementContent({item, left}) {
  const prize = item?.result === 'First Prize'
  const Icon = !item ? Feather : prize ? Medal : item.type === 'Award' ? Star : Award
  if (left) return <>
    <div className={'diary-seal' + (prize ? ' gold' : '')}>
      <Icon size={54} strokeWidth={1.3}/>
      {item?.date.slice(-4) || '✧'}
    </div>
    <em>{!item ? 'On to the next chapter' : prize ? 'A winning moment!' : 'Beyond the classroom'}</em>
  </>
  return <>
    <small>{item.date}</small>
    <h3>{item.name}</h3>
    {item.issuer && <p>{item.issuer}</p>}
    {item.result && <strong className={prize ? 'gold' : ''}><Icon size={21}/>{item.result}</strong>}
  </>
}

function DiaryClosingPage({close}) {
  return <>
    <h3>Every page tells a story.</h3>
    <p>Every challenge and achievement has been a step forward. And this is only the beginning.</p>
    <em>More chapters to come...<br/>– Harini</em>
    <button className="button" onClick={close}>CLOSE DIARY</button>
  </>
}

function DiaryPage({index, left, close, turn}) {
  const step = left ? -1 : 1
  return <div className={'diary-paper ' + (left ? 'verso' : 'recto')}>
    {index === last && !left ? <DiaryClosingPage close={close}/> :
      <AchievementContent item={milestones[index]} left={left}/>}
    <span className="folio">{index + 1}</span>
    {turn && index + step >= 0 && index + step <= last
      ? <button className="dog-ear" aria-label={left ? 'Turn back' : 'Turn page'} onClick={() => turn(step)}/> : null}
  </div>
}

// Each strip pivots around the previous strip's free edge to form a continuous curve.
function TurningLeaf({start, amount, lift}) {
  const edge = lift * Math.PI / 180
  const strips = 8
  const curl = Math.sin(Math.PI * amount)
  const width = 100 / strips
  let x = 0
  let z = 0
  return <div className="diary-leaf" aria-hidden="true" inert>
    {Array.from({length:strips}, (_, i) => {
      const angle = edge + (Math.PI - 2 * edge) * amount + curl * .58 * (.5 - i / (strips - 1))
      const style = {
        transform: 'translate3d(' + x + '%,0,' + z + 'cqw) rotateY(' + (-angle) + 'rad) translateX(' + (-i * width) + '%)',
        '--curl': Math.sin(angle),
        '--cut': 'inset(0 ' + Math.max(0,100 - (i+1)*width - .25) + '% 0 ' + i*width + '%)',
      }
      x += width * Math.cos(angle)
      z += width * Math.sin(angle)
      return <div className="leaf-strip" key={i} style={style}>
        <div className="leaf-face"><DiaryPage index={start}/></div>
        <div className="leaf-face reverse"><DiaryPage left index={start+1}/></div>
      </div>
    })}
  </div>
}

function DiaryPages({index, leaf, turn, close, gathering, lift}) {
  const forward = leaf?.step === 1
  const target = index + (leaf?.step ?? 0)
  const start = forward ? index : target
  const amount = forward ? leaf?.amount : 1 - (leaf?.amount ?? 1)
  return <>
    <div className="diary-left"><DiaryPage left index={forward ? index : target} turn={turn}/></div>
    <div className="diary-right"><DiaryPage index={forward ? target : index} close={close} turn={turn}/></div>
    <DiarySpine/>
    {gathering && [0,1,2].map(i => <div key={i} className="gather-sheet" style={{animationDelay:i * 80 + 'ms'}}/>)}
    {leaf && <TurningLeaf start={start} amount={amount} lift={lift}/>}
  </>
}

export default function AchievementDiary() {
  const stage = useRef(null)
  const visible = useInView(stage, {amount: .15})
  const reduced = useReducedMotion()
  const progress = useMotionValue(0)
  const [wide, setWide] = useState(() => matchMedia('(min-width: 761px)').matches)
  useEffect(() => {
    const query = matchMedia('(min-width: 761px)')
    const update = () => setWide(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  const lift = wide ? 40 : 0
  const opening = useTransform(progress, [0,1], ['0deg', lift + 'deg'])
  const x = useTransform(progress, [0,1], ['-25%', '0%'])
  const tilt = useTransform(progress, [0,1], [-5,0])
  const [phase, setPhase] = useState('closed')
  const [index, setIndex] = useState(0)
  const [leaf, setLeaf] = useState(null)
  const lock = useRef(false)
  const drag = useRef(null)
  const animation = useRef(null)
  const closed = phase === 'closed'
  const reading = phase === 'reading'
  useEffect(() => () => animation.current?.stop(), [])
  const canAutoClose = reading || phase === 'opening'
  useEffect(() => {
    if (!canAutoClose) return
    const start = window.scrollY
    function onScroll() {
      if (Math.abs(window.scrollY - start) < 14) return
      window.removeEventListener('scroll', onScroll)
      drag.current = null
      animation.current?.stop()
      setLeaf(null)
      fold(true)
    }
    window.addEventListener('scroll', onScroll, {passive:true})
    return () => window.removeEventListener('scroll', onScroll)
  }, [canAutoClose])

  async function move(from, to, options = {}) {
    const current = animate(from, to, { ...paperSpring, ...options,
      ...(reduced ? {type:'tween', duration:0, delay:0} : {}) })
    animation.current = current
    await current
    return animation.current === current
  }
  function focus() { stage.current.focus({preventScroll:true}) }
  async function open() {
    if (!closed || lock.current) return
    lock.current = true
    focus()
    setPhase('opening')
    const finished = await move(progress, 1, {stiffness:65, damping:16, delay:.15})
    if (!finished) return
    setPhase('reading')
    lock.current = false
  }
  async function turn(step, amount = 0, commit = true) {
    if (lock.current || !reading || index+step < 0 || index+step > last) return
    lock.current = true
    focus()
    const finished = await move(amount, commit ? 1 : 0, {onUpdate:value => setLeaf({step,amount:value})})
    if (!finished) return
    if (commit) setIndex(index+step)
    setLeaf(null)
    lock.current = false
  }
  async function close() {
    if (lock.current || !reading) return
    fold(false)
  }
  async function fold(automatic) {
    lock.current = true
    if (!automatic) focus()
    setPhase('closing')
    await move(progress, 0, automatic
      ? {type:'tween', duration:.56, delay:.08, ease:[.32,0,.22,1]}
      : {delay:.32, stiffness:80, damping:18})
    setIndex(0)
    setPhase('closed')
    lock.current = false
  }
  function end(e) {
    const gesture = drag.current
    if (!gesture || gesture.id !== e.pointerId) return
    drag.current = null
    if (gesture.step) turn(gesture.step, gesture.amount, e.type === 'pointerup' && gesture.amount >= .18)
  }

  return <div ref={stage} tabIndex={0} role="group" aria-label="Achievement diary. Use left and right arrows to turn pages."
    className={'diary ' + phase + (visible ? ' in-view' : '')}
    onKeyDown={e => {
      if (e.target.closest('a') || drag.current) return
      if (reading && ['ArrowLeft','ArrowRight','Escape'].includes(e.key)) {
        e.preventDefault()
        if (e.key === 'Escape') close()
        else turn(e.key === 'ArrowRight' ? 1 : -1)
      } else if (closed && e.target === stage.current && e.key === 'Enter') open()
    }}>
    <div className="diary-scene">
      {visible && !reading && <SparkleEffect/>}
      <motion.div className="diary-book" style={{x, rotateY:tilt, '--lift':opening}}
        onPointerDown={e => {
          if (!reading || lock.current || !e.isPrimary || e.button || e.target.closest('a,button')) return
          drag.current = {id:e.pointerId, x:e.clientX, width:e.currentTarget.offsetWidth/2}
          e.currentTarget.setPointerCapture(e.pointerId)
        }}
        onPointerMove={e => {
          const g = drag.current
          if (!g || g.id !== e.pointerId) return
          const dx = g.x - e.clientX
          if (!g.step && Math.abs(dx) < 8) return
          const step = g.step || Math.sign(dx)
          if (index+step < 0 || index+step > last) return
          g.step = step
          g.amount = Math.max(0,Math.min(.99,step*dx/g.width))
          setLeaf({step,amount:g.amount})
        }} onPointerUp={end} onPointerCancel={end} onLostPointerCapture={end}>
        <div className="diary-block"/>
        {!closed && <div className="diary-spread" inert={!reading || !!leaf}>
          <DiaryPages index={index} leaf={leaf} lift={lift} close={close} turn={turn} gathering={phase==='closing' && !reduced}/>
        </div>}
        <DiaryCover index={index} lift={lift} progress={progress} phase={phase} open={open} reduced={reduced}/>
      </motion.div>
    </div>
    <div className="diary-actions">
      {closed && <>
        <p>Some achievements are worth remembering.</p>
        <span>Pull the ribbon to begin</span>
        <button className="button" onClick={open}>Open Diary</button>
      </>}
      {reading && <>
        <button className="icon" disabled={!index || !!leaf} aria-label="Previous page" onClick={() => turn(-1)}><ChevronLeft/></button>
        <span aria-live="polite">{index+1} / {last+1}<span className="diary-sr"> {milestones[index]?.name || 'Closing message'}</span></span>
        <button className="icon" disabled={index === last || !!leaf} aria-label="Next page" onClick={() => turn(1)}><ChevronRight/></button>
        {index !== last && <button className="diary-close" onClick={close}>Close diary</button>}
      </>}
    </div>
  </div>
}
