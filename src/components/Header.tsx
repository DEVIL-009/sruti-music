import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowDownToLine, Menu, X } from 'lucide-react';
import { Brand } from './Brand';
import { ReleaseDownloadLink } from './ReleaseDownloadLink';

const links = [
  { to: '/', label: 'Home' },
  { to: '/features', label: 'Features' },
  { to: '/download', label: 'Download' },
  { to: '/changelog', label: "What's new" },
  { to: '/blog', label: 'Blog' },
  { to: '/faq', label: 'Support' },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();
  const [activePath, setActivePath] = useState<string | null>(null);

  useEffect(() => {
    setActivePath(pathname);
  }, [pathname]);

  function isLinkActive(to: string) {
    return activePath !== null && (to === '/'
      ? activePath === '/'
      : activePath === to || activePath.startsWith(`${to}/`));
  }

  function closeMenu() {
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        closeMenu();
        menuToggleRef.current?.focus();
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  useEffect(() => {
    const header = document.querySelector<HTMLElement>('.site-header');
    if (!header) return;
    const headerElement = header;

    function updateScrolledState() {
      headerElement.classList.toggle('is-scrolled', window.scrollY > 12);
    }

    updateScrolledState();
    window.addEventListener('scroll', updateScrolledState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrolledState);
  }, []);

  return (
    <header className="site-header" id="top">
      <div className="header-inner">
        <Link to="/" className="brand-link" aria-label="Sruti home" onClick={closeMenu}>
          <Brand />
        </Link>
        <button
          ref={menuToggleRef}
          className="menu-toggle"
          type="button"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav
          id="primary-navigation"
          className={`nav ${open ? 'nav--open' : ''}`}
          aria-label="Main navigation"
        >
          <div className="nav-links">
            {links.map(({ to, label }) => {
              const isActive = isLinkActive(to);
              return (
                <Link
                  key={to}
                  to={to}
                  className={`nav-link${isActive ? ' is-active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={closeMenu}
                >
                  {label}
                </Link>
              );
            })}
          </div>
          <ReleaseDownloadLink className="button button--small button--primary nav-download" onClick={closeMenu}>
            <ArrowDownToLine size={15} />
            Get Sruti
          </ReleaseDownloadLink>
        </nav>
      </div>
      <button
        className={`nav-scrim${open ? ' nav-scrim--visible' : ''}`}
        type="button"
        aria-label="Close navigation menu"
        tabIndex={open ? 0 : -1}
        onClick={closeMenu}
      />
    </header>
  );
}
