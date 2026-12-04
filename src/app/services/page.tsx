import type {Metadata} from 'next';
import Image from 'next/image';
import Link from 'next/link';
import ServiceCatalogue from '@/components/ServiceCatalogue';
import {visuals} from '@/data/visuals';
export const metadata:Metadata={title:'Our expertise',description:'Explore our civil construction, interior works, and infrastructure capabilities across India.'};
const lines=[
 {id:'civil',num:'01',name:'Civil Construction',title:'The discipline beneath every building.',text:'We prepare, form and construct the spaces that depend on sound engineering and careful execution.',image:visuals.concrete,detail:visuals.rebar},
 {id:'interiors',num:'02',name:'Interior Execution',title:'Made to be lived in. Built to endure.',text:'We carry the same level of care into partitions, ceilings, acoustics, flooring, finishes and essential interior systems.',image:visuals.lobby,detail:visuals.auditorium},
 {id:'infrastructure',num:'03',name:'Infrastructure',title:'Beyond the building envelope.',text:'We deliver roads, industrial flooring and external civil works, with broader infrastructure capabilities available to discuss.',image:visuals.infrastructure,detail:visuals.floor},
];
export default function ServicesPage(){return <>
 <section className="services-opener wrap"><div className="services-opening-text" data-appear><h1>Everything starts<br/><i>with how it’s built.</i></h1><p>We work across the entire construction sequence: from land and structure to the interiors and systems that make a space complete.</p></div><div className="services-opening-images"><div><Image src={visuals.structure} fill sizes="(max-width:800px) 55vw, 34vw" alt="Exposed concrete beams and columns in angled sunlight" unoptimized/></div><div><Image src={visuals.gallery} fill sizes="(max-width:800px) 45vw, 31vw" alt="Concrete atrium with a light-coloured reception counter" unoptimized/></div></div></section>
 <div className="service-jump-nav" aria-label="Service categories"><div className="wrap"><span>Explore the disciplines</span><nav>{lines.map(c=><a key={c.id} href={`#${c.id}`}>{c.name}</a>)}</nav></div></div>
 {lines.map((s,i)=><section className={`service-detail service-detail-${i}`} id={s.id} key={s.id}><div className="wrap"><div className="service-lead" data-appear><div><h2>{s.name}</h2><p>{s.text}</p></div><span className="service-large-no">{s.num}</span></div><div className="service-detail-grid"><div className="service-visual"><div className="service-visual-main" data-appear><Image src={s.image} alt={`Illustrative ${s.name.toLowerCase()} work`} fill sizes="(max-width:900px) 100vw, 48vw" unoptimized/></div><div className="service-visual-inset" data-appear><Image src={s.detail} alt={`Closer view of ${s.name.toLowerCase()} workmanship`} fill sizes="(max-width:900px) 50vw, 20vw" unoptimized/></div></div><div className="service-details-right" data-appear><h3>{s.title}</h3><p>Explore the scope of our {s.name.toLowerCase()} services.</p><ServiceCatalogue id={s.id}/></div></div></div></section>)}
 <section className="service-cta"><div className="wrap"><h2>A project with multiple needs?<br/><i>We work across disciplines.</i></h2><Link href="/contact" className="action-ivory">Discuss your requirements <span>↗</span></Link></div></section>
 </>}
