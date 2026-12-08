'use client';

import { motion } from 'motion/react';
import { email, services } from '../data';
import { Arrow, Word } from './Ui';

export function ContactSection({reduced}:{reduced:boolean}) {
  return <section className="contact" id="contact">
    <div className="contact-copy"><h2>Let's build something worth visiting.</h2><a href={`mailto:${email}`} className="pill">Write to me <Arrow/></a><p className="mono mt-5">{email}</p></div>
    <motion.img className="contact-portrait" src="/images/hero.png" alt="Illustrated portrait of Emad" whileHover={reduced?{}:{scale:1.035,rotate:-1}} transition={{type:'spring',stiffness:180,damping:20}}/>
  </section>;
}

export function Footer({setService}:{setService:(index:number)=>void}) {
  return <footer className="footer">
    <div className="footer-top">
      <div><h4>SAY HELLO</h4><a className="footer-email" href={`mailto:${email}`}>{email}</a><p>Based in Pakistan</p><p>Co-founder at Proventu AI</p></div>
      <div><h4>Site</h4><a href="#work">Works</a><a href="#about">About</a><a href="#contact">Contact</a></div>
      <div><h4>Services</h4>{services.map((service,index)=><a key={service[0]} href="#services" onClick={()=>setService(index)}>{service[0]}</a>)}</div>
      <div><h4>Follow</h4><a href="https://github.com/Mr-devp-emad" target="_blank" rel="noreferrer">GitHub ↗</a></div>
    </div>
    <div className="footer-word"><Word footer/></div>
    <div className="footer-bottom"><span>© 2027 Emad Ahmed · UI prototype</span><a href="#top">Back to top ↑</a></div>
  </footer>;
}
