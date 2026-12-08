'use client';

import { projects } from '../data';
import { Arrow, Device, Head } from './Ui';

export function ProjectsSection({onCaseStudy}:{onCaseStudy:(index:number)=>void}) {
  return <section className="wrap section" id="work">
    <Head title={<>Selected work<sup>(05)</sup></>} description="Five projects in e-commerce, motion, job marketplaces and modern web applications."><a className="section-link" href="#project-0">All 5 projects</a></Head>
    {projects.map((project,index)=><article className={`project project-${project.color}`} id={`project-${index}`} key={project.name} style={{top:90+index*8}}>
      <div className="project-info">
        <header className="mono"><span>0{index+1} / 05</span><span>{project.kind}</span></header>
        <h3>{project.name}</h3><span className="sub mono">{project.sub}</span><p>{project.desc}</p>
        <div className="tags">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
        <div className="project-end"><div><strong>{project.metric}</strong><span className="project-note">{project.sub}</span></div><button className="case-button" onClick={()=>onCaseStudy(index)}>View case study <Arrow/></button></div>
      </div>
      <div className={`visual ${project.color}`}>
        <span className="mono">{project.name}</span><h4>{project.headline}</h4><p>{project.sub}</p>
        {project.image?<img className="project-screenshot" src={project.image} alt={`${project.name} project screenshot`}/>:<><span className="preview-label">PREVIEW WIREFRAME · ORIGINAL PROJECT SCREENSHOT PENDING</span><Device title={project.name}/></>}
      </div>
    </article>)}
  </section>;
}
