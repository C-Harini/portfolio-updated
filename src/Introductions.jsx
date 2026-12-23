import React, { useState } from 'react'
import { ArrowUpRight, Github, GraduationCap, Linkedin, Mail, SquareTerminal } from 'lucide-react'
import { asset, personal, socials } from './portfolio'
import './introductions.css'
import './ink.css'

function Portrait() {
  return <img className="intro-photo" src={asset('harini-badge.png')} alt="Harini C."/>
}

function Signature() {
  return <h1 aria-label={personal.name}>
    <svg viewBox="0 0 478 144" aria-hidden="true" className="signature">
      <path pathLength="1" d="M15 53 Q7 30 49 14 Q64 9 57 30 L23 117 M12 84 Q38 66 119 55 M123 11 Q96 62 86 111 Q84 125 108 103"/>
      <path pathLength="1" d="M162 74 C149 48 101 107 120 111 Q132 114 163 73 Q142 136 189 83 L197 66 L180 111 Q210 55 223 71 L220 79 Q227 86 245 69 Q211 143 270 83 L280 65 L264 110 Q320 36 306 83 Q288 143 347 68 Q318 135 367 92 M251 47 l4 -6 M353 46 l4 -6"/>
      <path pathLength="1" d="M448 52 C475 -17 401 16 378 79 C356 147 427 104 453 78 M461 105 l2 -3"/>
      <path pathLength="1" d="M55 136 Q202 108 428 126"/>
    </svg>
  </h1>
}

export default function Introductions({resume}) {
  const [wait] = useState(() => location.hash || window.scrollY ? '0s' : '1.3s')
  return <section id="home" className="hero intro-preview wrap" style={{'--wait':wait}}>
    <div className="intro-query"><SquareTerminal aria-hidden="true"/><span>Who is Harini?</span></div>
    <div className="ink-sheet postcard">
      <div className="ink-copy">
        <p className="ink-hello">A little hello from</p>
        <Signature/>
        <p className="ink-role">AI & machine learning <span>✦</span> Full-stack development</p>
        <p className="intro-summary">I’m a computer science student exploring how machines understand language. I build web apps that help people plan, from choosing courses to rotating crops.</p>
      </div>
      <div className="ink-details">
        <div className="ink-picture"><Portrait/></div>
        <div className="ink-college"><strong>{personal.school}</strong><span>{personal.degree}</span></div>
        <mark><GraduationCap size={20}/> {personal.cgpa} CGPA</mark>
      </div>
      <svg className="ink-art" viewBox="0 0 180 80" aria-hidden="true">
        <path d="M2 30q20 -16 46 0t48 0M2 42q20 -16 46 0t48 0M2 54q20 -16 46 0t48 0M87 41a35 35 0 1 0 70 0a35 35 0 1 0 -70 0M99 41l46 -14 -22 29 -5 -13 -19 -2 46 -14 -27 16"/>
      </svg>
    </div>
    <div className="intro-links">
      <a className="button" href="#projects">View projects <ArrowUpRight size={17}/></a>
      {resume}
      <a aria-label="GitHub" href={socials[0][1]}><Github/></a>
      <a aria-label="LinkedIn" href={socials[1][1]}><Linkedin/></a>
      <a aria-label="Email Harini" href={'mailto:'+personal.email}><Mail/></a>
    </div>
  </section>
}
