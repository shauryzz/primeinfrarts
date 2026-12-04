import Image from 'next/image';
import {useId, type CSSProperties} from 'react';
import {visuals} from '@/data/visuals';
import styles from './FinishSequence.module.css';

const stages = [
  {label: 'Structure', image: visuals.foundation, alt: 'Exposed concrete columns and beams during construction.'},
  {label: 'Façade', image: visuals.civic, alt: 'Repeating rows of windows along a building façade.'},
  {label: 'Interior', image: visuals.lobby, alt: 'Daylight illuminating the balconies of a finished atrium.'},
];

export default function FinishSequence() {
  const id = useId();

  return <section className={styles.section} aria-labelledby={id}>
    <header className={styles.intro}>
      <h2 id={id}>From the first line<br/>to the <em>final finish.</em></h2>
      <p>We bring civil construction and interior work together, coordinating the structure, services and finishes at every stage.</p>
    </header>
    <div className={styles.panel}>
      <fieldset className={styles.gallery}>
        <legend className={styles.hidden}>Explore the construction sequence</legend>
        {stages.map((item, index) => <div key={item.label} className={styles.item}>
          <input type="radio" className={styles.hidden} id={id + index} name={id}
            defaultChecked={index === 0}/>
          <div className={styles.photo} style={{'--photo-fill': `url("${item.image}")`} as CSSProperties}>
            <span className={styles.wash} aria-hidden="true"/>
            <Image src={item.image} alt={item.alt} fill sizes="(max-width: 900px) 92vw, 1000px" loading="eager" unoptimized/>
          </div>
          <label htmlFor={id + index} className={styles.label}>{item.label}</label>
        </div>)}
      </fieldset>
    </div>
  </section>;
}
