import { FaHtml5, FaCss3Alt, FaJs, FaGithub, FaJava, FaGitAlt } from 'react-icons/fa';
import Section from '../ui/Section.jsx';
import Reveal from '../ui/Reveal.jsx';
import { skills } from '../../data/content.js';

const icons = { html: FaHtml5, css: FaCss3Alt, javascript: FaJs,  github: FaGithub, java: FaJava, git: FaGitAlt };

export default function SkillsSection() {
  return (
    <Section id="skills" title="Skills">
      <Reveal as="ul" className="socials skills" delay={80}>
        {skills.map(({ id, label }) => {
          const Icon = icons[id];
          return <li key={id} className="social skill">{Icon && <Icon aria-hidden="true" />}{label}</li>;
        })}
      </Reveal>
    </Section>
  );
}
