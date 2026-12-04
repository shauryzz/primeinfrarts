'use client';

import Image from 'next/image';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {navLinks, visuals} from '@/data/visuals';
import styles from './AtelierFooter.module.css';

export default function AtelierFooter() {
  const isHome = usePathname() === '/';

  return (
    <footer className={isHome ? `atelier-footer ${styles.home}` : 'atelier-footer'}>
      {isHome && (
        <section className={styles.invitation} aria-labelledby="closing-title">
          <Image src={visuals.evening} alt="" fill sizes="100vw" unoptimized className={styles.photo} />
          <div className={`wrap ${styles.spread}`}>
            <div className={styles.paper}>
              <h2 id="closing-title">Let’s build <span>something enduring.</span></h2>
              <p>Tell us what you have in mind for your space.</p>
              <Link href="/contact" className={styles.contact}>
                Discuss a project <span aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      )}
      <div className="wrap">
        {!isHome && (
          <div className="footer-pitch">
            <h2>Let’s make<br /><i>something enduring.</i></h2>
            <Link href="/contact" className="round-arrow" aria-label="Contact Primeinfrarts">↗</Link>
          </div>
        )}
        <div className="footer-lower">
          <div>
            <Image src="/identity/signature-ink.png" alt="Prime infr 'A' rts" width={190} height={40} unoptimized />
            <p>Civil construction. Infrastructure. Interiors.<br />Projects across India.</p>
          </div>
          <nav aria-label="Footer navigation">
            {navLinks.map(link => <Link href={link.href} key={link.href}>{link.label}</Link>)}
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Primeinfrarts</span>
          <span>Built on more than five decades of experience.</span>
        </div>
      </div>
    </footer>
  );
}
