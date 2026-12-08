'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { IntroSection } from './components/IntroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import { ProcessSection, AboutSection } from './components/ProcessAndAbout';
import { ResumeSection, FAQSection } from './components/ResumeAndFaq';
import { ContactSection, Footer } from './components/ContactAndFooter';
import { CaseModal } from './components/CaseModal';
import { GsapCursor } from './components/GsapCursor';

export default function Home() {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [service,setService] = useState(0);
  const [loaded,setLoaded] = useState(false);
  const [menu,setMenu] = useState(false);
  const [mobileMenu,setMobileMenu] = useState(false);
  const [caseStudy,setCaseStudy] = useState<number|null>(null);
  const [notice,setNotice] = useState('');
  const [darkMode,setDarkMode] = useState(false);
  const [themeReady,setThemeReady] = useState(false);

  useEffect(()=>{
    setDarkMode(window.localStorage.getItem('portfolio-theme')==='dark');
    setThemeReady(true);
  },[]);

  useEffect(()=>{
    if(themeReady)window.localStorage.setItem('portfolio-theme',darkMode?'dark':'light');
  },[darkMode,themeReady]);

  useEffect(()=>{
    const timer=setTimeout(()=>setLoaded(true),reduced?0:850);
    return ()=>clearTimeout(timer);
  },[reduced]);

  useEffect(()=>{
    gsap.registerPlugin(ScrollTrigger);
    if(reduced)return;

    const lenis=new Lenis({duration:1.15,smoothWheel:true});
    const tick=(time:number)=>lenis.raf(time*1000);
    gsap.ticker.add(tick);
    lenis.on('scroll',ScrollTrigger.update);

    const context=gsap.context(()=>{
      gsap.from('.hero-word',{y:40,opacity:0,duration:1.1,ease:'power3.out'});
      gsap.from('.hero-portrait',{y:65,opacity:0,duration:1.25,ease:'power3.out'});
      gsap.utils.toArray<HTMLElement>('.reveal').forEach(element=>{
        gsap.from(element,{y:32,opacity:0,duration:.8,ease:'power2.out',scrollTrigger:{trigger:element,start:'top 92%',once:true}});
      });
    },root);

    return ()=>{
      context.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  },[reduced]);

  useEffect(()=>{
    if(!notice)return;
    const timer=setTimeout(()=>setNotice(''),3500);
    return ()=>clearTimeout(timer);
  },[notice]);

  useEffect(()=>{
    if(caseStudy===null)return;
    const close=(event:KeyboardEvent)=>{
      if(event.key==='Escape')setCaseStudy(null);
    };
    window.addEventListener('keydown',close);
    return ()=>window.removeEventListener('keydown',close);
  },[caseStudy]);

  const onDownloadCV=()=>setNotice('Your original CV has not been supplied yet.');

  return <div ref={root} id="top" className={darkMode?'theme-dark':''}>
    <GsapCursor/>
    <AnimatePresence>{!loaded&&<motion.div className="loader" exit={{y:'-100%'}} transition={{duration:.55,ease:[.76,0,.24,1]}}>
      <div className="mono">DESIGN / 2027</div>
      <motion.svg viewBox="0 0 280 100" width="280" aria-label="Emad handwritten">
        <motion.path d="M12 74 L26 17 L79 17 M23 44 L62 44 M14 74 L69 74 M85 74 L99 35 L112 56 L133 34 L121 74 M134 74 Q151 26 164 43 L158 74 Q177 40 185 43 L174 74 M198 74 Q187 61 203 46 Q217 35 227 46 L218 74 M240 75 Q222 57 243 45 Q254 40 258 48 L271 12 L257 77" stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" initial={{pathLength:0}} animate={{pathLength:1}} transition={{duration:.7}}/>
      </motion.svg>
      <div className="mono">PORTFOLIO</div>
    </motion.div>}</AnimatePresence>

    <Header mobileMenu={mobileMenu} setMobileMenu={setMobileMenu} onDownloadCV={onDownloadCV}/>
    <Navigation menu={menu} setMenu={setMenu} mobileMenu={mobileMenu} setMobileMenu={setMobileMenu} setService={setService} darkMode={darkMode} setDarkMode={setDarkMode}/>

    <main>
      <IntroSection/>
      <ProjectsSection onCaseStudy={setCaseStudy}/>
      <ServicesSection service={service} setService={setService} darkMode={darkMode}/>
      <ProcessSection/>
      <AboutSection/>
      <ResumeSection onDownloadCV={onDownloadCV}/>
      <FAQSection/>
      <ContactSection reduced={Boolean(reduced)}/>
    </main>

    <Footer setService={setService}/>
    <CaseModal caseStudy={caseStudy} onClose={()=>setCaseStudy(null)}/>
    {notice&&<div role="status" className="notice show">{notice}</div>}
  </div>;
}
