import type {Metadata} from 'next';
import Image from 'next/image';
import Link from 'next/link';
import PartnerWall from '@/components/PartnerWall';
import SectorGallery from '@/components/SectorGallery';
import {visuals} from '@/data/visuals';
import {associations} from '@/data/clients';
export const metadata:Metadata={title:'Our Work',description:'Our historical experience across hospitals, embassies, institutions, industrial projects, commercial interiors and more.'};
export default function WorkPage(){return <>
 <section className="work-hero"><Image src={visuals.auditorium} fill sizes="100vw" alt="Illustrative wood-lined auditorium designed for acoustic comfort" priority unoptimized/><div className="work-hero-shade"/><div className="wrap work-hero-copy"><h1>Different spaces.<br/><i>One standard of care.</i></h1><p>Our experience reaches across industries, institutions and highly specialised interiors.</p></div></section>
 <section className="featured-orgs wrap"><div className="featured-head" data-appear><h2>Good company<br/><i>to keep.</i></h2><p>Our records include assignments for recognised organisations and work alongside major contractors. We present these names as part of our historical experience, not as claims of current endorsement.</p></div><div data-appear><PartnerWall/></div><div className="diplomatic-line" data-appear><div><h3>Diplomatic environments</h3></div><p>Canadian High Commission · New Zealand High Commission · Embassy of Spain · High Commission of Nigeria · Embassy of the Sultanate of Oman</p></div></section>
 <section className="sector-portfolio"><div className="wrap sector-heading" data-appear><h2>Work, across<br/><i>many worlds.</i></h2><p>Explore our experience by sector. Open a chapter to see the organisations represented in our historical records.</p></div><div className="wrap"><SectorGallery/><div className="industry-associations" data-appear><h3>Industry Associations</h3><p>Our historical records also include work with principal contractors and industry organisations.</p><ul>{associations.map(item=><li key={item.name}>{item.name.replace(/ \(as recorded\)$/ ,'')}</li>)}</ul></div></div><div className="work-archive-note wrap"><p>Industry images are editorial illustrations, not photographs of the named projects. Historical records vary in scope and include work through principal contractors or agencies.</p></div></section>
 <section className="work-closing"><div className="wrap"><h2>Make the next project<br/><i>a lasting one.</i></h2><Link href="/contact" className="action-ivory">Start a conversation <span>↗</span></Link></div></section>
 </>}
