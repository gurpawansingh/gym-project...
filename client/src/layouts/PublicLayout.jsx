import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, Outlet, useLocation } from 'react-router';
import CallbackDialog from '../components/forms/CallbackDialog.jsx';
import Brand from '../components/layout/Brand.jsx';
import SiteFooter from '../components/layout/SiteFooter.jsx';
import ChatWidget from '../features/chatbot/ChatWidget.jsx';
import TrainingDialog from '../features/bookings/TrainingDialog.jsx';
import { franchise, offerings } from '../features/offerings/catalog.js';

const navigation = [
  ...offerings,
  { id: 'exercises', name: 'Exercises', path: '/exercises' },
  { id: 'nutrition', name: 'Nutrition', path: '/nutrition' },
  franchise,
  { id: 'appointments', name: 'Appointments', path: '/appointments' },
];

export default function PublicLayout() {
  const { pathname, hash } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dialog, setDialog] = useState(null);

  useEffect(() => {
    const activePage = navigation.find(({ path }) => path === pathname);
    document.title = activePage
      ? `FitForge ${activePage.name} | FitForge Training Club`
      : 'FitForge Training Club | Gyms, Equipment & Coach Education';

    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);

  function openTrial(selection = {}) {
    setMenuOpen(false);
    setDialog({ type: 'trial', ...selection });
  }

  function openProgram(program) {
    setDialog({ type: 'program', program });
  }

  function openCallback(selection = {}) {
    setMenuOpen(false);
    setDialog({ type: 'callback', ...selection });
  }

  function closeDialog() {
    setDialog(null);
  }

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <div className="container header-inner">
          <Brand onClick={() => setMenuOpen(false)} />
          <nav
            id="primary-nav"
            aria-label="Main navigation"
            className={`site-nav${menuOpen ? ' is-open' : ''}`}
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                setMenuOpen(false);
                document.getElementById('menu-toggle').focus();
              }
            }}
          >
            {navigation.map(({ id, name, path }) => (
              <Link to={path} aria-current={pathname === path ? 'page' : undefined} onClick={() => setMenuOpen(false)} key={id}>{name}</Link>
            ))}
          </nav>
          <div className="header-actions">
            <button className="button button-primary button-small" onClick={() => openCallback()}>Get a callback</button>
            <button
              id="menu-toggle"
              className="icon-button menu-toggle"
              type="button"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="primary-nav"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main id="main-content" tabIndex={-1}>
        <Outlet context={{ openTrial, openProgram, openCallback }} />
      </main>
      <SiteFooter openCallback={openCallback} />
      <ChatWidget
        onBookTrial={() => openTrial()}
        onCallback={() => openCallback({ topic: 'gym' })}
      />
      {dialog?.type === 'callback' ? (
        <CallbackDialog selection={dialog} onClose={closeDialog} />
      ) : dialog && (
        <TrainingDialog
          selection={dialog}
          onClose={closeDialog}
          onBook={openTrial}
        />
      )}
    </>
  );
}
