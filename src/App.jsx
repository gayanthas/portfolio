import Header from './components/layout/Header.jsx';
import Footer from './components/layout/Footer.jsx';
import ScrollProgress from './components/layout/ScrollProgress.jsx';
import NameTag from './components/features/NameTag.jsx';
import AboutSection from './components/features/AboutSection.jsx';
import SkillsSection from './components/features/SkillsSection.jsx';
import WorkSection from './components/features/WorkSection.jsx';
import Contact from './components/features/Contact.jsx';

export default function App() {
  return (
    <>
      <a className="skip" href="#top">Skip to content</a>
      <ScrollProgress />
      <div className="wrap">
        <Header />
        <main id="top" tabIndex="-1">
          <NameTag />
          <AboutSection />
          <SkillsSection />
          <WorkSection />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
