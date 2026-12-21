import React from 'react';
import type { Film } from '../data/work';
import FilmPlayer from './ui/FilmPlayer';

interface FilmCreditProps {
  film: Film;
  isLarge?: boolean;
}

const FilmCredit: React.FC<FilmCreditProps> = ({ film, isLarge = false }) => (
  <article>
    <FilmPlayer film={film} />
    <div className="mt-5 flex flex-col gap-1">
      <h3 className={`font-display ${isLarge ? 'text-3xl md:text-5xl' : 'text-2xl md:text-3xl'}`}>{film.title}</h3>
      <p className="font-semibold">{film.kind}</p>
      <p className="mt-1 max-w-[52ch] text-lg leading-relaxed">{film.summary}</p>
    </div>
  </article>
);

export default FilmCredit;
