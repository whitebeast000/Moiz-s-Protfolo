import type { Project } from '@/content/site';
import { isTodo, visible } from '@/lib/content';
import Shot from './Shot';

const Text = ({ v }: { v: string }) => (isTodo(v) ? <mark>{v}</mark> : <>{v}</>);

export default function CaseStudy({ p }: { p: Project }) {
  const rows = [['Problem', p.problem], ['My role', p.role], ['What I built', p.built], ['Outcome', p.outcome]];
  const decisions = p.decisions.filter(d => visible(d));
  return (
    <article className="case" id={p.slug}>
      <header>
        <h3>{p.name}</h3>
        <p>{p.kind}. {p.status}.</p>
        <Shot src={p.image} name={p.name} />
        <a className="button" href={p.url} target="_blank" rel="noopener noreferrer">{p.linkText}</a>
        {p.repo && <a href={p.repo} target="_blank" rel="noopener noreferrer">Read the {p.name} code</a>}
      </header>
      <div>
        <dl>{rows.filter(([, v]) => visible(v)).map(([k, v]) => <div key={k}><dt>{k}</dt><dd><Text v={v} /></dd></div>)}</dl>
        {decisions.length > 0 && <><h4>Technical decisions</h4><ul>{decisions.map(d => <li key={d}><Text v={d} /></li>)}</ul></>}
        <ul className="tags" aria-label="Tech stack">{p.stack.filter(s => visible(s)).map(s => <li key={s}><Text v={s} /></li>)}</ul>
      </div>
    </article>
  );
}
