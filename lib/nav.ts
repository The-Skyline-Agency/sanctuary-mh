import { cards } from "./content";

const links = (set: keyof typeof cards) => cards[set].map(({ href, title }) => ({ href, title }));

export type NavItem = { title: string; href: string; all?: string; items: { href: string; title: string }[] };

export const nav: NavItem[] = [
  {
    title: "About",
    href: "/about-us",
    items: [
      { href: "/about-us", title: "Who we are" },
      { href: "/our-facility", title: "Our facilities" },
      { href: "/location", title: "Locations" },
      { href: "/tennessee", title: "Areas we serve in Tennessee" },
      { href: "/florida", title: "Areas we serve in Florida" },
      { href: "/blog", title: "Blog" },
      { href: "/contact", title: "Contact" },
    ],
  },
  { title: "Levels of care", href: "/treatment", all: "All levels of care", items: links("treatment") },
  { title: "What we treat", href: "/conditions", all: "All conditions", items: links("conditions") },
  { title: "How we help", href: "/how-we-help", all: "All therapies", items: links("therapies") },
  {
    title: "Insurance",
    href: "/insurance",
    items: [
      { href: "/insurance", title: "Verify your insurance" },
      { href: "/insurance/anthem-bcbs", title: "Anthem BCBS" },
      { href: "/insurance/bcbs-of-tn", title: "BCBS of Tennessee" },
    ],
  },
];
