import { useEffect, useRef } from 'react';
export default function ScrollProgress() {
  const bar = useRef(null);
  useEffect(() => {
    const update = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      bar.current.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
    };
    addEventListener('scroll', update, { passive: true }); update();
    return () => removeEventListener('scroll', update);
  }, []);
  return <div className="progress" ref={bar} aria-hidden="true" />;
}
