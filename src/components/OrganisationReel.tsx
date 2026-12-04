import Image from 'next/image';
import type {OrganisationCredit} from '@/data/visuals';
import styles from './OrganisationReel.module.css';

export default function OrganisationReel({organisations}: {organisations: readonly OrganisationCredit[]}) {
  const rows = [0, 1].map(parity => organisations.filter((_, index) => index % 2 === parity));

  return (
    <div className={styles.reel}>
      <div className={styles.window}>
        {rows.filter(row => row.length > 0).map((row, index) => (
          <div className={styles.track} key={index}>
            {[0, 1].map(copy => (
              <ul className={styles.group} key={copy} aria-hidden={copy === 1 || undefined}>
                {row.map(({name, src}) => (
                  <li className={styles.card} key={name}>
                    {src ? (
                      <Image className={styles.mark} src={src} alt={name}
                        width={180} height={72} loading="eager" unoptimized draggable={false} />
                    ) : <strong className={styles.wordmark}>{name}</strong>}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
