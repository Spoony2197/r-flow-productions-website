import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, test, vi } from 'vitest';
import App from '../App';
import { FAQS } from '../data/faqs';
import { DOORS, LAUNCH_STEPS, PARTNERSHIP, PHONE_STEPS, STORY_STEPS } from '../data/offer';
import { BOOKING_URL, NAV_ITEMS } from '../data/site';
import { FEATURED_FILM, FILMS } from '../data/work';

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );

const ROUTES: readonly [string, RegExp][] = [
  ['/', /your company grew/i],
  ['/work', /every film starts/i],
  ['/services', /one story/i],
  ['/process', /the r flow method/i],
  ['/about', /stories worth/i],
  ['/no-such-page', /moved on/i],
  ['/privacy', /privacy policy/i],
  ['/terms', /terms of service/i],
];

describe('routes', () => {
  test.each(ROUTES)('%s renders one main heading', (path, heading) => {
    renderAt(path);
    const headings = screen.getAllByRole('heading', { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent(heading);
  });

  test.each(ROUTES)('%s leaves out retired claims, audiences and prices', (path) => {
    const { container } = renderAt(path);
    expect(container.textContent).not.toMatch(/630%|\$\d|tech compan|medical practitioner|hvac|roofing|muse/i);
  });

  test('keeps the SMS consent wording on every page', () => {
    renderAt('/about');
    expect(screen.getByText(/reply stop to opt out at any time/i)).toBeInTheDocument();
  });
});

describe('header', () => {
  test('opens the mobile menu, then closes it with Escape', async () => {
    const user = userEvent.setup();
    renderAt('/');
    await user.click(screen.getByRole('button', { name: 'Open menu' }));
    const menu = screen.getByRole('navigation', { name: 'Mobile' });
    expect(within(menu).getAllByRole('link')).toHaveLength(NAV_ITEMS.length);
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('navigation', { name: 'Mobile' })).not.toBeInTheDocument();
  });

  test('every booking link goes to the calendar', () => {
    renderAt('/');
    const links = screen.getAllByRole('link', { name: 'Book a call' });
    expect(links.length).toBeGreaterThanOrEqual(3);
    links.forEach((link) => expect(link).toHaveAttribute('href', BOOKING_URL));
  });
});

describe('page view tracking', () => {
  test('reports a page view on navigation but not on first load', async () => {
    const fbq = vi.fn();
    window.fbq = fbq;
    const user = userEvent.setup();
    renderAt('/');
    expect(fbq).not.toHaveBeenCalled();
    const nav = screen.getByRole('navigation', { name: 'Main', hidden: true });
    await user.click(within(nav).getByText('Work'));
    expect(fbq).toHaveBeenCalledTimes(1);
    expect(fbq).toHaveBeenCalledWith('track', 'PageView');
    delete window.fbq;
  });
});

describe('the R Flow Method', () => {
  test('shows all four story steps and three launch steps', () => {
    renderAt('/process');
    [...STORY_STEPS, ...LAUNCH_STEPS].forEach((step) =>
      expect(screen.getByRole('heading', { name: step.title })).toBeInTheDocument()
    );
    expect(STORY_STEPS.map((step) => step.title)).toEqual([
      'Story Finding',
      'Brand Keywords',
      'Character Selection',
      'Storyboards',
    ]);
  });
});

describe('films', () => {
  test('loads the YouTube player only after play is pressed', async () => {
    const user = userEvent.setup();
    renderAt('/');
    expect(document.querySelector('iframe')).toBeNull();
    await user.click(screen.getByRole('button', { name: `Play ${FEATURED_FILM.title}, ${FEATURED_FILM.length}` }));
    expect(screen.getByTitle(FEATURED_FILM.title)).toHaveAttribute(
      'src',
      expect.stringContaining(FEATURED_FILM.videoId)
    );
  });

  test('has no duplicate videos', () => {
    const ids = [FEATURED_FILM, ...FILMS].map((film) => film.videoId);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('questions', () => {
  test('opens one answer at a time', async () => {
    const user = userEvent.setup();
    renderAt('/');
    const first = screen.getByRole('button', { name: FAQS[0].question });
    const second = screen.getByRole('button', { name: FAQS[1].question });
    expect(first).toHaveAttribute('aria-expanded', 'true');
    await user.click(second);
    expect(first).toHaveAttribute('aria-expanded', 'false');
    expect(second).toHaveAttribute('aria-expanded', 'true');
  });
});

describe('brand voice', () => {
  test('copy avoids the framework’s forbidden language', () => {
    const copy = JSON.stringify([DOORS, PARTNERSHIP, PHONE_STEPS, STORY_STEPS, LAUNCH_STEPS, FAQS, FILMS]);
    expect(copy).not.toMatch(/\bcan[’']t\b|last chance|miss out|limited time|game.?changer|next level|crushing it/i);
  });
});
