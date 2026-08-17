// ============================================
// SEARCH PAGE — Browse by category
// ============================================
import { searchCategories } from '../../data/mockData';
import './Search.css';

function MusicNoteIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M9 3v12.26A4 4 0 1 0 11 19V3h4V1H9v2Z" />
    </svg>
  );
}

function CategoryCard({ category }) {
  return (
    <div
      className="category-card"
      id={`category-${category.id}`}
      style={{ backgroundColor: category.color }}
      role="button"
      tabIndex={0}
      aria-label={`Categoria: ${category.name}`}
      onKeyDown={(e) => e.key === 'Enter' && console.log('open category', category.id)}
    >
      <span className="category-card__name">{category.name}</span>
      <div className="category-card__icon" aria-hidden="true">
        <MusicNoteIcon />
      </div>
    </div>
  );
}

function Search({ query }) {
  const filtered = query
    ? searchCategories.filter((c) =>
        c.name.toLowerCase().includes(query.toLowerCase())
      )
    : searchCategories;

  return (
    <main className="search-page" id="main-content" aria-label="Busca">
      <h1 className="search-page__title">
        {query ? `Resultados para "${query}"` : 'Navegar por categorias'}
      </h1>

      <div className="search-page__categories" role="list" aria-label="Categorias de música">
        {filtered.map((cat) => (
          <CategoryCard key={cat.id} category={cat} />
        ))}
        {filtered.length === 0 && (
          <p style={{ color: 'var(--color-text-dim)', gridColumn: '1 / -1' }}>
            Nenhuma categoria encontrada para "{query}".
          </p>
        )}
      </div>
    </main>
  );
}

export default Search;
