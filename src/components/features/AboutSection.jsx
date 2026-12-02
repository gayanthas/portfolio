import Reveal from '../ui/Reveal.jsx';
export default function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title">
      <Reveal>
        <h2 id="about-title">About</h2>
        <p className="about-text">I am an undergraduate at SLIIT with an interest in technology. I enjoy learning new skills, exploring new technologies, and working on programming projects. I am currently learning Java and backend development.</p>
      </Reveal>
    </section>
  );
}
