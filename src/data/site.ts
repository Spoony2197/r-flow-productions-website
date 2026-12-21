export const SITE_NAME = 'R Flow Productions';
export const SITE_URL = 'https://rflowproductions.com';
export const FOUNDER_NAME = 'Sir-Tay Jackson';
export const METHOD_NAME = 'The R Flow Method';
export const BOOKING_URL = 'https://calendly.com/sjackson2409/15min';
export const EMAIL = 'sir-tay.jackson@rflowproductions.com';
export const PHONE = '203-309-7484';
export const PHONE_E164 = '+1-203-309-7484';
export const SOCIAL_PROFILES: readonly string[] = ['https://www.youtube.com/@sir-tayjackson6931'];
export const LOCATION = 'New York, NY';
export const LOGO_SRC = '/R-Flow_LogoDesign (1).gif';

export interface NavItem {
  label: string;
  to: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Work', to: '/work' },
  { label: 'What We Do', to: '/services' },
  { label: 'Process', to: '/process' },
  { label: 'About', to: '/about' },
];
