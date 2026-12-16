import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import type { NavItem, SocialLink } from '../data/site';

interface Props {
  name: string;
  items: NavItem[];
  social: SocialLink[];
  /** A photo for the panel's Contact card, already optimised by Astro.
      Without one the card is plain oxblood. */
  cardSrc?: string;
}

/* The site's 'cinematic' curve. motion.ts registers it too, but skips that
   under reduced motion, so the menu registers its own copy. */
gsap.registerPlugin(CustomEase);
const CINE = CustomEase.create('nav-cinematic', '0.62, 0.05, 0.01, 0.99');

/**
 * The menu: a round three-line button at the top right on every screen, which
 * grows into a rounded panel on the right when pressed.
 *
 * The growth is a clip-path tween that starts as the button's own outline and
 * opens to the panel's, so the button looks as if it is the panel. GSAP drives
 * it because the clip has to be measured from the button's live position.
 *
 * The button's colour follows the section under it: red on the dark sections
 * and the oxblood Contact section, ink on the light ones. That swap ignores
 * reduced motion on purpose — it is legibility, not decoration.
 */
export default function Nav({ name, items, social, cardSrc }: Props) {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState('dark');
  const [current, setCurrent] = useState('');
  const btn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const scrim = useRef<HTMLDivElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const first = useRef(true);

  /* Which section is under the button, and which is mid-screen. */
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('[data-theme]');
    if (!sections.length || !('IntersectionObserver' in window)) return;

    const top = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setTheme((e.target as HTMLElement).dataset.theme ?? 'dark');
        }),
      { rootMargin: '-4% 0px -95% 0px' },
    );
    const mid = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setCurrent(`#${(e.target as HTMLElement).id}`);
        }),
      { rootMargin: '-45% 0px -54% 0px' },
    );
    sections.forEach((s) => {
      top.observe(s);
      mid.observe(s);
    });
    return () => {
      top.disconnect();
      mid.disconnect();
    };
  }, []);

  /* The clip starts as the button's outline, measured against the panel. */
  const pillClip = () => {
    const p = panel.current!.getBoundingClientRect();
    const b = btn.current!.getBoundingClientRect();
    return `inset(${b.top - p.top}px ${p.right - b.right}px ${p.bottom - b.bottom}px ${b.left - p.left}px round ${b.height / 2}px)`;
  };

  useLayoutEffect(() => {
    const el = panel.current!;
    if (first.current) {
      first.current = false;
      gsap.set([el, scrim.current], { visibility: 'hidden' });
      el.inert = true;
      return;
    }

    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = still ? 0 : 1;
    const parts = el.querySelectorAll<HTMLElement>('[data-part]');
    const card = el.querySelector<HTMLElement>('[data-card]');
    gsap.killTweensOf([el, scrim.current, btn.current, card, ...parts]);
    el.inert = !open;
    /* Lenis listens for this and stops while the panel is open. */
    window.dispatchEvent(new CustomEvent('menu:toggle', { detail: { open } }));

    if (open) {
      gsap.set([el, scrim.current], { visibility: 'visible' });
      gsap.to(scrim.current, { opacity: 1, duration: 0.5 * t });
      gsap.to(btn.current, { opacity: 0, duration: 0.15 * t });
      gsap.fromTo(el, { clipPath: pillClip() }, { clipPath: 'inset(0px 0px 0px 0px round 20px)', duration: 0.8 * t, ease: CINE });
      gsap.fromTo(
        parts,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 * t, ease: CINE, delay: 0.3 * t, stagger: 0.04 * t, clearProps: 'transform' },
      );
      gsap.fromTo(
        card,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7 * t, ease: CINE, delay: 0.4 * t, clearProps: 'transform' },
      );
      const id = window.setTimeout(() => close.current?.focus({ preventScroll: true }), Math.max(450 * t, 60));
      return () => window.clearTimeout(id);
    }

    gsap.to([...parts, card], { opacity: 0, duration: 0.18 * t });
    gsap.to(scrim.current, {
      opacity: 0,
      duration: 0.5 * t,
      onComplete: () => gsap.set(scrim.current, { visibility: 'hidden' }),
    });
    gsap.to(el, {
      clipPath: pillClip(),
      duration: 0.65 * t,
      ease: CINE,
      delay: 0.08 * t,
      onComplete: () => gsap.set(el, { visibility: 'hidden' }),
    });
    gsap.to(btn.current, { opacity: 1, duration: 0.25 * t, delay: 0.55 * t });
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      btn.current?.focus({ preventScroll: true });
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <a className={`nav-mark on-${theme}`} href="#top">
        {name}
      </a>

      <button
        ref={btn}
        className={`nav-btn on-${theme}`}
        type="button"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="nav-panel"
        onClick={() => setOpen((v) => !v)}
      >
        <i aria-hidden="true" />
      </button>

      <div ref={scrim} className="nav-scrim" onClick={() => setOpen(false)} />

      <div ref={panel} className="nav-panel" id="nav-panel" role="dialog" aria-modal="true" aria-label="Menu">
        <button
          ref={close}
          className="nav-close"
          type="button"
          data-part
          onClick={() => {
            setOpen(false);
            btn.current?.focus({ preventScroll: true });
          }}
        >
          Close
          <b aria-hidden="true">
            <svg viewBox="0 0 16 16" fill="none">
              <path d="M3 3l10 10M13 3L3 13" />
            </svg>
          </b>
        </button>

        <nav aria-label="Sections" className="nav-list">
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              data-part
              aria-current={item.href === current ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-social" data-part>
          {social
            .filter((link) => link.href)
            .map((link) => (
              <a
                key={link.label}
                href={link.href}
                {...(link.href!.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {link.label}
              </a>
            ))}
        </div>

        <a
          className={`nav-card${cardSrc ? ' has-photo' : ''}`}
          href="#contact"
          data-card
          onClick={() => setOpen(false)}
        >
          {cardSrc && <img src={cardSrc} alt="" loading="lazy" decoding="async" />}
          <span>Contact</span>
          <i aria-hidden="true">→</i>
        </a>
      </div>
    </>
  );
}
