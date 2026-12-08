'use client';

import { AnimatePresence, motion } from 'motion/react';
import { email, services } from '../data';
import { Arrow } from './Ui';

type Props = {
  menu: boolean;
  setMenu: (value: boolean) => void;
  mobileMenu: boolean;
  setMobileMenu: (value: boolean) => void;
  setService: (index: number) => void;
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
};

export function Navigation({menu,setMenu,mobileMenu,setMobileMenu,setService,darkMode,setDarkMode}:Props) {
  return <>
    <nav className="nav">
      <a href="#top" className="logo">Emad</a>
      <div className="nav-right">
        <div className="nav-links">
          <a href="#work">Works</a>
          <div className="dropdown" onMouseEnter={()=>setMenu(true)} onMouseLeave={()=>setMenu(false)}>
            <button onClick={()=>setMenu(!menu)} aria-expanded={menu}>Services ⌄</button>
            {menu&&<div className="drop-menu">{services.map((service,index)=><a key={service[0]} href="#services" onClick={()=>{setService(index);setMenu(false)}}>{service[0]}</a>)}</div>}
          </div>
          <a href="#about">About</a><a href="#contact">Contact</a>
        </div>
        <button className="theme-toggle" type="button" aria-label={darkMode?'Switch to light mode':'Switch to night mode'} aria-pressed={darkMode} onClick={()=>setDarkMode(!darkMode)}>
          <span aria-hidden="true">{darkMode?'☀':'☾'}</span><span className="theme-toggle-label">{darkMode?'Day':'Night'}</span>
        </button>
        <a href="#contact" className="start">Start a project <Arrow/></a>
        <button className="mobile-toggle" aria-label="Open navigation" aria-expanded={mobileMenu} onClick={()=>setMobileMenu(!mobileMenu)}><span/><span/></button>
      </div>
    </nav>
    <AnimatePresence>{mobileMenu&&<motion.div className="mobile-menu" initial={{opacity:0,y:-16}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-16}}>
      <div className="mobile-menu-head"><a href="#top" onClick={()=>setMobileMenu(false)}>Emad</a><button aria-label="Close navigation" onClick={()=>setMobileMenu(false)}>×</button></div>
      {[["Works⁵","#work"],["Services⁵","#services"],["About","#about"],["Contact","#contact"]].map(([label,href])=><a className="mobile-menu-link" key={href} href={href} onClick={()=>setMobileMenu(false)}>{label}<span>↗</span></a>)}
      <a className="start" href="#contact" onClick={()=>setMobileMenu(false)}>Start a project <Arrow/></a>
      <div className="mobile-menu-foot"><span>Based in Pakistan</span><a href={`mailto:${email}`}>{email}</a></div>
    </motion.div>}</AnimatePresence>
  </>;
}
