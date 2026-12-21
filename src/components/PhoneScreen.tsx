import React from 'react';
import { CalendarCheck, Play } from 'lucide-react';

interface PhoneScreenProps {
  step: number;
}

const SocialPost: React.FC = () => (
  <div className="relative h-full">
    <img src="/media/hero.jpg" alt="" className="h-full w-full object-cover" loading="lazy" />
    <p className="font-display absolute inset-x-4 bottom-6 text-2xl text-white">Why we built this</p>
  </div>
);

const WebsiteFilm: React.FC = () => (
  <div className="flex h-full flex-col bg-surface-warm p-4 pt-10 text-night">
    <p className="font-display text-2xl">This is who we are.</p>
    <div className="relative mt-4 aspect-video overflow-hidden">
      <img src="/media/featured.jpg" alt="" className="h-full w-full object-cover" loading="lazy" />
      <span className="absolute bottom-0 left-0 bg-brand-signal p-2 text-white">
        <Play size={14} fill="currentColor" />
      </span>
    </div>
    <div className="mt-4 h-2.5 w-full bg-night/20" />
    <div className="mt-2 h-2.5 w-3/4 bg-night/20" />
    <div className="mt-auto bg-night py-3 text-center text-sm font-bold text-white">Talk to us</div>
  </div>
);

const Inquiry: React.FC = () => (
  <div className="flex h-full flex-col bg-dark-700 p-4 pt-10 text-surface-cream">
    <p className="text-sm font-bold">New inquiry</p>
    <p className="mt-4 bg-dark-500 p-3 text-[15px] leading-snug">
      I watched your film twice. The part about your first customer is why I’m writing.
    </p>
    <p className="mt-auto text-[13px] text-dark-100">Example message</p>
  </div>
);

const CallBooked: React.FC = () => (
  <div className="flex h-full flex-col items-start justify-center bg-brand-signal p-5 text-white">
    <CalendarCheck size={44} />
    <p className="font-display mt-4 text-3xl">Call booked</p>
    <p className="mt-2 text-[15px]">Tuesday, 10:00</p>
  </div>
);

const SCREENS = [SocialPost, WebsiteFilm, Inquiry, CallBooked] as const;

const PhoneScreen: React.FC<PhoneScreenProps> = ({ step }) => {
  const Screen = SCREENS[step];

  return (
    <div aria-hidden="true" className="mx-auto w-[200px] rounded-[2.2rem] bg-black p-2 md:w-[270px]">
      <div className="aspect-[9/18.5] overflow-hidden rounded-[1.75rem]">
        <Screen />
      </div>
    </div>
  );
};

export default PhoneScreen;
