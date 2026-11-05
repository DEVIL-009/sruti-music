import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowDownToLine, Menu, X } from 'lucide-react';
import { Brand } from './Brand';
import { ReleaseDownloadLink } from './ReleaseDownloadLink';

const links = [
  { to: '/', label: 'Home' },
  { to: '/features', label: 'Features' },
  { to: '/download', label: 'Download' },
  { to: '/changelog', label: "What's new" },
  { to: '/faq', label: 'Support' },
];

export function Header() {
  const [open, setOpen] = useState(false);
  function closeMenu() {
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') closeMenu();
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
            {links.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
                onClick={closeMenu}
              >
                {label}
              </NavLink>
            ))}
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
