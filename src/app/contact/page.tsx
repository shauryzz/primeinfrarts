import type {Metadata} from 'next';
import Image from 'next/image';
import ProjectEnquiry from '@/components/ProjectEnquiry';
import {visuals} from '@/data/visuals';
export const metadata:Metadata={title:'Contact',description:'Share a construction, interior or infrastructure enquiry with Primeinfrarts.'};
export default function ContactPage(){return <>
 <section className="contact-hero"><div className="wrap contact-hero-grid"><div data-appear><h1>Let’s build<br/><i>something exceptional.</i></h1><p>Tell us what you’re planning. From early conversations to ready-to-execute projects, we’re here to understand your requirements.</p></div><div className="contact-hero-photo" data-appear><Image src={visuals.interior} fill sizes="(max-width:850px) 100vw, 44vw" alt="Vertical timber slats separate two areas in a finished interior" priority unoptimized/></div></div></section>
 <section className="contact-content"><div className="wrap contact-grid"><aside data-appear><h2>Begin with<br/><i>a conversation.</i></h2><p>We work across India on civil construction, infrastructure and interior execution.</p><div className="contact-info"><div><span>Email</span><strong>To be updated</strong></div><div><span>Phone</span><strong>To be updated</strong></div><div><span>Office location</span><strong>To be updated</strong></div></div></aside><div data-appear><ProjectEnquiry/></div></div></section>
 </>}
