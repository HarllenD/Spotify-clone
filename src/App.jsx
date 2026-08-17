// ============================================
// APP — Root component, routing & layout
// ============================================
import { useState, useCallback } from 'react';
import Sidebar from './components/Sidebar/Sidebar';
import TopBar  from './components/TopBar/TopBar';
import Player  from './components/Player/Player';
import Home    from './pages/Home/Home';
import Search  from './pages/Search/Search';
import './App.css';

/**
 * Simple in-app router based on a `page` state string.
 * To add new pages: create a page component and add a case below.
 */
function AppRouter({ page, searchQuery, onPlay }) {
  switch (page) {
    case 'home':    return <Home    onPlay={onPlay} />;
    case 'search':  return <Search  query={searchQuery} />;
    case 'library': return <Home    onPlay={onPlay} />; // placeholder — extend later
    default:        return <Home    onPlay={onPlay} />;
  }
}

function App() {
  // ---- State ----
  const [activePage,   setActivePage]   = useState('home');
  const [searchQuery,  setSearchQuery]  = useState('');
  const [currentTrack, setCurrentTrack] = useState(null);

  // ---- Handlers ----
  const handleNavigate = useCallback((page) => {
    setActivePage(page);
    if (page !== 'search') setSearchQuery('');
  }, []);

  const handlePlay = useCallback((track) => {
    setCurrentTrack(track);
  }, []);

  const handleSearchChange = useCallback((q) => {
    setSearchQuery(q);
  }, []);

  return (
    <div className="app">
      {/* ---- Body row: Sidebar + Main ---- */}
      <div className="app__body">

        {/* Left sidebar */}
        <Sidebar
          activePage={activePage}
          onNavigate={handleNavigate}
        />

        {/* Scrollable content column */}
        <div className="app__main">
          {/* Sticky top bar */}
          <TopBar
            activePage={activePage}
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
          />

          {/* Page content */}
          <div className="app__page" key={activePage}>
            <AppRouter
              page={activePage}
              searchQuery={searchQuery}
              onPlay={handlePlay}
            />
          </div>
        </div>
      </div>

      {/* ---- Bottom player bar ---- */}
      <Player currentTrack={currentTrack} />
    </div>
  );
}

export default App;
