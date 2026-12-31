/**
 * Smoothly scroll to a same-page section when the link points at the home page.
 * Returns true when it handled the navigation, so the caller can skip the default jump.
 */
export function goTo(href: string): boolean {
  const [path, hash] = href.split('#');
  if (hash === undefined) return false;
  const onHome = window.location.pathname === '/' || window.location.pathname === '';
  const targetsHome = path === '' || path === '/';
  if (!onHome || !targetsHome) return false;
  const el = document.getElementById(hash);
  if (!el) return false;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  history.replaceState(null, '', `#${hash}`);
  return true;
}
