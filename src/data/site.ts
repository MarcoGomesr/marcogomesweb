export interface Link {
  label: string;
  href: string;
  primary?: boolean;
  target?: string;
  rel?: string;
  dataEmail?: string;
}

export interface Item {
  title?: string;
  href?: string;
  note?: string;
  lead?: { text: string; href: string };
  text: string;
}

export const profile = {
  name: "Marco Gomes",
  bio: "I build web applications for teams and founders. If you are hiring",
  avatar: {
    src: "/images/avatar.jpg",
    alt: "A profile picture of Marco Gomes",
  },
  href: "/",
};

export const site = {
  name: "Marco Gomes",
  title: "Marco Gomes — Software Developer for Web Apps",
  description:
    "Software developer with 10+ years building web applications for teams and founders. React, Next.js, and TypeScript. Available for hire.",
  locale: "en_US",
};

export const cta = {
  label: "Let's talk",
  href: "mailto:marcogomesr@gmail.com",
};

export const about = {
  items: [
    {
      title: "+10 years as a software developer.",
      text: "Most of my work is React, Next.js and TypeScript. using agentic AI tools to ship and learn faster.",
    },
  ] as Item[],
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/marcogomesr",
      target: "_blank",
      rel: "noopener",
    },
    { label: "GitHub", href: "https://github.com/MarcoGomesr", target: "_blank", rel: "noopener" },
    { label: "Mail", href: "mailto:marcogomesr@gmail.com", dataEmail: "marcogomesr@gmail.com" },
  ] satisfies Link[],
};

export const work: Item[] = [
  {
    title: "Atradius",
    text: "A corporate insurance portal shared by several apps: tables, filters and multi-step forms with complex business rules.",
  },
  {
    title: "Conpend",
    text: "An internal data app with async flows and real-time data, covered by unit and end-to-end tests.",
  },
  {
    title: "Expivi",
    text: "A 3D product configurator for online stores: shoppers build a product in 3D and AR, see the live price and place the order.",
  },
  {
    title: "NodeLondon",
    text: "The independent creative studio: campaign microsites, interactive big-screen experiences and browser games for brands like BBC, Google and ITV.",
  },
  {
    title: "Open Ecommerce",
    text: "A custom online store with catalog, payments and an admin panel, optimized for mobile and search.",
  },
];

export const personal: Item[] = [
  {
    lead: {
      text: "Contributed",
      href: "https://github.com/midudev/lolalolitaland.com/pull/190",
    },
    text: "to lolalolitaland open source project from midudev.",
  },
  {
    title: "This portfolio",
    text: "A one-page site built with Astro, in a single column and a serif type scale.",
  },
];

export const widget = {
  label: "GitHub repo",
  title: "laravel-validation-en-espanol",
  text: "Spanish validation messages for Laravel. +200 Shares on github community",
  href: "https://github.com/MarcoGomesr/laravel-validation-en-espanol",
};
