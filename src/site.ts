/** Site-wide facts. Change them here and every page follows. */
export const site = {
  name: 'Gideon Gontor',
  description: 'Notes on Power Platform, Copilot, Azure and Dynamics 365 by Gideon Gontor, with the governance and ALM to go with them.',
  github: 'https://github.com/gideon-gontor',
  linkedin: 'https://www.linkedin.com/in/ggontor/',
  shareImage: '/share.png',
  shareImageAlt: 'Gideon Gontor beside the words: Notes on Power Platform, Copilot and Azure',
} as const;

export const nav = [
  { href: '/blog/', label: 'Articles' },
  { href: '/topics/', label: 'Topics' },
  { href: '/projects/', label: 'Projects' },
  { href: '/about/', label: 'About' },
] as const;
