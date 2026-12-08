'use client';

import { motion, AnimatePresence } from 'motion/react';
import { email } from '../data';
import { Arrow, Word } from './Ui';

type Props = {
  mobileMenu: boolean;
  setMobileMenu: (value: boolean) => void;
  onDownloadCV: () => void;
};

export function Header({mobileMenu,setMobileMenu,onDownloadCV}:Props) {
  return <>
    <header className="hero">
      <a className="brand" href="#top"><img className="avatar" src="/images/avatar.jpg" alt=""/>Emad</a>
      <button className="hero-menu mobile-toggle" aria-label="Open navigation" aria-expanded={mobileMenu} onClick={()=>setMobileMenu(!mobileMenu)}><span/><span/></button>
      <span className="tag mono">{'<h1>'}</span>
      <h1 className="hero-word"><Word/></h1>
      <span className="tagclose mono">{'</h1>'}</span>
      <img className="hero-portrait" src="/images/hero.png" alt="Illustrated portrait of Emad in a black suit"/>
      <div className="hero-bottom">
        <span className="mono">— FULL-STACK WEB DEVELOPER</span>
        <div className="actions"><a className="pill" href="#work">View my work <Arrow/></a><a className="underline" href="#contact">Get in touch</a></div>
        <div className="proof"><span className="proof-icon">05</span><span>Five selected projects<br/>Co-founder at Proventu AI</span></div>
      </div>
      <aside className="hero-panel">
        <nav><a href="#work">Work</a><a href="#about">About</a><a href="#services">Services</a><a href="#contact">Contact</a></nav>
        <h3>Hi, I'm <span className="accent">Emad.</span> I build <span className="accent">fast, modern</span> websites and full-stack applications.</h3>
        <div className="hero-bullets"><span>Clean, scalable code</span><span>Smooth motion</span><span>Responsive on every screen</span></div>
        <div className="cv-area">
          <p className="mono">RÉSUMÉ</p>
          <div className="cv-card"><h4>Emad Ahmed</h4><p>Full-stack developer · Co-founder at Proventu AI</p><button className="cv-btn" onClick={onDownloadCV}>Download CV <Arrow/></button></div>
          <div className="cv-foot mono">PDF · TO BE ADDED</div>
          <div className="cv-status"><span className="mono accent">BASED IN PAKISTAN</span><p>Open to project enquiries</p></div>
        </div>
      </aside>
    </header>
  </>;
}
