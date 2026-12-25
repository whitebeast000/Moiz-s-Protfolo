'use client';
import { useEffect, useRef, useState } from 'react';

// Falls back to the project name if the screenshot is missing.
export default function Shot({ src, name }: { src: string; name: string }) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => { const i = ref.current; if (i?.complete && i.naturalWidth === 0 && i.src) setFailed(true); }, []);
  return failed
    ? <div className="shot fallback" role="img" aria-label={`${name} preview unavailable`}>{name}</div>
    : <img ref={ref} className="shot" src={src} alt={`Screenshot of ${name}`} loading="lazy" onError={() => setFailed(true)} />;
}
