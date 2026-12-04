'use client';

import Image from 'next/image';
import Link from 'next/link';
import {useCallback, useEffect, useRef, useState} from 'react';
import {visuals} from '@/data/visuals';

/**
 * A compact, auto-advancing photographic introduction to four disciplines.
 * Images illustrate capabilities and are not claimed to show completed projects.
 * Automatic playback stops when offscreen or when the link is hovered,
 * when the document is hidden, and when reduced motion is requested.
 */
const stories = [
  {
    label: 'Civil Construction',
    labelLines: ['Civil', 'Construction'],
    headline: 'From ground to structure.',
    description: 'We manage the work that gives every building its strength, from excavation to reinforced concrete.',
    image: visuals.construction,
    imageAlt: 'A crew works across a grid of steel reinforcement on a construction site',
    href: '/services#civil',
    position: 'center 52%',
  },
  {
    label: 'Interior Execution',
    labelLines: ['Interior', 'Execution'],
    headline: 'Precision in every finish.',
    description: 'We bring partitions, surfaces, flooring and crafted joinery together with a careful eye for detail.',
    image: visuals.light,
    imageAlt: 'Continuous balcony edges and recessed lighting around a finished atrium',
    href: '/services#interiors',
    position: 'center 50%',
  },
  {
    label: 'Acoustic Environments',
    labelLines: ['Acoustic', 'Environments'],
    headline: 'Spaces designed to be heard.',
    description: 'From auditoriums to studios, we execute specialist acoustic and interior treatments.',
    image: visuals.sound,
    imageAlt: 'A sound engineer at the console of a recording studio',
    href: '/services#interiors',
    position: 'center 52%',
  },
  {
    label: 'Foundations & Groundwork',
    labelLines: ['Foundations', '& Groundwork'],
    headline: 'Strength begins below.',
    description: 'We prepare sites and build robust foundations, with attention to the details that remain unseen.',
    image: visuals.foundation,
    imageAlt: 'Concrete footings and column starters for a building under construction',
    href: '/services#civil',
    position: 'center 46%',
  },
] as const;

const AUTO_ADVANCE_MS = 4000;

export default function FilmReel() {
  const [selected, setSelected] = useState(0);
  const [inView, setInView] = useState(false);
  const [ctaHovered, setCtaHovered] = useState(false);
  const [documentVisible, setDocumentVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const touchStart = useRef<{x: number; y: number} | null>(null);

  const choose = useCallback((index: number) => {
    setSelected((index + stories.length) % stories.length);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => {
      setInView(Boolean(entry?.isIntersecting));
    }, {threshold: 0.4});
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const visibilityChanged = () => setDocumentVisible(document.visibilityState === 'visible');
    visibilityChanged();
    document.addEventListener('visibilitychange', visibilityChanged);
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const motionChanged = () => setReducedMotion(media.matches);
    motionChanged();
    media.addEventListener('change', motionChanged);
    return () => {
      document.removeEventListener('visibilitychange', visibilityChanged);
      media.removeEventListener('change', motionChanged);
    };
  }, []);

  useEffect(() => {
    if (!inView || ctaHovered || !documentVisible || reducedMotion) return;
    const id = window.setTimeout(() => {
      setSelected((index) => (index + 1) % stories.length);
    }, AUTO_ADVANCE_MS);
    return () => window.clearTimeout(id);
  }, [selected, inView, ctaHovered, documentVisible, reducedMotion]);

  const current = stories[selected];

  return (
    <section
      ref={sectionRef}
      className="experience-showcase"
      aria-labelledby="experience-showcase-title"
    >
      <div className="wrap experience-showcase-heading" data-appear>
        <h2 id="experience-showcase-title">Built beyond<br /><span>the surface.</span></h2>
        <p>One team. Different disciplines. We bring structural expertise and interior craftsmanship to every stage of a project.</p>
      </div>

      <div className="wrap experience-showcase-wrap">
        <div
          className="experience-showcase-stage"
          data-appear
          role="group"
          aria-roledescription="slideshow"
          aria-label="Our construction and interior capabilities"
          onTouchStart={(event) => {
            const touch = event.touches[0];
            touchStart.current = touch ? {x: touch.clientX, y: touch.clientY} : null;
          }}
          onTouchCancel={() => { touchStart.current = null; }}
          onTouchEnd={(event) => {
            const start = touchStart.current;
            touchStart.current = null;
            const end = event.changedTouches[0];
            if (!start || !end) return;
            const dx = end.clientX - start.x;
            const dy = end.clientY - start.y;
            if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.35) {
              choose(selected + (dx < 0 ? 1 : -1));
            }
          }}
        >
          {stories.map((story, index) => (
            <div
              key={story.label}
              className={`experience-showcase-image ${index === selected ? 'is-active' : ''}`}
              aria-hidden={index !== selected}
            >
              <Image
                src={story.image}
                alt={index === selected ? story.imageAlt : ''}
                fill
                sizes="(max-width: 700px) 100vw, (max-width: 1600px) 92vw, 1480px"
                style={{objectPosition: story.position}}
                loading="lazy"
                unoptimized
              />
            </div>
          ))}
          <div className="experience-showcase-scrim" aria-hidden="true" />
          <div className="experience-showcase-content" aria-live="off">
            <h3 key={`headline-${selected}`}>{current.headline}</h3>
            <p key={`description-${selected}`}>{current.description}</p>
          </div>
          <Link className="experience-showcase-link" href={current.href} onMouseEnter={() => setCtaHovered(true)} onMouseLeave={() => setCtaHovered(false)} onFocus={() => setCtaHovered(true)} onBlur={() => setCtaHovered(false)}>
            Explore our services <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className="experience-showcase-navigation" aria-label="Choose a discipline">
          <div className="experience-showcase-tabs" role="group" aria-label="Select a capability">
            {stories.map((story, index) => (
              <button
                type="button"
                key={story.label}
                className={`experience-showcase-tab ${selected === index ? 'is-active' : ''}`}
                aria-label={story.label}
                aria-pressed={selected === index}
                onClick={() => choose(index)}
              >
                <span className="experience-showcase-tab-lines">
                  {story.labelLines.map((line) => <span key={line}>{line}</span>)}
                </span>
              </button>
            ))}
          </div>
          <div className="experience-showcase-mobile-progress" aria-label={`Showing ${current.label}`}>
            <span className="experience-showcase-current-label" key={current.label}>{current.label}</span>
            <div className="experience-showcase-dots" role="group" aria-label="Select a capability">
              {stories.map((story, index) => (
                <button key={story.label} type="button" aria-label={`Show ${story.label}`} aria-pressed={index === selected}
                  className={`experience-showcase-dot ${index === selected ? 'is-active' : ''}`}
                  onClick={() => choose(index)}><span /></button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
