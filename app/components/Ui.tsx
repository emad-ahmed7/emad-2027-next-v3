import type { ReactNode } from 'react';

export function Word({footer=false}:{footer?:boolean}) {
  return <svg viewBox="0 0 850 290" preserveAspectRatio="none" role="img" aria-label="Emad"><text x="0" y="255" textLength="850" lengthAdjust="spacingAndGlyphs" fontFamily="Arial Black, Impact, Arial, sans-serif" fontWeight="900" fontSize="280" fill={footer?'#101113':'white'}>EMAD</text></svg>;
}

export function Arrow() {
  return <span className="arrow" aria-hidden="true">→</span>;
}

export function Head({title,description,children}:{title:ReactNode;description:string;children?:ReactNode}) {
  return <div className="section-head"><h2>{title}</h2><div><p>{description}</p>{children}</div></div>;
}

export function Device({title}:{title:string}) {
  return <div className="device" aria-hidden="true"><div className="devicebar"><b/><b/><b/></div><div className="device-screen"><div className="screen-top"><span>{title}</span><span>Menu</span></div><div className="screen-body"><div>{title}</div><div>PROJECT IMAGE</div></div><div className="screen-grid"><div/><div/><div/></div></div></div>;
}
