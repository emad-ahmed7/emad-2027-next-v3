export function IntroSection() {
  const technologies = ['Next.js','React','TypeScript','JavaScript','GSAP','Motion','Tailwind CSS','Node.js','PostgreSQL','MongoDB'];
  const icons = ['◉','⚛','TS','JS','↗','◇','≈','⬡','▤','●'];
  return <section className="wrap intro">
    <h2 className="reveal">Your website is the first step in how people experience your brand.<br/><span className="gray">I build that experience with care.</span></h2>
    <div className="tech">{technologies.map((technology,index)=><span key={technology} className="chip"><i>{icons[index]}</i>{technology}</span>)}</div>
    <div className="three">
      <div><h3>What I do</h3><p>Responsive websites, animated frontends and full-stack applications with modern web technologies.</p></div>
      <div><h3>Who it's for</h3><p>Founders, teams and businesses looking for creative, reliable development.</p></div>
      <div><h3>What you get</h3><p>Considered interfaces and functional experiences across screen sizes. <a className="underline" href="#about">About me</a></p></div>
    </div>
  </section>;
}
