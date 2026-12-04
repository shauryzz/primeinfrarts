import Link from 'next/link';
import Image from 'next/image';
import CinematicStage from '@/components/CinematicStage';
import LegacyStory from '@/components/WallStudy';
import styles from '@/components/Homepage.module.css';
import FinishSequence from '@/components/FinishSequence';
import FilmReel from '@/components/FilmReel';
import PartnerWall from '@/components/PartnerWall';
import {homepageOrganisations, visuals} from '@/data/visuals';
export default function Home(){return <div className={styles.home}>
 <CinematicStage/>
 <LegacyStory/>
 <FinishSequence/>
 <section className="material-spotlight" aria-labelledby="material-spotlight-title">
   <div className="wrap material-spotlight-heading" data-appear>
     <h2 id="material-spotlight-title">The detail makes<br/><span>the difference.</span></h2>
     <p>We build with the whole space in mind. From structural floors to the final surface, every element has a purpose.</p>
   </div>
   <div className="material-spotlight-gallery" aria-label="Construction and interior finishing capabilities">
     <Link href="/services#interiors" className="material-feature" data-appear aria-label="Explore stonework and flooring services">
       <Image src={visuals.stone} alt="Marble stair treads alongside slender metal handrails" fill sizes="(max-width:700px) 86vw, 25vw" unoptimized/>
       <span className="material-feature-name">Stone &amp; Flooring <span aria-hidden="true">↗</span></span>
     </Link>
     <Link href="/services#interiors" className="material-feature" data-appear aria-label="Explore ceiling and acoustic services">
       <Image src={visuals.ceiling} alt="Timber boards and exposed beams seen from below" fill sizes="(max-width:700px) 86vw, 25vw" unoptimized/>
       <span className="material-feature-name">Ceilings &amp; Acoustics <span aria-hidden="true">↗</span></span>
     </Link>
     <Link href="/services#infrastructure" className="material-feature" data-appear aria-label="Explore industrial flooring services">
       <Image src={visuals.floor} alt="A worker guides a power trowel across a concrete floor" fill sizes="(max-width:700px) 86vw, 25vw" unoptimized/>
       <span className="material-feature-name">Industrial Flooring <span aria-hidden="true">↗</span></span>
     </Link>
     <Link href="/services#interiors" className="material-feature" data-appear aria-label="Explore carpentry and joinery services">
       <Image src={visuals.timber} alt="Closely spaced timber slats form a screen beside a stone floor" fill sizes="(max-width:700px) 86vw, 25vw" unoptimized/>
       <span className="material-feature-name">Joinery &amp; Detailing <span aria-hidden="true">↗</span></span>
     </Link>
   </div>
   <div className="wrap material-spotlight-bottom" data-appear>
     <p>One standard of care, across every discipline.</p>
     <Link href="/services" className="material-explore">Discover what we do <span aria-hidden="true">↗</span></Link>
   </div>
 </section>
 <FilmReel/>
 <section className="craft-section" aria-labelledby="craft-section-title"><div className="wrap"><div className="craft-heading" data-appear><div><h2 id="craft-section-title">Built with skill.<br/><i>Finished with intent.</i></h2></div><p>We work from excavation to the last interior detail, across demanding technical, commercial and institutional environments.</p></div><div className="craft-stage" data-appear><figure className="craft-primary"><Image src={visuals.rebar} fill alt="Ribbed steel reinforcing bars seen at close range in angled light" sizes="(max-width:700px) 100vw, 58vw" unoptimized/><figcaption><strong>Precision in every layer.</strong></figcaption></figure><div className="craft-secondary"><figure className="craft-secondary-card"><Image src={visuals.craft} fill alt="A joiner holds a chisel against timber while raising a wooden mallet" sizes="(max-width:700px) 100vw, 34vw" unoptimized/><figcaption><strong>Materials resolved with care.</strong></figcaption></figure><figure className="craft-secondary-card"><Image src={visuals.stage} fill alt="Rows of seats beneath the curved timber ribs of a concert hall" sizes="(max-width:700px) 100vw, 34vw" unoptimized/><figcaption><strong>Spaces shaped for performance.</strong></figcaption></figure></div></div><div className="craft-manifesto" data-appear><p>Technical depth, material discipline and finishes that feel considered at every scale.</p><Link href="/services" className="craft-text-link">Explore all services <span aria-hidden="true">↗</span></Link></div></div></section>
 <section className="home-partners"><div className="wrap"><div className="partners-header" data-appear><h2>Experience across<br/><i>distinct environments.</i></h2><div><p>Our historical records include work for major organisations, public institutions, hospitals, media spaces and industrial clients.</p><Link className="line-link" href="/work">See the experience archive <span aria-hidden="true">↗</span></Link></div></div><div data-appear><PartnerWall compact organisations={homepageOrganisations}/></div><p className="logos-qualifier">Featured organisations from historical project and association records. The nature of individual relationships varies.</p></div></section>
 <section className="last-image"><Image src={visuals.evening} alt="A broad illuminated canopy welcomes visitors at a building entrance after dark" fill sizes="100vw" unoptimized/><div className="last-image-scrim"/><div className="wrap last-image-inner"><h2>Have something<br/><i>worth building?</i></h2><Link href="/contact" className="action-ivory">Let’s talk <span aria-hidden="true">↗</span></Link></div></section>
 </div>}
