// ============================================
// TOPBAR COMPONENT
// ============================================
import './TopBar.css';

function TopBar({ activePage, searchQuery, onSearchChange }) {
  return (
    <header className="topbar" role="banner">

      {/* History Navigation */}
      <nav className="topbar__nav" aria-label="Histórico de navegação">
        <button className="topbar__nav-btn" title="Voltar" aria-label="Voltar" disabled>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
        <button className="topbar__nav-btn" title="Avançar" aria-label="Avançar">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </nav>

      {/* Search input — only on search page */}
      {activePage === 'search' ? (
        <div className="topbar__search" role="search">
          <div className="topbar__search-input-wrapper">
            <svg className="topbar__search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              id="search-input"
              type="search"
              className="topbar__search-input"
              placeholder="O que você quer ouvir?"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Buscar músicas, artistas ou podcasts"
              autoFocus
            />
          </div>
        </div>
      ) : (
        <div className="topbar__spacer" aria-hidden="true" />
      )}

      {/* User Section */}
      <div className="topbar__user">
        <button className="topbar__upgrade-btn" id="upgrade-btn">
          Explorar Premium
        </button>

        <button className="topbar__avatar-btn" id="user-menu-btn" aria-label="Menu do usuário" aria-haspopup="true">
          <div className="topbar__avatar" aria-hidden="true">L</div>
          <span className="topbar__username">Laura</span>
          <svg className="topbar__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      </div>
    </header>
  );
}

export default TopBar;
