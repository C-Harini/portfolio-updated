import React from 'react'
import { BrainCircuit, Layers, Gamepad2, MessagesSquare, Network, Wrench } from 'lucide-react'
import { SiC, SiCplusplus, SiPython, SiJavascript, SiTypescript, SiHtml5, SiCss, SiReact, SiNodedotjs, SiExpress, SiSpringboot, SiMongodb, SiMysql, SiVite, SiGit, SiGithub, SiJenkins, SiPostman, SiFigma } from 'react-icons/si'
import { FaJava } from 'react-icons/fa6'
import { VscVscode } from 'react-icons/vsc'

const tools = {
  'Deep Learning':[Layers,'#ae5575'], AI:[BrainCircuit,'#795c99'], 'Machine Learning':[Network,'#307870'], NLP:[MessagesSquare,'#476ab3'],
  C:[SiC,'#4875a6'], 'C++':[SiCplusplus,'#17558b'], Python:[SiPython,'#3575a5'], Java:[FaJava,'#af4c33'],
  JavaScript:[SiJavascript,'#bc8a08'], TypeScript:[SiTypescript,'#2874ba'],
  HTML:[SiHtml5,'#db542e'], CSS:[SiCss,'#6345a0'], React:[SiReact,'#1283a4'],
  'Node.js':[SiNodedotjs,'#48833a'], Express:[SiExpress,'#2e3944'], 'Spring Boot':[SiSpringboot,'#528836'],
  MongoDB:[SiMongodb,'#388550'], MySQL:[SiMysql,'#24648b'], Pygame:[Gamepad2,'#7c6399'], Vite:[SiVite,'#7661c1'],
  Git:[SiGit,'#db5538'], GitHub:[SiGithub,'#253447'], 'VS Code':[VscVscode,'#197bc0'],
  Jenkins:[SiJenkins,'#9d4d3a'], Postman:[SiPostman,'#dc612b'], Figma:[SiFigma,'#7651a6'],
}

export default function ToolIcon({name}) {
  const [Icon,color] = tools[name] ?? [Wrench,'#315f8c']
  return <Icon size={28} color={color} aria-hidden="true"/>
}
