import React from 'react';
import { Link } from 'react-router-dom';
import { EMAIL, LOCATION, LOGO_SRC, NAV_ITEMS, PHONE } from '../data/site';

const linkClass = 'inline-flex min-h-[44px] items-center underline-offset-4 hover:underline';

const Footer: React.FC = () => (
  <footer className="bg-night py-14 text-surface-cream">
    <div className="shell">
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <img src={LOGO_SRC} alt="R Flow Productions" width={487} height={132} className="h-10 w-auto" />
          <p className="mt-4 max-w-[34ch] text-lg">Brand message films for founder-led companies.</p>
        </div>
        <nav aria-label="Footer" className="flex flex-col md:col-span-3">
          {NAV_ITEMS.map(({ label, to }) => (
            <Link key={to} to={to} className={linkClass}>
              {label}
            </Link>
          ))}
        </nav>
        <address className="flex flex-col not-italic md:col-span-4">
          <a href={`mailto:${EMAIL}?subject=Inquiry from Website`} className={`${linkClass} break-all`}>
            {EMAIL}
          </a>
          <a href={`tel:${PHONE}`} className={linkClass}>
            {PHONE}
          </a>
          <span className="inline-flex min-h-[44px] items-center">{LOCATION}</span>
        </address>
      </div>

      <p className="mt-12 max-w-3xl border-t border-white/20 pt-6 text-sm text-dark-100">
        By providing your phone number via our chat widget, you agree to receive SMS/text messages from R Flow
        Productions. Message frequency varies. Message and data rates may apply. Reply STOP to opt out at any time.
        Reply HELP for assistance. View our{' '}
        <Link to="/privacy" className="underline">
          Privacy Policy
        </Link>{' '}
        and{' '}
        <Link to="/terms" className="underline">
          Terms of Service
        </Link>
        .
      </p>
      <p className="mt-5 text-sm text-dark-100" suppressHydrationWarning>
        &copy; {new Date().getFullYear()} R Flow Productions. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
