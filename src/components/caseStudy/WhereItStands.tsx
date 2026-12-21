import React from 'react';
import { Link } from 'react-router-dom';
import { BRAND_FILM_PATH } from '../../data/brandFilm';

const WhereItStands: React.FC = () => (
  <section className="band bg-surface-warm text-night">
    <div className="shell grid gap-14 md:grid-cols-2 md:gap-16">
      <div>
        <h2 className="font-display text-4xl md:text-5xl">Where it stands</h2>
        <div className="mt-6 space-y-5 text-lg leading-relaxed md:text-xl">
          <p>The film came out in November 2026. The trailers and shorts are made, and their release comes next.</p>
          <p>
            What we want to know is how many people finish the film, how many start a free trial, and how many new members say
            the story is why they came. We’ll share those numbers here when there is something true to report.
          </p>
        </div>
      </div>
      <div>
        <h2 className="font-display text-4xl md:text-5xl">Who carries your story?</h2>
        <div className="mt-6 space-y-5 text-lg leading-relaxed md:text-xl">
          <p>
            Your company may have someone like Sharp. A client, a member or an employee whose life looks different because
            of what you built.
          </p>
          <p>
            You may have stopped noticing them. Finding them is{' '}
            <Link to="/process" className="font-bold underline underline-offset-4">
              part of our process
            </Link>
            .
          </p>
          <p>
            <Link to={BRAND_FILM_PATH} className="font-bold underline underline-offset-4">
              See what a brand message film includes
            </Link>
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default WhereItStands;
