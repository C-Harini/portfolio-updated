import React from 'react'
import { Github } from 'lucide-react'

// Each colored square in the supplied 2026 GitHub calendar counts once.
const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
const activeDays = [5,1,7,1,0,13,6,10,13,9,11,5]
const totalDays = activeDays.reduce((sum, days) => sum + days, 0)

function Building({days, index}) {
  const height = days * 7
  const peak = days === Math.max(...activeDays)
  return <g transform={'translate(' + (14 + index*26) + ' 120)'}>
    {days > 0 && <g className="city-tower" style={{animationDelay:index*40+'ms'}}>
      <rect x="-9" y={-height} width="14" height={height} fill={peak ? '#176452' : '#398875'}/>
      <path d={'M5 0l4 -2v-' + height + 'l-4 2Z'} fill="#144e47"/>
      <path d={'M-9 -' + height + 'l4 -2h14l-4 2Z'} fill="#81cdb3"/>
      {Array.from({length:days},(_,i) =>
        <path key={i} d={'M-7 -' + (i*7+4) + 'h4m2 0h4'} stroke={peak ? '#ffe2a9' : '#c2f6e1'} strokeWidth="3"/>
      )}
    </g>}
    <text y="18" fontSize="11">{months[index]}</text>
  </g>
}

export default function GitHubCity() {
  return <span id="github-city">
    <span className="city-heading"><Github size={17}/> GitHub · 2026</span>
    <span className="city-stats">
      <span><b>319</b>Contributions</span>
      <span><b>{totalDays}</b>Active days</span>
      <span><b>50</b>Repositories</span>
    </span>
    <svg viewBox="0 0 314 146" textAnchor="middle" fill="currentColor" role="img"
      aria-label={'Active days by month, ' + activeDays.map((d,i) => months[i] + ' ' + d).join(', ')}>
      <path d="M2 120H312" stroke="#6eac99"/>
      {activeDays.map((days,index) => <Building key={months[index]} days={days} index={index}/>)}
    </svg>
    <span className="city-key">1 floor = 1 active day</span>
  </span>
}
