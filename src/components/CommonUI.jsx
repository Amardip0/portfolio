import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { PROFILE } from '../data/portfolioData.js';
import { MOTION, setMotion } from '../hooks/usePortfolioHooks.js';

export const ProgressBar = () => <div id="bar" />;

/** switches between full animations and the gentle "lite" mode (remembered, page reloads once) */
export const MotionToggle = ({ className = '' }) => (
  <button className={'mot mono ' + className} onClick={() => setMotion(MOTION === 'full' ? 'lite' : 'full')} title="Switch animations between full and lite" aria-label={`Animations: ${MOTION}. Tap to switch`}>
    <i />Motion: {MOTION === 'full' ? 'Full' : 'Lite'}
  </button>
);

export const Btn = ({ p, href, children, ...r }) => {
  const C = href ? 'a' : 'button';
  return <C className={'btn' + (p ? ' p' : '')} href={href} {...r}><span>{children}</span></C>;
};

export function TopBar({ onJump, onMenu }) {
  const go = (e) => { e.preventDefault(); onJump(e.currentTarget.getAttribute('href').slice(1)); };
  return (
    <header className="topbar">
      <a className="brand mono" href="#hero" onClick={go}><span className="bf">AMARDIP CHAUDHARI</span><span className="bs">AC</span> <span className="c">&copy;26</span></a>
      <nav>{[['about', 'About'], ['services', 'Services'], ['work', 'Work'], ['skills', 'Skills'], ['path', 'Journey'], ['contact', 'Contact']].map(([id, l], i) => <a key={id} href={`#${id}`} onClick={go}><i>0{i + 1}</i>{l}</a>)}</nav>
      <div className="tools">
        <MotionToggle className="hide-sm" />
        <a className="rbtn mono" href={PROFILE.resume} download>Resume &darr;</a>
        <button className="mbtn mono" onClick={onMenu} aria-label="Open menu">Menu<i className="ham"><b /><b /></i></button>
      </div>
    </header>
  );
}

/** smooth 60fps Cobalt Blue custom cursor with lerp inertia (mouse devices only) */
export function Cursor() {
  useEffect(() => {
    if (
      typeof matchMedia === 'undefined' ||
      !matchMedia('(hover:hover)').matches ||
      matchMedia('(prefers-reduced-motion:reduce)').matches
    ) return;
    const el = document.getElementById('cur');
    if (!el) return;
    let tx = -100, ty = -100, cx = -100, cy = -100, raf = 0, visible = false;
    const tick = () => {
      cx += (tx - cx) * 0.22;
      cy += (ty - cy) * 0.22;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      if (Math.abs(tx - cx) > 0.1 || Math.abs(ty - cy) > 0.1) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };
    const move = (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!visible) {
        visible = true;
        cx = tx;
        cy = ty;
        el.classList.add('v');
      }
      el.classList.toggle('g', !!e.target.closest?.('a,button,.pn,.srow,input,textarea'));
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const leave = () => {
      visible = false;
      el.classList.remove('v', 'g');
    };
    addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    return () => {
      removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return <div id="cur" aria-hidden="true" />;
}

/** square back-to-top button: fills with scroll progress */
export function ToTop({ onTop }) {
  const [show, setShow] = useState(false), fill = useRef(null);
  useEffect(() => { const f = () => { const m = document.documentElement.scrollHeight - innerHeight; setShow(scrollY > 900); if (fill.current) fill.current.style.transform = `scaleY(${m > 0 ? scrollY / m : 0})`; }; addEventListener('scroll', f, { passive: true }); f(); return () => removeEventListener('scroll', f); }, []);
  return <button className={'totop' + (show ? ' show' : '')} onClick={onTop} aria-label="Back to top"><i ref={fill} /><span>&uarr;</span></button>;
}

const MENU = [['about', 'About'], ['services', 'Services'], ['work', 'Work'], ['skills', 'Skills'], ['path', 'Journey'], ['terminal', 'Terminal'], ['contact', 'Contact']];
/** full-screen menu for tablets and phones: wipes down, links rise in one by one */
export function MenuOverlay({ open, onClose, onJump }) {
  const root = useRef(null), first = useRef(true);
  useEffect(() => {
    const el = root.current; if (!el) return;
    if (first.current) { first.current = false; return; }
    gsap.killTweensOf(el);
    if (open) {
      gsap.set(el, { display: 'flex' });
      gsap.fromTo(el, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.7, ease: 'power4.inOut' });
      gsap.fromTo(el.querySelectorAll('.mi'), { yPercent: 110 }, { yPercent: 0, stagger: 0.06, duration: 0.8, ease: 'power4.out', delay: 0.3 });
      gsap.fromTo(el.querySelectorAll('.mfoot > *'), { opacity: 0, y: 20 }, { opacity: 1, y: 0, stagger: 0.08, duration: 0.6, delay: 0.7 });
    } else gsap.to(el, { clipPath: 'inset(0 0 100% 0)', duration: 0.55, ease: 'power4.inOut', onComplete: () => gsap.set(el, { display: 'none' }) });
  }, [open]);
  return (
    <div className="menu dk" ref={root} role="dialog" aria-label="Menu" aria-hidden={!open}>
      <button className="mclose mono" onClick={onClose}>Close &times;</button>
      <nav>{MENU.map(([id, l], i) => <span className="mrow" key={id}><a className="mi" href={`#${id}`} onClick={(e) => { e.preventDefault(); onJump(id); }}><i>0{i + 1}</i>{l}</a></span>)}</nav>
      <div className="mfoot">
        <MotionToggle />
        <a className="mono" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
        <a className="mono" href={PROFILE.resume} download>Resume &darr;</a>
      </div>
    </div>
  );
}
