'use client';
export default function Error({ reset }: { reset: () => void }) {
  return <main id="main" className="wrap"><h1>This page didn’t load</h1><button className="button" onClick={reset}>Try again</button></main>;
}
