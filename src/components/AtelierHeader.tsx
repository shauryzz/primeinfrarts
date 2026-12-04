'use client';

import Image from 'next/image';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useEffect, useRef, useState} from 'react';
import {navLinks, visuals} from '@/data/visuals';

const specialisms = [
  {label: 'Civil Construction', href: '/services#civil'},
  {label: 'Interior Execution', href: '/services#interiors'},
  {label: 'Infrastructure', href: '/services#infrastructure'},
];

export default function AtelierHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mobileFirstLink = useRef<HTMLAnchorElement>(null);

  const cancelClose = () => {
    if (closeTimer.current !== null) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setServicesOpen(false), 160);
  };

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  // iOS and other mobile browsers can move the visual viewport as their
  // browser chrome collapses. Keep the floating header below its visible top.
  useEffect(() => {
    const viewport = window.visualViewport;
    const syncViewport = () => {
      const offset = Math.max(0, viewport?.offsetTop ?? 0);
      document.documentElement.style.setProperty('--prime-visual-top', `${offset}px`);
    };
    syncViewport();
    viewport?.addEventListener('scroll', syncViewport, {passive: true});
    viewport?.addEventListener('resize', syncViewport);
    return () => {
      viewport?.removeEventListener('scroll', syncViewport);
      viewport?.removeEventListener('resize', syncViewport);
      document.documentElement.style.removeProperty('--prime-visual-top');
    };
  }, []);

  useEffect(() => {
    const sync = () => setScrolled(window.scrollY > 24);
    sync();
    window.addEventListener('scroll', sync, {passive: true});
    return () => window.removeEventListener('scroll', sync);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    mobileFirstLink.current?.focus();
    return () => { document.body.style.overflow = previous; };
  }, [mobileOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        setServicesOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      if (closeTimer.current !== null) clearTimeout(closeTimer.current);
    };
  }, []);

  const closeAll = () => {
    cancelClose();
    setServicesOpen(false);
    setMobileOpen(false);
  };

  return <>
    <a className="skip-link" href="#main-content">Skip to main content</a>
    <header className={`atelier-nav atelier-nav-v6 ${scrolled ? 'is-scrolled' : ''} ${mobileOpen ? 'menu-open' : ''}`}>
      <div className="atelier-nav-shell">
        <Link href="/" className="atelier-brand" aria-label="Primeinfrarts home" onClick={closeAll}>
          <Image src="/identity/signature-ink.png" alt="Prime infr 'A' rts" width={240} height={48} priority unoptimized />
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navLinks.map(link => link.href === '/services' ?
            <div className="nav-service-group" key={link.href} onMouseEnter={() => {cancelClose(); setServicesOpen(true);}} onMouseLeave={scheduleClose}>
              <Link href={link.href} onClick={closeAll} className={pathname === link.href ? 'active' : ''}>Services</Link>
              <button type="button" className={`nav-service-caret ${servicesOpen ? 'is-open' : ''}`} aria-label="Explore service categories" aria-controls="services-mega-panel" aria-expanded={servicesOpen} onClick={() => {cancelClose(); setServicesOpen(value => !value);}}>
                <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="m2.5 4.5 3.5 3.5 3.5-3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
            </div> :
            <Link href={link.href} key={link.href} className={pathname === link.href ? 'active' : ''} onClick={closeAll}>{link.label}</Link>
          )}
        </nav>

        <div className="atelier-actions">
          <Link className="nav-enquiry" href="/contact" onClick={closeAll}>Discuss a project <span aria-hidden="true">↗</span></Link>
          <button className={`nav-toggle ${mobileOpen ? 'open' : ''}`} type="button" onClick={() => {setServicesOpen(false); setMobileOpen(value => !value);}} aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileOpen} aria-controls="mobile-navigation"><span/><span/></button>
        </div>
      </div>
    </header>

    <div className={`mega-backdrop ${servicesOpen ? 'is-visible' : ''}`} aria-hidden="true" onClick={() => setServicesOpen(false)} />
    <div id="services-mega-panel" className={`services-mega-panel ${servicesOpen ? 'is-visible' : ''}`} onMouseEnter={cancelClose} onMouseLeave={scheduleClose} aria-hidden={!servicesOpen}>
      <div className="mega-copy">
        <h2>Our expertise</h2>
        <div className="mega-links">
          {specialisms.map(item => <Link key={item.href} href={item.href} tabIndex={servicesOpen ? 0 : -1} onClick={closeAll}>{item.label}<span aria-hidden="true">↗</span></Link>)}
        </div>
        <Link className="mega-all-link" href="/services" tabIndex={servicesOpen ? 0 : -1} onClick={closeAll}>Explore all services <span aria-hidden="true">↗</span></Link>
      </div>
      <div className="mega-visual">
        <Image src={visuals.gallery} alt="Light falling on the reception desk of a concrete atrium" fill sizes="360px" unoptimized />
        <span>From structural foundations to the final finish.</span>
      </div>
    </div>

    <div id="mobile-navigation" className={`mobile-navigation mobile-navigation-v6 ${mobileOpen ? 'open' : ''}`} aria-hidden={!mobileOpen}>
      <nav aria-label="Mobile navigation">
        {navLinks.map((link, index) => <Link key={link.href} ref={index === 0 ? mobileFirstLink : undefined} href={link.href} onClick={closeAll} tabIndex={mobileOpen ? 0 : -1} className={pathname === link.href ? 'active' : ''}>
          <span>{link.label}</span><span aria-hidden="true">↗</span>
        </Link>)}
        <Link href="/contact" className="mobile-project-link" onClick={closeAll} tabIndex={mobileOpen ? 0 : -1}>
          <span>Discuss a project</span><span aria-hidden="true">↗</span>
        </Link>
      </nav>
      <p>Construction. Interiors. Infrastructure.</p>
    </div>
  </>;
}
