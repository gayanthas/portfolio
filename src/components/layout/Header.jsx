import Pill from '../ui/Pill.jsx';
import useActiveSection from '../../hooks/useActiveSection.js';
import { site, nav } from '../../data/content.js';
const ids = nav.map((n) => n.id);
export default function Header() {
  const active = useActiveSection(ids);
  return (
    <header className="site-header">
      <a className="logo" href="#top">{site.brand}</a>
      <nav aria-label="Main">
        {nav.map((n) => <Pill key={n.id} href={`#${n.id}`} active={active === n.id}>{n.label}</Pill>)}
      </nav>
    </header>
  );
}
