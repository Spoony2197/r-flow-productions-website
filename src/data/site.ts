export const BOOKING_URL = 'https://calendly.com/sjackson2409/15min';
export const EMAIL = 'sir-tay.jackson@rflowproductions.com';
export const PHONE = '203-309-7484';
export const LOCATION = 'New York, NY';
export const LOGO_SRC = '/R-Flow_LogoDesign (1).gif';

export interface NavItem {
  label: string;
  to: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Work', to: '/work' },
  { label: 'What We Do', to: '/services' },
  { label: 'Process', to: '/#process' },
  { label: 'About', to: '/about' },
];
