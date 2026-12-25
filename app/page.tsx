import CaseStudy from '@/components/CaseStudy';
import ContactForm from '@/components/ContactForm';
import { experience, education, more, profile, projects, skills } from '@/content/site';
import { isTodo, visible } from '@/lib/content';

export default function Home() {
  return (
    <main id="main">
      <section className="hero">
        <div className="wrap split">
          <div>
            <p className="who">{profile.name}, {profile.title.toLowerCase()}</p>
            <h1>{profile.headline}</h1>
            <p>{profile.intro}</p>
            {visible(profile.availability) && <p>{isTodo(profile.availability) ? <mark>{profile.availability}</mark> : profile.availability}</p>}
            <p className="actions"><a className="button" href={`mailto:${profile.email}`}>Email me</a><a href="/resume">View résumé</a></p>
          </div>
          <ul className="shipped" aria-label="Live projects">
            {projects.map(p => <li key={p.slug}><a href={`#${p.slug}`}><strong>{p.name}</strong><span>{p.kind}</span><em>{p.status}</em></a></li>)}
          </ul>
        </div>
      </section>
      <section className="wrap" id="work" aria-labelledby="work-h">
        <h2 id="work-h">Selected work</h2>
        {projects.map(p => <CaseStudy key={p.slug} p={p} />)}
        <p>Also on GitHub: {more.map(m => <span key={m.name}><a href={m.url}>{m.name}</a> ({m.note}). </span>)}</p>
      </section>
      <section className="wrap split" id="about" aria-label="Experience and skills">
        <div>
          <h2>Experience</h2>
          {experience.map(x => <div key={x.org}><h3>{x.role}</h3><p>{x.org}. {x.period}.</p><ul>{x.points.map(t => <li key={t}>{t}</li>)}</ul></div>)}
          <h2>Education</h2>
          {education.map(e => <p key={e.title}><strong>{e.title}</strong><br />{e.org}, {e.period}</p>)}
        </div>
        <div>
          <h2>Skills</h2>
          {Object.entries(skills).map(([k, v]) => <div key={k}><h3>{k}</h3><ul className="tags">{v.map(s => <li key={s}>{s}</li>)}</ul></div>)}
        </div>
      </section>
      <section className="wrap split" id="contact" aria-labelledby="contact-h">
        <div>
          <h2 id="contact-h">Hiring? Let’s talk.</h2>
          <p>Tell me about the role or the product. You can also reach me directly.</p>
          <p><a href={`mailto:${profile.email}`}>{profile.email}</a><br /><a href={profile.linkedin}>LinkedIn</a><br /><a href={profile.github}>GitHub</a></p>
        </div>
        <ContactForm email={profile.email} />
      </section>
    </main>
  );
}
