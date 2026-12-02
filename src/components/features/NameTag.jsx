import { site } from '../../data/content.js';
export default function NameTag() {
  return (
    <section className="name" aria-label="My name">
      <div className="tag-name">
        <div className="tag-text">
          <div className="top">Hi, I'm</div>
          <h1 className="who">{site.name}</h1>
          <p className="hero-role">Aspiring Java Backend Developer</p>
          <div className="flex flex-wrap gap-3"><a className="pill" href="#projects">View projects</a><a className="pill" href="#contact">Contact me</a></div>
        </div>
        <div className="photo"><img src={`${import.meta.env.BASE_URL}me.png`} alt={`Photo of ${site.name}`} /></div>
      </div>
    </section>
  );
}
