import Link from 'next/link';
import Image from 'next/image';
import CinematicStage from '@/components/CinematicStage';
import LegacyStory from '@/components/WallStudy';
import styles from '@/components/Homepage.module.css';
import FinishSequence from '@/components/FinishSequence';
import FilmReel from '@/components/FilmReel';
import OrganisationReel from '@/components/OrganisationReel';
import reelStyles from '@/components/OrganisationReel.module.css';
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
 <section className="home-partners" aria-labelledby="organisations-title">
   <div className={`wrap ${reelStyles.layout}`}>
     <div className={`experience-showcase-heading ${reelStyles.intro}`} data-appear>
       <h2 id="organisations-title">Experience across <span>distinct environments.</span></h2>
       <p>Our historical records include work for major organisations, public institutions, hospitals, media spaces and industrial clients.</p>
     </div>
     <OrganisationReel organisations={homepageOrganisations} />
     <p className={reelStyles.note}>Featured organisations from historical project and association records. The nature of individual relationships varies.</p>
     <div className={`partners-header ${reelStyles.ctaRow}`}>
       <Link className="line-link" href="/work">Explore our work <span aria-hidden="true">↗</span></Link>
     </div>
   </div>
 </section>
 </div>}
