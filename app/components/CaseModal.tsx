'use client';

import { AnimatePresence, motion } from 'motion/react';
import { projects } from '../data';
import { Arrow } from './Ui';

export function CaseModal({caseStudy,onClose}:{caseStudy:number|null;onClose:()=>void}) {
  return <AnimatePresence>{caseStudy!==null&&<motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={onClose}>
    <motion.div role="dialog" aria-modal="true" aria-label={projects[caseStudy].name} className="case-modal" initial={{y:30}} animate={{y:0}} onClick={event=>event.stopPropagation()}>
      <button className="close" onClick={onClose}>Close ×</button>
      <span className="mono">CASE STUDY / 0{caseStudy+1}</span>
      <h2>{projects[caseStudy].name}</h2><p>{projects[caseStudy].desc}</p>
      <div className="tags">{projects[caseStudy].tags.map(tag=><span key={tag}>{tag}</span>)}</div>
      {projects[caseStudy].url&&<a className="pill mt-6" href={projects[caseStudy].url} target="_blank" rel="noreferrer">Visit live project <Arrow/></a>}
      <p className="mono mt-6">Full case study and original screenshots pending.</p>
    </motion.div>
  </motion.div>}</AnimatePresence>;
}
