// ============================================
// SIDEBAR COMPONENT
// ============================================
import { navItems, playlists } from './sidebarData';
import './Sidebar.css';

// ---- SVG Icon helper ----------------------------------------
function Icon({ name, className = '' }) {
  const icons = {
    home: (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M12.721 2.148a1 1 0 0 0-1.442 0l-9 9.25A1 1 0 0 0 3 13h1v8a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-5h4v5a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-8h1a1 1 0 0 0 .721-1.602l-9-9.25Z" />
      </svg>
    ),
    search: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" />
      </svg>
    ),
    library: (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M3 22V2l1.5 1L6 2l1.5 1L9 2l1.5 1L12 2l1.5 1L15 2l1.5 1L18 2l1.5 1L21 2v20l-1.5-1L18 22l-1.5-1L15 22l-1.5-1L12 22l-1.5-1L9 22l-1.5-1L6 22l-1.5-1L3 22zm3-5h12v-2H6v2zm0-4h12v-2H6v2zm0-4h12V7H6v2z" />
      </svg>
    ),
    plus: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className={className}>
        <path d="M12 5v14M5 12h14" />
      </svg>
    ),
    'arrow-right': (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="m9 18 6-6-6-6" />
      </svg>
    ),
    music: (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M9 3v12.26A4 4 0 1 0 11 19V3h4V1H9v2Z" />
      </svg>
    ),
  };
  return icons[name] ?? null;
}

// ---- Playlist cover (gradient square) -----------------------
function PlaylistCover({ color, name }) {
  return (
    <div
      className="sidebar__playlist-cover"
      style={{ background: `linear-gradient(135deg, ${color}cc, ${color}55)` }}
      aria-label={`Capa de ${name}`}
    >
      <svg viewBox="0 0 40 40" style={{ width: '40px', height: '40px', opacity: 0.4 }} fill="white">
        <path d="M14 8v16.52A6 6 0 1 0 18 29V16h6V8h-10Z" />
      </svg>
    </div>
  );
}

// ---- Main Sidebar component ---------------------------------
function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="sidebar" aria-label="Navegação principal">

      {/* Logo */}
      <div className="sidebar__logo">
        <a href="#" className="sidebar__logo-link" onClick={(e) => { e.preventDefault(); onNavigate('home'); }}>
          <svg viewBox="0 0 24 24" fill="currentColor" className="sidebar__logo-icon">
            <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
          </svg>
          <span className="sidebar__logo-text">Sportify</span>
        </a>
      </div>

      {/* Main Navigation */}
      <nav className="sidebar__nav" aria-label="Menu principal">
        <ul className="sidebar__nav-list">
          {navItems.map((item) => (
            <li key={item.id} className="sidebar__nav-item">
              <button
                id={`nav-${item.id}`}
                className={`sidebar__nav-link ${activePage === item.path ? 'sidebar__nav-link--active' : ''}`}
                onClick={() => onNavigate(item.path)}
                aria-current={activePage === item.path ? 'page' : undefined}
              >
                <Icon name={item.icon} className="sidebar__nav-icon" />
                <span>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar__divider" role="separator" />

      {/* Library */}
      <div className="sidebar__library">
        <div className="sidebar__library-header">
          <button
            className="sidebar__nav-link sidebar__nav-link--active"
            style={{ padding: '6px 8px', gap: '12px' }}
            onClick={() => onNavigate('library')}
          >
            <Icon name="library" className="sidebar__nav-icon" />
            <span>Sua Biblioteca</span>
          </button>
          <div className="sidebar__library-actions">
            <button className="sidebar__icon-btn" title="Criar playlist" aria-label="Criar playlist">
              <Icon name="plus" />
            </button>
            <button className="sidebar__icon-btn" title="Expandir" aria-label="Expandir biblioteca">
              <Icon name="arrow-right" />
            </button>
          </div>
        </div>

        {/* Playlist list */}
        <ul className="sidebar__playlist-list" aria-label="Suas playlists">
          {playlists.map((pl) => (
            <li key={pl.id} className="sidebar__playlist-item" role="button" tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && console.log('open playlist', pl.id)}
            >
              <PlaylistCover color={pl.color} name={pl.name} />
              <div className="sidebar__playlist-info">
                <span className="sidebar__playlist-name truncate">{pl.name}</span>
                <span className="sidebar__playlist-type">{pl.type}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

export default Sidebar;
