'use client';

import Link from 'next/link';
import {useCallback, useEffect, useRef, useState, type CSSProperties} from 'react';
import styles from './Homepage.module.css';

const photograph = '/photography/brick-arcade';
const source = 'https://www.pexels.com/photo/arches-made-of-red-bricks-in-the-indian-institute-of-management-6813041/';
const aspect = 3887 / 2989;

// Positions refer to the uncropped photograph, including on a portrait screen.
const details = [
  {name: 'Brickwork', title: 'Course by course.', x: .875, y: .41, zoom: 1.82,
    note: 'Look at the horizontal mortar beds. Each course gives the brick face its own fine line of shadow.'},
  {name: 'Arch ring', title: 'Around the curve.', x: .746, y: .326, zoom: 1.63,
    note: 'At the edge of the opening, the bricks turn to follow the curve. Trace the joints around the ring.'},
  {name: 'Passage', title: 'Depth in repetition.', x: .505, y: .548, zoom: 1.93,
    note: 'Stand on the centreline and the openings nest inside one another, drawing the eye towards daylight.'},
] as const;

type Size = {width: number; height: number};
const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));

function framing({width, height}: Size, index: number | null) {
  const photoWidth = Math.max(width, height * aspect);
  const photoHeight = photoWidth / aspect;
  const left = (width - photoWidth) / 2;
  const top = (height - photoHeight) / 2;
  const points = details.map(detail => ({x: left + photoWidth * detail.x, y: top + photoHeight * detail.y}));
  if (index === null) return {points, target: null, transform: 'translate3d(0,0,0) scale(1)'};
  const point = points[index];
  const zoom = details[index].zoom;
  const aimX = width * (width < 720 ? .53 : .65);
  const aimY = height * (width < 720 ? .43 : .46);
  const tx = clamp(aimX - point.x * zoom, width - (left + photoWidth) * zoom, -left * zoom);
  const ty = clamp(aimY - point.y * zoom, height - (top + photoHeight) * zoom, -top * zoom);
  return {points, target: {x: point.x * zoom + tx, y: point.y * zoom + ty}, transform: `translate3d(${tx}px,${ty}px,0) scale(${zoom})`};
}

function InspectionLens({width, height}: Size) {
  const surface = useRef<HTMLDivElement>(null);
  const glass = useRef<HTMLSpanElement>(null);
  const target = useRef({x: .53, y: .43, touch: false});
  const frame = useRef(0);
  const diameter = Math.round(clamp(width * .16, 108, 198));
  const photoWidth = Math.max(width, height * aspect);
  const photoHeight = photoWidth / aspect;
  const magnification = 2.1;

  const draw = useCallback(() => {
    const el = glass.current;
    if (!el) return;
    const radius = diameter / 2;
    const x = target.current.x * width;
    const y = target.current.y * height;
    const centreX = clamp(x, radius + 4, width - radius - 4);
    const centreY = clamp(y - (target.current.touch ? radius * .85 : 0), radius + 4, height - radius - 4);
    const sampleX = (x + (photoWidth - width) / 2) * magnification;
    const sampleY = (y + (photoHeight - height) / 2) * magnification;
    el.style.transform = `translate3d(${centreX - radius}px,${centreY - radius}px,0)`;
    el.style.backgroundPosition = `${radius - sampleX}px ${radius - sampleY}px`;
  }, [diameter, width, height, photoWidth, photoHeight]);

  useEffect(() => {
    draw();
    surface.current?.focus({preventScroll: true});
    return () => cancelAnimationFrame(frame.current);
  }, [draw]);

  function aim(x: number, y: number, touch: boolean) {
    // Keep the sample itself on the photograph, including at the edge of a crop.
    const marginX = Math.max(0, (diameter / magnification - photoWidth + width) / (2 * width));
    const marginY = Math.max(0, (diameter / magnification - photoHeight + height) / (2 * height));
    target.current = {x: clamp(x, marginX, 1 - marginX), y: clamp(y, marginY, 1 - marginY), touch};
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(draw);
  }

  return <div className={styles.lensSurface} ref={surface} tabIndex={0} role="group"
    aria-label="Photograph magnifier. Move your pointer, tap the photograph, or use the arrow keys to inspect it. Escape closes the magnifier."
    onPointerDown={event => {
      const bounds = event.currentTarget.getBoundingClientRect();
      aim((event.clientX - bounds.left) / width, (event.clientY - bounds.top) / height, event.pointerType === 'touch');
    }}
    onPointerMove={event => {
      if (event.pointerType === 'touch') return;
      const bounds = event.currentTarget.getBoundingClientRect();
      aim((event.clientX - bounds.left) / width, (event.clientY - bounds.top) / height, false);
    }}
    onKeyDown={event => {
      const step = event.shiftKey ? .12 : .035;
      const offsets: Record<string, [number, number]> = {ArrowLeft: [-step,0], ArrowRight: [step,0], ArrowUp: [0,-step], ArrowDown: [0,step]};
      const delta = offsets[event.key];
      if (!delta) return;
      event.preventDefault();
      aim(target.current.x + delta[0], target.current.y + delta[1], false);
    }}>
    <span ref={glass} className={styles.lensGlass} aria-hidden="true"
      style={{width: diameter, height: diameter, backgroundSize: `${photoWidth * magnification}px ${photoHeight * magnification}px`}}/>
  </div>;
}

export default function CinematicStage() {
  const view = useRef<HTMLDivElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const selectors = useRef<Array<HTMLButtonElement | null>>([]);
  const [size, setSize] = useState<Size>({width: 0, height: 0});
  const [loaded, setLoaded] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const [magnifying, setMagnifying] = useState(false);
  const magnifyButton = useRef<HTMLButtonElement>(null);
  const current = selected === null ? null : details[selected];
  const title = current?.title ?? 'Look closer.';
  const lastSpace = title.lastIndexOf(' ') + 1;
  const ready = loaded && size.width > 0 && size.height > 0;
  const camera = framing(size, selected);

  useEffect(() => {
    const element = view.current;
    if (!element) return;
    const measure = () => {
      const {width, height} = element.getBoundingClientRect();
      setSize(previous => previous.width === width && previous.height === height ? previous : {width, height});
    };
    measure();
    if (image.current?.complete && image.current.naturalWidth) setLoaded(true);
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measure);
      return () => window.removeEventListener('resize', measure);
    }
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function returnToOverview() {
    if (selected !== null) selectors.current[selected]?.focus({preventScroll: true});
    setSelected(null);
  }

  return (
    <section className={styles.hero} aria-labelledby="hero-heading" data-ready={ready || undefined}
      onKeyDown={event => {
        if (event.key === 'Escape' && magnifying) {
          event.preventDefault();
          setMagnifying(false);
          magnifyButton.current?.focus({preventScroll: true});
        } else if (event.key === 'Escape' && selected !== null) {
          event.preventDefault();
          returnToOverview();
        }
      }}>
      <div ref={view} className={styles.view}>
        <div className={styles.viewport}>
          <div className={styles.camera} style={{transform: camera.transform}}>
            <div className={styles.negative}>
              <picture>
                <source media="(max-width: 719px)" srcSet={photograph + (selected === null && !magnifying ? '-small.webp' : '.webp')}/>
                <img ref={image} className={styles.photo} src={photograph + '.webp'}
                srcSet={photograph + '-small.webp 1140w, ' + photograph + '.webp 2400w'}
                sizes="(max-width: 719px) 105svh, 100vw" width={3887} height={2989}
                fetchPriority="high" alt="Successive red-brick arches frame a passage at the Indian Institute of Management Ahmedabad."
                onLoad={() => setLoaded(true)} onError={() => setLoaded(false)} />
              </picture>
            </div>
          </div>
          <div className={styles.aperture} aria-hidden="true"/>
        </div>
        <div className={styles.shade} aria-hidden="true"/>
        {ready && !magnifying && selected === null && camera.points.map((point, index) => {
          // The contact sheet always includes details outside the current crop.
          if (point.x < 26 || point.x > size.width - 26 || point.y < (size.width < 720 ? 92 : 114) || point.y > size.height * .63) return null;
          return (
            <button key={details[index].name} type="button" className={styles.pin}
              style={{left: point.x, top: point.y}} aria-label={'Examine ' + details[index].name.toLowerCase()}
              onClick={() => {setSelected(index); selectors.current[index]?.focus({preventScroll: true});}}>
              <span className={styles.pinGlyph} aria-hidden="true"/><span className={styles.pinName}>{details[index].name}</span>
            </button>
          );
        })}
        {ready && camera.target && <span key={current?.name} className={styles.finder}
          style={{left: camera.target.x, top: camera.target.y}} aria-hidden="true"/>}
        {ready && magnifying && <InspectionLens {...size}/>}
        <div className={styles.copy}>
          <h1 id="hero-heading" className={styles.heading} key={current?.name ?? 'overview'}>
            <span>{title.slice(0, lastSpace)}<em>{title.slice(lastSpace)}</em></span>
          </h1>
          <p className={styles.description}>{current?.note ?? 'We build structures and fit out interiors across India, from the first pour to the final finish.'}</p>
          {current
            ? <button type="button" className={styles.action} onClick={returnToOverview}><span aria-hidden="true"/> Full view</button>
            : <Link className={styles.action} href="/work">Explore our work <span className="outward-icon" aria-hidden="true"/></Link>}
        </div>
        {ready && selected === null && <button ref={magnifyButton} type="button" className={styles.lensToggle}
          aria-pressed={magnifying} onClick={() => setMagnifying(active => !active)}>
          <span className={styles.lensIcon} aria-hidden="true"/>{magnifying ? 'Close lens' : 'Magnify'}
        </button>}
      </div>

      <div className={styles.dock}>
        <div className={styles.credit}>
          <p>{magnifying ? 'Point or tap to magnify' : ready ? 'Explore the photograph' : 'Architectural photography'}</p>
          <a href={source} target="_blank" rel="noreferrer">IIM Ahmedabad <span aria-hidden="true">·</span> Robin Benny <span className="outward-icon" aria-hidden="true"/></a>
        </div>
        {ready && <div className={styles.choices} role="group" aria-label="Photographic details">
          {details.map((detail, index) => (
            <button type="button" key={detail.name} ref={element => {selectors.current[index] = element;}}
              className={styles.choice} aria-pressed={selected === index}
              aria-controls="hero-heading" onClick={() => {setMagnifying(false); setSelected(previous => previous === index ? null : index);}}>
              <span className={styles.thumbnail} style={{'--crop': (index * 50) + '%'} as CSSProperties} aria-hidden="true"/>
              <span>{detail.name}</span>
              <span className={styles.choiceMark} aria-hidden="true"/>
            </button>
          ))}
        </div>}
      </div>
      <span className={styles.srOnly} role="status" aria-atomic="true">
        {current ? current.name + '. ' + current.note : ''}
      </span>
    </section>
  );
}
