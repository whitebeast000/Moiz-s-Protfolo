'use client';
import { useEffect } from 'react';

// Animates sections as they scroll into view. Without JavaScript everything simply shows.
export default function ScrollReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const els = document.querySelectorAll('#work h2, .case, #about h2, .card, #contact .panel');
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.replace('pre', 'in');
      io.unobserve(e.target);
    }), { rootMargin: '0px 0px -12% 0px' });
    els.forEach(el => { el.classList.add('pre'); io.observe(el); });
    return () => { io.disconnect(); els.forEach(el => el.classList.remove('pre', 'in')); };
  }, []);
  return null;
}
