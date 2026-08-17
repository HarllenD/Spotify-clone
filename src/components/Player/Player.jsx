// ============================================
// PLAYER COMPONENT — bottom music player bar
// ============================================
import { useState, useCallback } from 'react';
import './Player.css';

// ---- Small icon helper ----------------------------------------
function PlayerIcon({ path, viewBox = '0 0 24 24', filled = false }) {
  return (
    <svg viewBox={viewBox} fill={filled ? 'currentColor' : 'none'}
      stroke={filled ? 'none' : 'currentColor'} strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round">
      {typeof path === 'string' ? <path d={path} /> : path}
    </svg>
  );
}

// ---- Interactive range track ----
function RangeTrack({ fill, className, thumbClass }) {
  return (
    <div className={className}>
      <div className={`${className.replace('bar', 'fill')}`} style={{ width: `${fill}%` }}>
        <div className={thumbClass} />
      </div>
    </div>
  );
}

// ---- Main player -----------------------------------------------
function Player({ currentTrack }) {
  const [isPlaying, setIsPlaying]   = useState(false);
  const [isShuffle, setIsShuffle]   = useState(false);
  const [isRepeat, setIsRepeat]     = useState(false);
  const [isLiked, setIsLiked]       = useState(false);
  const [volume, setVolume]         = useState(70);
  const [progress, setProgress]     = useState(38);

  // Format seconds → m:ss
  const fmt = (pct) => {
    const total = 215; // mock 3:35
    const secs  = Math.round((pct / 100) * total);
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const handleProgressClick = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const pct  = ((e.clientX - rect.left) / rect.width) * 100;
    setProgress(Math.max(0, Math.min(100, pct)));
  }, []);

  const handleVolumeClick = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const pct  = ((e.clientX - rect.left) / rect.width) * 100;
    setVolume(Math.max(0, Math.min(100, pct)));
  }, []);

  const track = currentTrack ?? {
    title:  'After Hours',
    artist: 'The Weeknd',
    color:  '#c0392b',
  };

  return (
    <footer className="player" role="region" aria-label="Reprodutor de música">

      {/* ---- Track Info ---- */}
      <div className="player__track">
        {/* Cover */}
        <div
          className="player__track-cover"
          style={{ background: `linear-gradient(135deg, ${track.color}dd, ${track.color}55)` }}
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" style={{ color: 'white' }}>
            <path d="M9 3v12.26A4 4 0 1 0 11 19V3h4V1H9v2Z" />
          </svg>
        </div>

        {/* Title / Artist */}
        <div className="player__track-text">
          <span className="player__track-title">{track.title}</span>
          <span className="player__track-artist">{track.artist}</span>
        </div>

        {/* Like button */}
        <button
          className={`player__heart-btn ${isLiked ? 'player__heart-btn--active' : ''}`}
          onClick={() => setIsLiked((v) => !v)}
          aria-label={isLiked ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
          aria-pressed={isLiked}
        >
          <PlayerIcon
            filled={isLiked}
            path="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
          />
        </button>
      </div>

      {/* ---- Playback Controls ---- */}
      <div className="player__controls">
        <div className="player__buttons">

          {/* Shuffle */}
          <button
            id="shuffle-btn"
            className={`player__control-btn ${isShuffle ? 'player__control-btn--active' : ''}`}
            onClick={() => setIsShuffle((v) => !v)}
            aria-label="Aleatório"
            aria-pressed={isShuffle}
            title="Aleatório"
          >
            <PlayerIcon filled path="M16 3h5v5l-1.5-1.5-4.5 4.5-1.42-1.42L17.59 5 16 3zM4 3l1.5 1.5L9 8.09 7.59 9.5 4 5.91 2.5 7.41 1 6V1h5zM5.59 15.09L4 13.5l-1.5 1.5-1.5-1.5V18h5l-1.5-1.5 1.59-1.41zM16 21l1.5-1.5L22 15l-1.5-1.5L16 18l-1.5-1.5-1.42 1.42 4.5 4.5L16 24v-3z" />
          </button>

          {/* Previous */}
          <button id="prev-btn" className="player__control-btn" aria-label="Faixa anterior" title="Anterior">
            <PlayerIcon filled path="M6 6h2v12H6zm3.5 6 8.5 6V6z" />
          </button>

          {/* Play / Pause */}
          <button
            id="play-pause-btn"
            className="player__play-btn"
            onClick={() => setIsPlaying((v) => !v)}
            aria-label={isPlaying ? 'Pausar' : 'Reproduzir'}
            aria-pressed={isPlaying}
          >
            {isPlaying ? (
              <PlayerIcon filled path="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
            ) : (
              <PlayerIcon filled path="M8 5v14l11-7z" />
            )}
          </button>

          {/* Next */}
          <button id="next-btn" className="player__control-btn" aria-label="Próxima faixa" title="Próxima">
            <PlayerIcon filled path="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
          </button>

          {/* Repeat */}
          <button
            id="repeat-btn"
            className={`player__control-btn ${isRepeat ? 'player__control-btn--active' : ''}`}
            onClick={() => setIsRepeat((v) => !v)}
            aria-label="Repetir"
            aria-pressed={isRepeat}
            title="Repetir"
          >
            <PlayerIcon path="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z" />
          </button>
        </div>

        {/* Progress bar */}
        <div className="player__progress" role="group" aria-label="Progresso da faixa">
          <span className="player__time" aria-label="Tempo atual">{fmt(progress)}</span>
          <div
            className="player__progress-bar"
            role="slider"
            aria-label="Barra de progresso"
            aria-valuenow={Math.round(progress)}
            aria-valuemin={0}
            aria-valuemax={100}
            onClick={handleProgressClick}
            tabIndex={0}
          >
            <div className="player__progress-fill" style={{ width: `${progress}%` }}>
              <div className="player__progress-thumb" aria-hidden="true" />
            </div>
          </div>
          <span className="player__time player__time--end" aria-label="Duração total">3:35</span>
        </div>
      </div>

      {/* ---- Volume & Extra Controls ---- */}
      <div className="player__volume">
        <div className="player__extra-btns">
          {/* Queue */}
          <button className="player__vol-btn" aria-label="Fila de reprodução" title="Fila">
            <PlayerIcon path="M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z" />
          </button>
          {/* Devices */}
          <button className="player__vol-btn" aria-label="Dispositivos" title="Dispositivos">
            <PlayerIcon path="M17 1H7c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-2-2-2zm-5 20c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm5-4H7V4h10v13z" />
          </button>
        </div>

        {/* Volume icon */}
        <button className="player__vol-btn" aria-label="Volume" title="Volume">
          <PlayerIcon path={
            volume === 0
              ? 'M16.5 12A4.5 4.5 0 0 0 14 7.97V16c1.48-.73 2.5-2.25 2.5-4zm-10-.75H3v3h3.5L12 18V6L6.5 11.25zM18.5 12c0 2.19-.9 4.18-2.35 5.6l1.41 1.41C19.41 17.14 20.5 14.67 20.5 12s-1.09-5.14-2.94-7.01l-1.41 1.42C17.6 7.82 18.5 9.81 18.5 12z'
              : 'M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02z'
          } />
        </button>

        {/* Volume slider */}
        <div
          className="player__vol-bar"
          role="slider"
          aria-label="Volume"
          aria-valuenow={Math.round(volume)}
          aria-valuemin={0}
          aria-valuemax={100}
          onClick={handleVolumeClick}
          tabIndex={0}
        >
          <div className="player__vol-fill" style={{ width: `${volume}%` }}>
            <div className="player__vol-thumb" aria-hidden="true" />
          </div>
        </div>
      </div>

    </footer>
  );
}

export default Player;
