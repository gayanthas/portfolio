import Reveal from './Reveal.jsx';
export default function Section({ id, title, className = '', children }) {
  return (
    <section id={id} className={className} aria-labelledby={`${id}-title`}>
      <Reveal as="h2" id={`${id}-title`}>{title}</Reveal>
      {children}
    </section>
  );
}
