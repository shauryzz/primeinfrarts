'use client';
import {useEffect,useState} from 'react';
import Image from 'next/image';
import {publicNames,sectors} from '@/data/clients';
import {sectorVisuals} from '@/data/visuals';
export default function SectorGallery(){const [selected,setSelected]=useState<number|null>(null);const current=selected===null?null:sectors[selected];
 useEffect(()=>{if(selected===null)return;const old=document.body.style.overflow;document.body.style.overflow='hidden';const onKey=(e:KeyboardEvent)=>{if(e.key==='Escape')setSelected(null)};window.addEventListener('keydown',onKey);return()=>{document.body.style.overflow=old;window.removeEventListener('keydown',onKey)}},[selected]);
 return <><div className="sectors-gallery">{sectors.map((s,i)=><button type="button" className={`sector-poster sector-${i+1}`} key={s.id} onClick={()=>setSelected(i)} aria-label={`Explore ${s.title}`}><Image src={sectorVisuals[s.id]} fill alt="" sizes="(max-width:760px) 100vw, 45vw" unoptimized/><span className="sector-gradient"/><span className="sector-poster-title">{s.title}<span>↗</span></span></button>)}</div>
 {current&&<div className="sector-dialog" role="dialog" aria-modal="true" aria-label={current.title}>
   <button aria-label="Close sector details" className="sector-backdrop" onClick={()=>setSelected(null)}/>
   <div className="sector-sheet"><button type="button" className="sheet-close" autoFocus onClick={()=>setSelected(null)}>Close <span aria-hidden="true">×</span></button><div className="sheet-image"><Image src={sectorVisuals[current.id]} alt={`Illustrative ${current.title.toLowerCase()} setting`} fill sizes="(max-width:800px) 100vw, 42vw" unoptimized/><span>Illustrative industry imagery, not a project photograph</span></div><div className="sheet-content"><h2>{current.title}</h2><p>{current.intro}</p><div className="sheet-projects">{(publicNames[current.id]||current.projects.map(p=>p.name)).map((v,i)=><div key={i}><span>{String(i+1).padStart(2,'0')}</span><strong>{v}</strong></div>)}</div><div className="sheet-pager"><button type="button" onClick={()=>setSelected(x=>x===null?null:(x+sectors.length-1)%sectors.length)}>← Previous</button><button type="button" onClick={()=>setSelected(x=>x===null?null:(x+1)%sectors.length)}>Next →</button></div></div></div>
 </div>}
 </>}
