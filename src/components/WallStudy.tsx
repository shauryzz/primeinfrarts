'use client';

import {useEffect, useRef} from 'react';
import styles from './Homepage.module.css';

const statement = 'Our family’s work in construction and interiors spans more than five decades, from hospitals and embassies to television studios. At Primeinfrarts, we carry that experience into the spaces we build across India.';
const words = statement.split(' ');

export default function LegacyStory() {
  const section = useRef<HTMLElement>(null);
  const paragraph = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const element = section.current;
    const copy = paragraph.current;
    if (!element || !copy || typeof IntersectionObserver === 'undefined') return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let visible = false;

    function paint() {
      frame = 0;
      if (!copy || !element) return;
      const rect = copy.getBoundingClientRect();
      const height = window.innerHeight;
      const distance = Math.max(height * .45, Math.min(rect.height + height * .14, height * .66));
      const progress = Math.min(1, Math.max(0, (height * .83 - rect.top) / distance));
      element.style.setProperty('--reading', progress.toFixed(4));
    }
    function schedule() {
      if (visible && !motion.matches && !frame) frame = requestAnimationFrame(paint);
    }
    function sync() {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
      frame = 0;
      if (motion.matches) {
        element?.style.removeProperty('--reading');
      } else if (visible) {
        paint();
        window.addEventListener('scroll', schedule, {passive: true});
        window.addEventListener('resize', schedule);
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }, {rootMargin: '80px 0px'});
    observer.observe(element);
    motion.addEventListener('change', sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', sync);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, []);
  return <section ref={section} className={styles.study} aria-labelledby="legacy-heading">
    <div className={styles.studyInner}>
      <div className={styles.studyCopy}>
        <h2 id="legacy-heading">Our <em>roots.</em></h2>
        <p ref={paragraph} className={styles.reading} style={{'--steps': words.length} as React.CSSProperties}>
          {words.map((word, i) => <span key={i} style={{'--index': i} as React.CSSProperties}>{word}{i < words.length - 1 ? ' ' : ''}</span>)}
        </p>
      </div>
      <div className={styles.legacyMark} aria-hidden="true">
        <div className={styles.legacyNumber}>50<span>+</span></div>
        <div className={styles.legacyRule}/>
        <span className={styles.legacyCaption}>Years of industry experience</span>
      </div>
    </div>
  </section>;
}
