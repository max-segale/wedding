import { eventOver } from '@/data/status';

export interface NavItem {
  name: string;
  link: string;
  external?: boolean;
}

export interface NavSection {
  id: string;
  title: string;
}

export const navItems: NavItem[] = eventOver ?
  [
    {
      name: 'Photos',
      link: '/photos',
    },
  ] :
  [
    {
      name: 'RSVP',
      link: '/rsvp',
    },
    {
      name: 'Activities',
      link: '/activities',
    },
    {
      name: 'Registry',
      link: 'https://withjoy.com/alex-and-max-sep-26/registry',
      external: true,
    },
  ];
