import { motion, useReducedMotion } from 'motion/react';
export default function Reveal({ as = 'div', delay = 0, className = '', children, ...rest }) {
  const Tag = motion[as];
  const reduced = useReducedMotion();
  return <Tag className={className} initial={reduced ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: reduced ? 0 : 0.4, delay: reduced ? 0 : delay / 1000 }} {...rest}>{children}</Tag>;
}
