import { ArrowUpRight } from 'lucide-react';
import Reveal from '../ui/Reveal.jsx';
const colors = ['sun', 'pink', 'sky', 'mint'];
const sizes = ['big', 'sm', 'sm', 'big'];
export default function ProjectCard({ project, index }) {
  const { title, text, tags, href } = project;
  const external = href?.startsWith('http');
  return (
    <Reveal as={href ? 'a' : 'div'} delay={index * 80} className={`card ${sizes[index % 4]} c-${colors[index % 4]}`}
      {...(href && { href, 'aria-label': `${title} project` })}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}>
      <h3>{title}</h3>
      <p>{text}</p>
      {tags.map((t) => <span key={t} className="tag">{t}</span>)}
      {href && <span className="go">view <ArrowUpRight size={22} aria-hidden="true" /></span>}
    </Reveal>
  );
}
