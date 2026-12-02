import ContactForm from './ContactForm.jsx';
import { SiGmail } from 'react-icons/si';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import Reveal from '../ui/Reveal.jsx';
import { socials } from '../../data/content.js';

const icons = { email: SiGmail, linkedin: FaLinkedin, github: FaGithub };

export default function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <Reveal as="h2" id="contact-title">Connect</Reveal>
      <Reveal as="p" className="contact-sub" delay={80}>Got an idea? Let’s collaborate!</Reveal>
      <Reveal as="ul" className="socials" delay={160}>
        {socials.filter(s => s.href).map(({ id, label, href }) => {
          const Icon = icons[id];
          const external = !href.startsWith('mailto:');
          return (
            <li key={id}>
              <a className="social" href={href} {...(external && { target: '_blank', rel: 'noopener noreferrer' })}>
                <Icon aria-hidden="true" />{label}
              </a>
            </li>
          );
        })}
      </Reveal>
    <ContactForm />
    </section>
  );
}
