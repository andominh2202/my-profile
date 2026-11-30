import { useEffect, useRef, useState } from 'react';
import { Github, Menu, X } from 'lucide-react';

export interface NavItem {
  id: string;
  label: string;
}

interface NavbarProps {
  name: string;
  nickname: string;
  initials: string;
  githubUrl: string;
  items: NavItem[];
  activeId: string;
  onNavigate: (id: string) => void;
}

export function Navbar({
  name,
  nickname,
  initials,
  githubUrl,
  items,
  activeId,
  onNavigate
}: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const shellRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (drawerOpen) {
      const firstFocusable = drawerRef.current?.querySelector<HTMLElement>('a[href], button:not([disabled])');
      firstFocusable?.focus();
    }

    const onResize = () => {
      if (window.innerWidth >= 768 && drawerOpen) setDrawerOpen(false);
    };
    const onClickOutside = (ev: MouseEvent) => {
      if (drawerOpen && shellRef.current && !shellRef.current.contains(ev.target as Node)) {
        setDrawerOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onKeyDown = (ev: KeyboardEvent) => {
      if (!drawerOpen) return;
      if (ev.key === 'Escape') {
        ev.preventDefault();
        setDrawerOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (ev.key === 'Tab' && drawerRef.current && toggleRef.current) {
        const drawerFocusables = Array.from(
          drawerRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
        );
        const focusables = [toggleRef.current, ...drawerFocusables];
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (ev.shiftKey && document.activeElement === first) {
          ev.preventDefault();
          last.focus();
        } else if (!ev.shiftKey && document.activeElement === last) {
          ev.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('click', onClickOutside);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('resize', onResize);
      document.removeEventListener('click', onClickOutside);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  const handleLinkClick = (ev: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    ev.preventDefault();
    setDrawerOpen(false);
    onNavigate(id);
  };

  return (
    <header className="site-header">
      <div className="nav-shell" ref={shellRef}>
        <nav className="nav" aria-label="Điều hướng chính">
          <a
            className="nav__brand"
            href="#top"
            aria-label={`${nickname} — Về đầu trang`}
            onClick={(e) => handleLinkClick(e, 'top')}
          >
            <span className="nav__logo" aria-hidden="true">{initials}</span>
            <span>{nickname}</span>
            <span className="nav__brand-sub" aria-hidden="true">/ {name}</span>
          </a>

          <ul className="nav__list">
            {items.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    className={`nav__link${isActive ? ' is-active' : ''}`}
                    href={`#${item.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={(e) => handleLinkClick(e, item.id)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="nav__actions">
            <a
              className="nav__cta nav__cta--desktop"
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Mở GitHub của Đỗ Minh An (mở tab mới)"
            >
              <Github size={16} aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <button
              ref={toggleRef}
              id="nav-toggle"
              className="nav__toggle"
              type="button"
              aria-label={drawerOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
              aria-expanded={drawerOpen}
              aria-controls="nav-drawer"
              onClick={() => setDrawerOpen((v) => !v)}
            >
              {drawerOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            </button>
          </div>
        </nav>

        <div
          ref={drawerRef}
          id="nav-drawer"
          className="nav__drawer"
          aria-label="Menu điều hướng di động"
          hidden={!drawerOpen}
        >
          <ul className="nav__drawer-list">
            {items.map((item) => (
              <li key={item.id}>
                <a
                  className={`nav__drawer-link${activeId === item.id ? ' is-active' : ''}`}
                  href={`#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            className="nav__cta nav__drawer-cta"
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setDrawerOpen(false)}
          >
            <Github size={16} aria-hidden="true" />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </header>
  );
}
