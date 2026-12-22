import React from 'react'
import { Cloud, Sun, UserRound, Sparkles, Trophy, Timer, HeartPulse, FolderCode, Thermometer, Award, BookOpen, Check, CodeXml, Headphones, Mic, Play, Satellite, Sprout, Users } from 'lucide-react'

const blue = '#315f8c'
const ivory = '#fffdf7'
const peach = '#e6b99f'
const powder = '#dce8f1'

function Orbit({ Icon, children }) {
  return <>
    {[74,104,127].map(r => <circle key={r} cx="160" cy="140" r={r} fill="none" stroke={blue} opacity=".2" strokeDasharray={r===104 ? '3 6' : undefined}/>)}
    <circle cx="160" cy="140" r="42" fill={ivory} stroke={blue}/>
    <Icon x="141" y="121" size={38} strokeWidth={1.45}/>
    {children}
  </>
}

function People({count}) {
  return <Orbit Icon={count===4 ? Headphones : Mic}>
    {Array.from({length:count},(_,i) => {
      const a = i*2*Math.PI/count - Math.PI/2
      const r = count===4 ? 94 : i%2 ? 81 : 119
      return <g key={i} transform={'translate('+(160+r*Math.cos(a))+' '+(140+r*Math.sin(a))+')'}>
        <g className="rp-person" style={{animationDelay:i*.065+'s'}}>
          <circle r="20" fill={ivory} stroke={blue} strokeWidth=".8"/>
          <circle cy="-5" r="6" fill={i%3 ? blue : '#b16a48'}/>
          <path d="M-12 10 Q-11 -2 0 3 Q11 -2 12 10 Q0 20 -12 10" fill={i%3 ? '#83aaca' : peach}/>
        </g>
      </g>
    })}
  </Orbit>
}

function Course() {
  return <g transform="translate(160 145) rotate(-7)">
    <path d="M-122 -64 Q-60 -87 0 -53 Q60 -87 122 -64 V80 Q60 60 0 92 Q-60 60 -122 80Z" fill={blue}/>
    <path d="M-115 -77 Q-58 -99 0 -62 Q58 -99 115 -77 V67 Q58 48 0 81 Q-58 48 -115 67Z" fill={ivory} stroke={blue}/>
    <path d="M0 -62V80" stroke="#a1b6c7" strokeWidth="3"/>
    <text x="-58" y="-14" fontSize="27" fontWeight="700">ViBe</text>
    <circle cx="-58" cy="22" r="19" fill={peach}/><Play x="-66" y="13" size={18} fill={blue}/>
    {[0,1,2,3].map(i => <g key={i} transform={'translate(21 '+(i*23-39)+')'}>
      <Check size={15}/><path className="rp-ink" d="M24 7h48" stroke="#90afca" strokeWidth="4"/>
    </g>)}
    <path d="M79 -84h17v49l-9 -8 -8 8z" fill={peach}/>
  </g>
}

function Progress() {
  return <>
    <circle cx="160" cy="140" r="94" fill={ivory} stroke={powder} strokeWidth="12"/>
    <circle className="rp-ink" cx="160" cy="140" r="94" fill="none" stroke={blue} strokeWidth="9" strokeLinecap="round" transform="rotate(-90 160 140)"/>
    <BookOpen x="145" y="82" size={30}/>
    <text x="160" y="158" fontSize="40" fontWeight="700">100%</text>
    <text x="160" y="184" fontSize="15">Completed</text>
    <circle cx="231" cy="203" r="22" fill={peach}/><Check x="219" y="191"/>
  </>
}

function Voice() {
  return <>
    <Users x="142" y="44" size={36}/>
    {Array.from({length:31},(_,i) => {
      const h=10+Math.abs(Math.sin(i*.57)*Math.sin(i*.19))*100
      return <rect className="rp-wave" key={i} x={22+i*9} y={140-h/2} width="5" height={h} rx="3" fill={i%4===0 ? '#cb805b' : blue} style={{animationDelay:-i*.15+'s'}}/>
    })}
    <text x="160" y="234">Team check-in</text>
  </>
}

function Code() {
  return <g transform="rotate(5 160 140)">
    <CodeXml x="134" y="23" size={52} strokeWidth={1.4}/>
    {['let score = 10','if (true) {','  let score = 20','  console.log(score)','}','console.log(score)'].map((line,i) =>
      <text key={i} x={line.startsWith(' ') ? 69 : 46} y={102+i*26} textAnchor="start" fontFamily="var(--mono)" fontSize="16" fill={i===2 ? '#a35836' : blue} className="rp-line" style={{animationDelay:i*.29+'s'}}>{line}</text>)}
  </g>
}

function Field() {
  return <>
    <g className="rp-satellite"><Satellite x="131" y="8" size={58} strokeWidth={1.3}/></g>
    <path className="rp-beam" d="M160 57 30 174 160 242 290 174Z" fill="#78aad955"/>
    <path d="M24 173 160 103 296 173 160 247Z" fill="#9bbab3" stroke={blue}/>
    {Array.from({length:7},(_,i)=><path key={i} d={'M'+(41+i*18)+' '+(165-i*9)+'l130 70'} stroke={ivory} strokeWidth="5"/>)}
    <path d="M160 104 295 173 226 210 91 139Z" fill="#315f8c66"/>
    <circle cx="160" cy="164" r="29" fill={ivory}/><Sprout x="143" y="147" size={34}/>
  </>
}

function CropHealth() {
  return <Orbit Icon={Sprout}>
    <path className="rp-ink" d="M27 169 67 142 102 183 158 101 198 143 241 95 297 123" stroke="#b96f48" strokeWidth="4" fill="none"/>
    <text x="160" y="225">Crop health</text>
  </Orbit>
}

function Certificate() {
  return <g transform="rotate(-8 160 140)">
    <path d="M30 53H290V229H30Z" fill={ivory} stroke={blue} strokeWidth="2"/>
    <path d="M30 53h98L30 83ZM290 229h-98l98-30Z" fill={blue}/>
    <path d="M290 53h-76l76 28ZM30 229h76l-76-28Z" fill={peach}/>
    <text x="160" y="106" fontWeight="700">IIT Ropar</text>
    <text x="160" y="146" fontSize="30" fontFamily="Caveat, cursive">Harini C</text>
    <path className="rp-ink" d="M83 159H237M113 177H207" stroke={blue}/>
    <Award x="220" y="160" size={49} fill={peach}/>
  </g>
}

function Seal() {
  return <Orbit Icon={Award}>
    <path className="rp-ink" d="M125 197Q73 153 115 88M195 197Q247 153 205 88" stroke={blue} fill="none" strokeWidth="3"/>
    <text x="160" y="222">NPTEL · 2026</text>
    <path d="M160 27l6 17 17 6-17 6-6 17-6-17-17-6 17-6Z" fill={peach}/>
  </Orbit>
}

function Browser({phone=false, profile=false}) {
  return <g transform={phone ? 'translate(96 20)' : 'translate(20 46)'}>
    <rect width={phone ? 128 : 280} height={phone ? 240 : 188} rx="18" fill={ivory} stroke={blue} strokeWidth="3"/>
    {[0,1,2].map(i => <circle key={i} cx={18+i*12} cy="16" r="4" fill={i===0 ? peach : blue}/>)}
    <g className="rp-line">
      <rect x="12" y="32" width={phone ? 104 : 256} height="80" rx="10" fill={powder}/>
      {profile ? <><UserRound x="28" y="47" size={48}/><text x="165" y="81" fontSize="27">Harini C</text></> :
        <><circle cx={phone ? 85 : 224} cy="56" r="14" fill={peach}/>
          <path d={phone ? 'M18 105L48 65L70 90L86 76L110 105Z' : 'M20 105L95 49L156 91L188 66L260 105Z'} opacity=".55"/></>}
    </g>
    {[0,1,2].map(i=><rect className="rp-line" style={{animationDelay:(i+1)*.24+'s'}} key={i}
      x={phone ? 12 : 12+i*88} y={phone ? 124+i*36 : 124} width={phone ? 104 : 80} height={phone ? 28 : 50} rx="7" fill={i===1 ? peach : powder}/>)}
  </g>
}

function Stopwatch() {
  return <>
    <rect x="143" y="13" width="34" height="26" rx="6"/>
    <circle cx="160" cy="145" r="110" fill={ivory} stroke={blue} strokeWidth="7"/>
    {Array.from({length:12},(_,i)=><path key={i} transform={'rotate('+i*30+' 160 145)'} d="M160 48v14" stroke={blue} strokeWidth="4"/>)}
    <path className="watch-hand" d="M160 145V73" stroke="#c27550" strokeWidth="6" strokeLinecap="round"/>
    <circle cx="160" cy="145" r="9"/>
  </>
}

function Game() {
  return <>
    <path className="rp-ink" d="M120 21v238M200 21v238M41 100h238M41 180h238" stroke={blue} strokeWidth="4"/>
    {[0,1,4,2,8].map((cell,i)=><g key={cell} transform={'translate('+(80+cell%3*80)+' '+(60+Math.floor(cell/3)*80)+')'}>
      <g className="rp-line" style={{animationDelay:i*.32+'s'}} strokeWidth="8" strokeLinecap="round">
        {i%2 ? <circle r="23" fill="none" stroke="#c27550"/> : <path d="M-20 -20L20 20M20 -20L-20 20" stroke={blue}/>}
      </g>
    </g>)}
    <path className="rp-ink" style={{animationDelay:'1.65s'}} d="M52 32L268 248" stroke="#bf774a" strokeWidth="5"/>
  </>
}

function Weather() {
  return <>
    <Sun size={126} x="50" y="25" color="#c78151" fill={peach} strokeWidth={1}/>
    <Cloud className="rp-satellite" x="75" y="42" size={180} fill={ivory} strokeWidth={.8}/>
    {[0,1,2,3,4].map(i=><path className="rain-drop" key={i} style={{animationDelay:-i*.23+'s'}} d={'M'+(110+i*27)+' 200l-8 18'} stroke={blue} strokeWidth="5" strokeLinecap="round"/>)}
  </>
}

function Document({resume=false}) {
  return <g transform="rotate(-5 160 140)">
    <rect x="66" y="26" width="188" height="235" rx="12" fill={powder} stroke={blue}/>
    <rect x="58" y="18" width="188" height="235" rx="12" fill={ivory} stroke={blue}/>
    {resume ? <UserRound x="76" y="42" size={44}/> : <rect x="108" y="10" width="90" height="25" rx="8" fill={peach}/>}
    {Array.from({length:resume ? 4 : 5},(_,i)=><g key={i} transform={'translate(80 '+((resume ? 102 : 60)+i*35)+')'}>
      <g className="rp-line" style={{animationDelay:i*.24+'s'}}>
        {!resume && <Check size={23}/>}
        <rect x={resume ? 0 : 38} y="8" width={resume ? 139-i%2*40 : 102} height="7" rx="3" fill={i===0 ? peach : '#8daec9'}/>
      </g>
    </g>)}
  </g>
}

function HospitalBuilding() {
  return <>
    <path d="M25 249V115H295V249Z" fill={powder} stroke={blue} strokeWidth="3"/>
    <rect x="96" y="30" width="128" height="219" rx="6" fill={ivory} stroke={blue} strokeWidth="3"/>
    <path d="M160 48v52M134 74h52" stroke="#c27550" strokeWidth="16"/>
    {[44,116,178,250].map(x=>[139,171].map(y=><rect key={x+y} className="rp-line" style={{animationDelay:x/240+'s'}} x={x} y={y} width="26" height="18" rx="3"/>))}
    <rect x="136" y="205" width="48" height="44"/>
  </>
}

function Cue({icon:Icon, label}) {
  return <Orbit Icon={Icon}>
    <text x="160" y="220" fontSize="16">{label}</text>
    {[0,1,2].map(i=><g key={i} transform={'translate('+(62+i*98)+' '+(i===1 ? 35 : 104)+')'}>
      <circle className="rp-person" style={{animationDelay:i*.3+'s'}} r="9" fill={peach}/>
    </g>)}
  </Orbit>
}

function AttendanceCalendar() {
  return <>
    <rect x="42" y="40" width="236" height="200" rx="22" fill={ivory} stroke={blue} strokeWidth="3"/>
    <path d="M42 86H278" stroke={blue} strokeWidth="2"/>
    <path d="M83 26v30M237 26v30" stroke={blue} strokeWidth="10" strokeLinecap="round"/>
    <text x="160" y="70">Check-ins</text>
    {Array.from({length:15},(_,i) => <g key={i} transform={'translate('+(76+i%5*42)+' '+(117+Math.floor(i/5)*44)+')'}>
      <rect x="-16" y="-16" width="32" height="32" rx="8" fill={powder}/>
      <g className="rp-line" style={{animationDelay:i*.105+'s'}}>
        <circle r="16" fill={i===14 ? peach : blue}/>
        <Check x="-10" y="-10" size={20} color={ivory} strokeWidth={3}/>
      </g>
    </g>)}
  </>
}

function ResumeEditor() {
  return <>
    <Sparkles x="134" y="12" size={52} fill={peach} strokeWidth={1.4}/>
    {['Profile','Education','Skills'].map((label,i) =>
      <g key={label} transform={'translate('+(i===1 ? 60 : 32)+' '+(78+i*59)+')'}>
        <g className="resume-row" style={{animationDelay:i*.37+'s'}}>
          <rect width="228" height="48" rx="12" fill={ivory} stroke={blue}/>
          <text x="16" y="30" textAnchor="start">{label}</text>
          <path d="M120 19h88M120 30h58" stroke={i===1 ? peach : '#94b2ce'} strokeWidth="5" strokeLinecap="round"/>
        </g>
      </g>)}
  </>
}

function PatientMonitor() {
  return <>
    <rect x="23" y="50" width="274" height="165" rx="21" fill={ivory} stroke={blue} strokeWidth="3"/>
    <HeartPulse x="45" y="67" size={30} fill={peach}/>
    <text x="164" y="89">Patient vitals</text>
    {[120,143,166,189].map(y => <path key={y} d={'M40 '+y+'h240'} stroke={powder} strokeWidth="2"/>)}
    <path className="pulse-trace" pathLength="1" d="M40 152h34l9-10 10 10h12l12-40 15 74 12-34h30l9-10 10 10h10l11-40 15 74 12-34h39"
      stroke={blue} strokeWidth="4" fill="none" strokeLinejoin="round" strokeLinecap="round"/>
    <path d="M160 215v24m-42 0h84" stroke={blue} strokeWidth="7" strokeLinecap="round"/>
  </>
}

const scenes = {
  landing:[Browser, () => <Browser phone/>],
  stopwatch:[Stopwatch, () => <Cue icon={Timer} label="Start · Pause · Reset"/>],
  game:[Game, () => <Cue icon={Trophy} label="X wins"/>],
  weather:[Weather, () => <Cue icon={Thermometer} label="Temperature"/>],
  portfolio:[() => <Browser profile/>, () => <Cue icon={FolderCode} label="My projects"/>],
  attendance:[Document,AttendanceCalendar],
  resume:[() => <Document resume/>,ResumeEditor],
  hospital:[HospitalBuilding,PatientMonitor],
  dashboard:[Course,Progress],
  cohort:[() => <People count={14}/>,Voice],
  code:[Code,() => <People count={4}/>],
  cropcare:[Field,CropHealth],
  certificate:[Certificate,Seal],
}

export default function InternshipScene({name,label}) {
  return <div className="rp-scene">
    <svg className="rp-trail" viewBox="0 0 1000 400" preserveAspectRatio="none">
      <path d="M-20 174C210 385 328 29 514 188S840 370 1020 156"/>
    </svg>
    {scenes[name].map((Illustration,i) => <div className="rp-wing" key={i}>
      <svg viewBox="0 0 320 280" fill={blue} textAnchor="middle"><Illustration/></svg>
      {!i && <span>{label}</span>}
    </div>)}
  </div>
}
