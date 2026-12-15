export type Project = {
  name: string;
  collab: string;
  year: string;
  slug: string;
  href: string;
  monogram: string;
  type?: string;
  isNew?: boolean;
};

export const projects: Project[] = [
  {
    name: "Tiny Bits",
    collab: "w/tiny bits",
    year: "2025",
    slug: "tiny-bits",
    href: "/tiny-bits",
    monogram: "TB",
    type: "Brand & Web",
    isNew: true,
  },
  {
    name: "HOTCOIN",
    collab: "w/sabeer bhatia",
    year: "2025",
    slug: "hotcoin",
    href: "/hotcoin",
    monogram: "HC",
    type: "Web3 Platform",
    isNew: true,
  },
  {
    name: "FLEXSHFT",
    collab: "w/j.berry",
    year: "2025",
    slug: "flexshft",
    href: "/flexshft",
    monogram: "FS",
    type: "Staffing Ecosystem",
    isNew: true,
  },
  {
    name: "FTG Connect",
    collab: "w/balky studio",
    year: "2026",
    slug: "ftg-connect",
    href: "/farad-connect",
    monogram: "FT",
    type: "Digital Experience",
    isNew: true,
  },
  {
    name: "Heeds",
    collab: "w/archana",
    year: "2024",
    slug: "heeds",
    href: "/heeds",
    monogram: "HD",
    type: "Care Staff Platform",
    isNew: true,
  },
  {
    name: "uCollabit",
    collab: "w/ucollabit",
    year: "2025",
    slug: "ucollabit",
    href: "/ucollabit",
    monogram: "UC",
    type: "Creative Networking",
    isNew: true,
  },
];
