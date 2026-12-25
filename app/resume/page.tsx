import type { Metadata } from 'next';
import { certifications, education, experience, profile, projects, skills } from '@/content/site';
import { visible } from '@/lib/content';

export const metadata: Metadata = { title: 'Résumé', alternates: { canonical: '/resume' } };

export default function Resume() {
  return (
    <main id="main" className="wrap resume">
      <h1>{profile.name}</h1>
      <p>{profile.title}. {profile.location}.<br />{profile.email} | {profile.github.replace('https://', '')} | {profile.linkedin.replace('https://www.', '')}</p>
      <p className="hint">To save as PDF, press Ctrl+P (⌘P on Mac).</p>
      <h2>Projects</h2>
      {projects.map(p => <div key={p.slug}><h3>{p.name}: {p.kind.toLowerCase()}</h3><p>{p.built} {p.status}: <a href={p.url}>{p.url.replace('https://', '')}</a><br />{p.stack.filter(s => visible(s)).join(', ')}</p></div>)}
      <h2>Experience</h2>
      {experience.map(x => <div key={x.org}><h3>{x.role}, {x.org}</h3><p>{x.period}</p><ul>{x.points.map(t => <li key={t}>{t}</li>)}</ul></div>)}
      <h2>Education</h2>
      {education.map(e => <p key={e.title}>{e.title}, {e.org}, {e.period}</p>)}
      <h2>Skills</h2>
      {Object.entries(skills).map(([k, v]) => <p key={k}><strong>{k}:</strong> {v.join(', ')}</p>)}
      <h2>Certifications</h2>
      <p>{certifications.join(', ')}</p>
    </main>
  );
}
