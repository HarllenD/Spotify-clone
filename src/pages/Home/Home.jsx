// ============================================
// HOME PAGE — Greeting, featured, recently played, top artists
// ============================================
import Card, { FeaturedCard } from '../../components/Card/Card';
import { featuredPlaylists, recentlyPlayed, topArtists } from '../../data/mockData';
import './Home.css';

// Determine greeting based on current hour
function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Bom dia';
  if (hour < 18) return 'Boa tarde';
  return 'Boa noite';
}

function Home({ onPlay }) {
  return (
    <main className="home-page" id="main-content" aria-label="Página inicial">

      {/* Greeting */}
      <h1 className="home-page__greeting">{getGreeting()}</h1>

      {/* Featured quick-access grid */}
      <section aria-label="Acesso rápido" className="home-page__featured-grid">
        {featuredPlaylists.map((pl) => (
          <FeaturedCard
            key={pl.id}
            title={pl.title}
            color={pl.color}
            onPlay={onPlay}
          />
        ))}
      </section>

      {/* Recently Played */}
      <section className="home-page__section" aria-label="Tocado recentemente">
        <div className="home-page__section-header">
          <h2 className="home-page__section-title">Tocado recentemente</h2>
          <button className="home-page__see-all" aria-label="Ver tudo de tocado recentemente">
            Ver tudo
          </button>
        </div>
        <div className="home-page__card-grid">
          {recentlyPlayed.map((item) => (
            <Card
              key={item.id}
              title={item.title}
              subtitle={item.type === 'album' ? item.artist : 'Playlist • Spotify'}
              color={item.color}
              onPlay={onPlay}
            />
          ))}
        </div>
      </section>

      {/* Top Artists */}
      <section className="home-page__section" aria-label="Seus artistas favoritos">
        <div className="home-page__section-header">
          <h2 className="home-page__section-title">Seus artistas favoritos</h2>
          <button className="home-page__see-all" aria-label="Ver todos os artistas">
            Ver tudo
          </button>
        </div>
        <div className="home-page__card-grid">
          {topArtists.map((artist) => (
            <Card
              key={artist.id}
              title={artist.name}
              subtitle={artist.genre}
              color={artist.color}
              isArtist
              onPlay={onPlay}
            />
          ))}
        </div>
      </section>

    </main>
  );
}

export default Home;
