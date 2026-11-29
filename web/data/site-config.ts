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
  /** Corporate descriptor shown beneath the brand in the footer and home thesis. */
  descriptor: ['Investments', 'Acquisitions', 'Development', 'Asset Management'],
  navLinks: [
    {
      label: 'Portfolio',
      href: '/properties',
      subMenu: [
        { label: 'Properties', href: '/properties' },
        { label: 'Developments', href: '/pipeline' },
      ],
    },
    { label: 'Strategy', href: '/strategy' },
    { label: 'Leasing', href: '/leasing' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ] satisfies SiteLink[],
  footerSections: [
    {
      title: 'Company',
      links: [
        { label: 'About', href: '/about' },
        { label: 'Investment Strategy', href: '/strategy' },
        { label: 'Contact', href: '/contact' },
      ],
    },
    {
      title: 'Portfolio',
      links: [
        { label: 'Properties', href: '/properties' },
        { label: 'Developments', href: '/pipeline' },
        { label: 'Leasing', href: '/leasing' },
      ],
    },
  ] satisfies FooterSection[],
  legalLinks: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Use', href: '/terms' },
  ] satisfies SiteLink[],
  contact: {
    phoneLabel: 'Office',
    phone: '(732) 924-1308',
    address: '6 Bridge St, Building C, Metuchen, NJ 08840',
  },
} as const;
