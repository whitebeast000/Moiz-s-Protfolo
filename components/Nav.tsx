'use client';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type PointerEvent } from 'react';

const links = [['work', 'Work', '/#work'], ['resume', 'Résumé', '/resume'], ['contact', 'Contact', '/#contact']];

export default function Nav({ name }: { name: string }) {
  const path = usePathname();
  const [active, setActive] = useState('');
  const [hover, setHover] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const box = useRef<HTMLSpanElement>(null);
  const pill = useRef<HTMLElement>(null);

  // Track which section is on screen.
  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 20);
      if (path !== '/') return setActive(path.slice(1));
      let now = '';
      for (const id of ['work', 'about', 'contact']) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) now = id;
      }
      const atEnd = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      setActive(atEnd ? 'contact' : now);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [path]);

  // Slide the glass pill to the hovered link, or back to the current one.
  useEffect(() => {
    const a = box.current?.querySelector<HTMLElement>(`[data-id="${hover || active}"]`);
    const p = pill.current;
    if (!p) return;
    p.style.opacity = a ? '1' : '0';
    if (a) { p.style.width = `${a.offsetWidth}px`; p.style.transform = `translateX(${a.offsetLeft}px)`; }
  }, [hover, active]);

  const glow = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`);
  };

  return (
    <nav aria-label="Main" className={scrolled ? 'scrolled' : undefined} onPointerMove={glow}>
      <a href="/"><strong>{name}</strong></a>
      <span className="links" ref={box} onPointerLeave={() => setHover('')}>
        <i className="pill" ref={pill} aria-hidden="true" />
        {links.map(([id, label, href]) => (
          <a key={id} href={href} data-id={id} aria-current={active === id ? 'true' : undefined}
            onPointerEnter={() => setHover(id)} onFocus={() => setHover(id)} onBlur={() => setHover('')}>{label}</a>
        ))}
      </span>
    </nav>
  );
}
