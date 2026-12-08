import { steps } from '../data';
import { Head } from './Ui';

export function ProcessSection() {
  return <section className="wrap section" id="process">
    <Head title="From first call to launch" description="A four-stage workflow, with timing agreed to suit the project."/>
    <div className="process">{steps.map((step,index)=><div className="step reveal" key={step[0]}><span className="mono">{step[0]} / STAGE</span><div className={`process-art art-${index}`} aria-hidden="true"><span>{['◎','▧','⌘','↗'][index]}</span></div><h3>{step[1]}</h3><p>{step[2]}</p></div>)}</div>
  </section>;
}

export function AboutSection() {
  return <section className="wrap section about" id="about">
    <div className="about-photo"><img src="/images/about.jpg" alt="Emad Ahmed wearing glasses and a grey shirt"/></div>
    <div className="reveal">
      <h2>I'm Emad. <span>I turn my curiosity into things people can use.</span></h2>
      <p>I have loved making things since childhood. After studying for a Bachelor of Arts and working in furniture retail, I took the leap into web development. GIAIC introduced me to the creative possibilities of code.</p>
      <p>Today I'm a full-stack web developer, frontend enthusiast and co-founder at Proventu AI. Self-learning, experimentation and the craft of building expressive digital experiences continue to drive my work.</p>
    </div>
  </section>;
}
