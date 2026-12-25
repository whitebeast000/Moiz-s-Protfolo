import CaseStudy from '@/components/CaseStudy';
import ContactForm from '@/components/ContactForm';
import ScrollReveal from '@/components/ScrollReveal';
import { experience, education, more, profile, projects, skills } from '@/content/site';
import { isTodo, visible } from '@/lib/content';

const short = (url: string) => url.replace(/^https:\/\/(www\.)?/, '');

export default function Home() {
  const reach = [
    ['Email', profile.email, `mailto:${profile.email}`],
    ['LinkedIn', short(profile.linkedin), profile.linkedin],
    ['GitHub', short(profile.github), profile.github],
  ];
  return (
    <main id="main">
      <ScrollReveal />
      <section className="wrap hero">
        <div className="glass panel split">
          <div>
            <p className="who">{profile.name}, {profile.title.toLowerCase()}</p>
            <h1>{profile.headline}</h1>
            <p>{profile.intro}</p>
            {visible(profile.availability) && <p className="open glass">{isTodo(profile.availability) ? <mark>{profile.availability}</mark> : profile.availability}</p>}
            <p className="actions"><a className="button" href={`mailto:${profile.email}`}>Email me</a><a className="button ghost glass" href="/resume">View résumé</a></p>
          </div>
          <ul className="shipped" aria-label="Live projects">
            {projects.map(p => (
              <li key={p.slug}>
                <a className="glass lift" href={`#${p.slug}`}>
                  <span className="thumb" aria-hidden="true" style={{ backgroundImage: `url(${p.image}), linear-gradient(135deg,#7c6cff,#35c9c0)` }} />
                  <span><strong>{p.name}</strong><span>{p.kind}</span><em>{p.status}</em></span>
                </a>
              </li>
            ))}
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
          <ol className="timeline">
            {experience.map(x => (
              <li className="glass card" key={x.org}>
                <span className="when">{x.period}</span>
                <h3>{x.role}</h3><p>{x.org}</p>
                <ul>{x.points.map(t => <li key={t}>{t}</li>)}</ul>
              </li>
            ))}
          </ol>
          <h2>Education</h2>
          <ol className="timeline">
            {education.map(e => <li className="glass card" key={e.title}><span className="when">{e.period}</span><h3>{e.title}</h3><p>{e.org}</p></li>)}
          </ol>
        </div>
        <div>
          <h2>Skills</h2>
          {Object.entries(skills).map(([k, v]) => <div className="glass card lift skill" key={k}><h3>{k}</h3><ul className="tags">{v.map(s => <li key={s}>{s}</li>)}</ul></div>)}
        </div>
      </section>
      <section className="wrap" id="contact" aria-labelledby="contact-h">
        <div className="glass panel split">
          <div>
            <h2 id="contact-h">Hiring? Let’s talk.</h2>
            <p>Tell me about the role or the product. You can also reach me directly.</p>
            <ul className="reach">
              {reach.map(([label, value, href]) => <li key={label}><a className="glass lift" href={href}><strong>{label}</strong><span>{value}</span></a></li>)}
            </ul>
          </div>
          <ContactForm email={profile.email} />
        </div>
      </section>
    </main>
  );
}
