export function Link({ href, children }) {
  return href
    ? <a href={href}>{children} <span aria-hidden="true">↗</span></a>
    : null
}
