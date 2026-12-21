import React, { useState } from 'react';
import { Play } from 'lucide-react';
import type { Film } from '../../data/work';

interface FilmPlayerProps {
  film: Film;
  className?: string;
  priority?: boolean;
}

/** Shows a still and loads the YouTube player only when someone presses play. */
const FilmPlayer: React.FC<FilmPlayerProps> = ({ film, className = 'aspect-video', priority = false }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  if (isPlaying) {
    return (
      <div className={`relative overflow-hidden bg-black ${className}`}>
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube.com/embed/${film.videoId}?autoplay=1&rel=0&playsinline=1`}
          title={film.title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setIsPlaying(true)}
      aria-label={`Play ${film.title}, ${film.length}`}
      className={`group relative block w-full overflow-hidden bg-dark-700 text-left ${className}`}
    >
      <img
        src={film.still}
        alt=""
        loading={priority ? 'eager' : 'lazy'}
        className={`h-full w-full object-cover ${film.crop ?? ''}`}
      />
      <span className="absolute inset-0 bg-night/20 transition-colors duration-200 group-hover:bg-night/0" />
      <span className="absolute bottom-0 left-0 flex min-h-[56px] items-center gap-3 bg-brand-signal px-5 font-bold text-white transition-[padding] duration-200 group-hover:pr-8 motion-reduce:transition-none">
        <Play aria-hidden="true" size={19} fill="currentColor" />
        {film.length}
      </span>
    </button>
  );
};

export default FilmPlayer;
