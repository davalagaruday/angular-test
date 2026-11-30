export interface NavLink {
  label: string;
  fragment: string;
}

export const NAV_LINKS: readonly NavLink[] = [
  { label: 'Home', fragment: 'home' },
  { label: 'About Us', fragment: 'about' },
  { label: 'Services', fragment: 'services' },
  { label: 'Doctors', fragment: 'doctors' },
  { label: 'Contact', fragment: 'contact' },
];
