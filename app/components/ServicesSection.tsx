'use client';

import { AnimatePresence, motion } from 'motion/react';
import { services } from '../data';
import { Device, Head } from './Ui';

export function ServicesSection({service,setService,darkMode}:{service:number;setService:(index:number)=>void;darkMode:boolean}) {
  const backgrounds=darkMode?['#261a35','#302039','#211a39','#35203a','#1d2b38']:['#a5d6e2','#dfbaa2','#c6c8ed','#d8c6a2','#b7d5bc'];
  return <section id="services" className="wrap section">
    <Head title="Five things I do well" description="From the first conversation through design, development and support."><a className="section-link" href="#services">All services</a></Head>
    <div className="service-grid">
      <div className="service-list">{services.map((item,index)=><button key={item[0]} className="service-row text-left w-full" onMouseEnter={()=>setService(index)} onFocus={()=>setService(index)} onClick={()=>setService(index)} aria-pressed={service===index}><span className="mono">0{index+1}</span><h3>{item[0]}</h3><p>{item[1]}</p></button>)}</div>
      <motion.div className="service-art" animate={{background:backgrounds[service]}}>
        <AnimatePresence mode="wait"><motion.div key={service} className="w-full" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-12}}><span className="artlabel">0{service+1} / 05 · {services[service][0]}</span><Device title={services[service][0]}/></motion.div></AnimatePresence>
      </motion.div>
    </div>
  </section>;
}
