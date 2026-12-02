export default function Pill({ active, className = '', children, ...rest }) {
  return <a className={`pill ${active ? 'is-active' : ''} ${className}`} aria-current={active ? 'true' : undefined} {...rest}>{children}</a>;
}
