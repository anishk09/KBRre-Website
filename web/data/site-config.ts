export type SiteLink = {
  label: string;
  href: string;
  subMenu?: SiteLink[];
};

export type FooterSection = {
  title: string;
  links: SiteLink[];
};

export const siteConfig = {
  brand: {
    name: 'KBR',
    fullName: 'KBR Real Estate Group',
    tagline: 'A Private Real Estate Investment & Holdings Firm',
  },
  navLinks: [
    { label: 'Home', href: '/' },
    {
      label: 'Properties',
      href: '/properties',
      subMenu: [
        { label: 'Active Portfolio', href: '/properties' },
        { label: 'Future Developments', href: '/pipeline' },
      ],
    },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ] satisfies SiteLink[],
  footerSections: [
    {
      title: 'Company',
      links: [
        { label: 'About Us', href: '/about' },
        { label: 'Contact', href: '/contact' },
      ],
    },
    {
      title: 'Holdings',
      links: [
        { label: 'Portfolio Overview', href: '/properties' },
        { label: 'Development Pipeline', href: '/pipeline' },
      ],
    },
  ] satisfies FooterSection[],
  legalLinks: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Use', href: '/terms' },
  ] satisfies SiteLink[],
  contact: {
    phoneLabel: 'Business Line',
    phone: '(732) 924-1308',
    address: '6 Bridge St, Building C, Metuchen, NJ 08840',
  },
} as const;
