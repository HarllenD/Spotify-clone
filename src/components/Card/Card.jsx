// ============================================
// CARD COMPONENT — vertical card with hover play button
// ============================================
import './Card.css';

// Music note SVG used as placeholder cover art
function MusicIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M9 3v12.26A4 4 0 1 0 11 19V3h4V1H9v2Z" />
    </svg>
  );
}

// Play button SVG
function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

/**
 * Card — reusable grid card for playlists and albums.
 *
 * Props:
 *  title      {string}  — card title
 *  subtitle   {string}  — secondary label (artist, description)
 *  color      {string}  — gradient base color for placeholder cover
 *  isArtist   {boolean} — round cover for artist cards
 *  onPlay     {func}    — play button click handler
 */
function Card({ title, subtitle, color = '#282828', isArtist = false, onPlay }) {
  return (
    <article className={`card ${isArtist ? 'card--artist' : ''}`} aria-label={title}>

      {/* Cover */}
      <div className="card__cover-wrapper">
        <div
          className="card__cover card__cover-gradient"
          style={{ background: `linear-gradient(135deg, ${color}dd 0%, ${color}66 100%)` }}
          aria-hidden="true"
        >
          <MusicIcon />
        </div>

        {/* Hover play button */}
        <button
          className="card__play-btn"
          aria-label={`Tocar ${title}`}
          onClick={(e) => {
            e.stopPropagation();
            onPlay?.({ title, subtitle });
          }}
        >
          <PlayIcon />
        </button>
      </div>

      {/* Text */}
      <p className="card__title">{title}</p>
      {subtitle && <p className="card__subtitle">{subtitle}</p>}
    </article>
  );
}

// ---- Featured horizontal card (used in "Good evening" grid) ----
export function FeaturedCard({ title, color = '#282828', onPlay }) {
  return (
    <div
      className="featured-card"
      role="button"
      tabIndex={0}
      aria-label={`Abrir ${title}`}
      onClick={() => onPlay?.({ title })}
      onKeyDown={(e) => e.key === 'Enter' && onPlay?.({ title })}
    >
      <div
        className="featured-card__cover"
        style={{ background: `linear-gradient(135deg, ${color}dd, ${color}55)` }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" style={{ color: 'white' }}>
          <path d="M9 3v12.26A4 4 0 1 0 11 19V3h4V1H9v2Z" />
        </svg>
      </div>
      <span className="featured-card__title truncate">{title}</span>
    </div>
  );
}

export default Card;
