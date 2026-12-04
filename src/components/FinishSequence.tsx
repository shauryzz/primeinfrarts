import Image from 'next/image';
import {visuals} from '@/data/visuals';
import styles from './FinishSequence.module.css';

export default function FinishSequence() {
  return (
    <section className={styles.section} aria-labelledby="finish-sequence-heading">
      <div className={styles.spread}>
        <header className={styles.intro}>
          <h2 id="finish-sequence-heading">From concrete<br/><em>to daylight.</em></h2>
          <p>Long before a window is fitted, its position is set in the concrete. We coordinate the frame, glazing and interior finishes so they meet on the same line.</p>
        </header>

        <figure className={styles.frame}>
          <Image src={visuals.foundation} width={1550} height={1033} sizes="(max-width: 700px) 44vw, 22vw"
            alt="Concrete footings and columns rising from the excavated ground" unoptimized/>
          <figcaption>Concrete frame</figcaption>
        </figure>

        <figure className={styles.facade}>
          <Image src={visuals.civic} width={1550} height={1163} sizes="(max-width: 700px) 44vw, 22vw"
            alt="Bands of glazing following the curve of an office façade" unoptimized/>
          <figcaption>Glazed façade</figcaption>
        </figure>

        <figure className={styles.atrium}>
          <Image src={visuals.lobby} width={1500} height={1000} sizes="(max-width: 700px) 92vw, 50vw"
            alt="Daylight spilling across the open floor and balconies of an atrium" unoptimized/>
          <figcaption>Finished atrium</figcaption>
        </figure>
      </div>
    </section>
  );
}
