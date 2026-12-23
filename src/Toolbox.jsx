import React, { useEffect, useRef, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { skills } from './portfolio'
import './toolbox.css'

const ToolIcon = React.lazy(() => import('./ToolIcon'))
const accents = ['#9070bc','#497eb3','#238f89','#c67954','#b86787','#6678bb','#b38a44']

export default function Toolbox() {
  const [active,setActive] = useState(null)
  const field = useRef(null)
  const timer = useRef()
  function toggle(name) {
    setActive(current => current === name ? null : name)
  }
  function scatter(direction) {
    const root = field.current
    root.style.setProperty('--direction',direction)
    root.classList.add('scattered')
    clearTimeout(timer.current)
    timer.current = setTimeout(()=>root.classList.remove('scattered'),210)
  }
  useEffect(()=>{
    const root = field.current
    let last = window.scrollY
    function scroll() {
      const delta = window.scrollY-last
      if (Math.abs(delta)<5) return
      last = window.scrollY
      scatter(Math.sign(delta))
    }
    const observer = new IntersectionObserver(([entry])=>{
      if (entry.isIntersecting) {
        last = window.scrollY
        window.addEventListener('scroll',scroll,{passive:true})
        scatter(1)
      } else window.removeEventListener('scroll',scroll)
    })
    observer.observe(root)
    return ()=>{
      clearTimeout(timer.current)
      observer.disconnect()
      window.removeEventListener('scroll',scroll)
    }
  },[])
  return <div className="skill-garden">
    <div className="cluster-field" ref={field}>
      {skills.map(([group,list],i)=>
        <div key={group} role="group" aria-label={group} className="skill-orbit" style={{'--accent':accents[i]}}>
          <button className="orbit-core" aria-pressed={active===group} onClick={()=>toggle(group)}>{group}</button>
          {list.map((name,j)=>{
            const angle=360*j/list.length+(list.length===2?0:list.length===4?45:30)
            return <button className="skill-drop" key={name} aria-pressed={active===name} onClick={()=>toggle(name)}
              style={{'--angle':angle+'deg','--delay':(i+j)%5*32+'ms','--drift':-(i*3+j)*.74+'s',
                '--dx':((i*7+j*11)%15-7)*10+'%','--dy':(((i*5+j*7)%9)-4)*18+'%'}}>
              <React.Suspense fallback={<span/>}><ToolIcon name={name}/></React.Suspense>
              {name}
            </button>
          })}
        </div>)}
    </div>
    <button className="regroup" onClick={()=>scatter(1)}><RotateCcw size={17}/>Replay grouping</button>
  </div>
}
