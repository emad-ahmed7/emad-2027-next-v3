'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { email, faqs, tools } from '../data';
import { Arrow, Head } from './Ui';

export function ResumeSection({onDownloadCV}:{onDownloadCV:()=>void}) {
  const experience = [
    ['Now','Co-founder, Proventu AI','Co-founder at Proventu AI, bringing my interest in technology and creative development together.'],
    ['Before','General Salesman','Furniture retail experience.'],
    ['Education','Bachelor of Arts','University studies.'],
    ['Technical education','GIAIC','Programming, web development and problem-solving.']
  ];
  return <section className="wrap section" id="resume">
    <Head title="My résumé" description="Experience, education and the tools I work with."/>
    <div className="resume">
      <div><h3>Emad Ahmed</h3><p>Full-stack web developer and Co-founder at Proventu AI.</p><button onClick={onDownloadCV} className="cv-btn">Download CV <Arrow/></button><button onClick={onDownloadCV} className="underline">View in browser ↗</button><p className="mono mt-4">PDF PENDING · PAKISTAN</p></div>
      <div>{experience.map(row=><div className="resume-row" key={row[0]}><span className="mono">{row[0]}</span><div><h4>{row[1]}</h4><p>{row[2]}</p></div></div>)}<div className="resume-row"><span className="mono">Tools</span><div className="tags">{tools.map(tool=><span key={tool}>{tool}</span>)}</div></div></div>
    </div>
  </section>;
}

export function FAQSection() {
  const [active,setActive] = useState<number|null>(null);
  return <section className="wrap section faq" id="faq">
    <div className="faq-left"><h2>Questions, answered</h2><div className="faq-art"><img src="/images/hero.png" alt=""/></div><p>Have a project in mind? Tell me a little about what you're building.</p><a className="underline" href={`mailto:${email}`}>Write to me ↗</a></div>
    <div>{faqs.map((faq,index)=><div className="faq-item" key={faq[0]}><button className="faq-question" onClick={()=>setActive(active===index?null:index)} aria-expanded={active===index}>{faq[0]}<span>{active===index?'−':'+'}</span></button><AnimatePresence>{active===index&&<motion.div initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} className="overflow-hidden"><p className="faq-answer">{faq[1]}</p></motion.div>}</AnimatePresence></div>)}</div>
  </section>;
}
