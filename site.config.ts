import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "SC Grooming",
  tagline: "Pet grooming in Toronto, including breed cuts for Yorkville and Rosedale dogs.",
  category: "Pet grooming",
  schemaType: "LocalBusiness",
  area: "Toronto, ON",
  siteUrl: "https://sc-grooming-ca.vercel.app",

  theme: {
    preset: "floral-elegant",
    colors: { accent: "#f7bde3" },
    wordmark: "display",
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: true,

  hero: {
    eyebrow: "Pet grooming in Toronto",
    headline: "Grooming for Toronto dogs",
    subhead: "SC Grooming is a Toronto pet groomer. Recent work includes breed cuts for poodles, shih tzus, bichons and doodles, including regular grooms for dogs in Yorkville and Rosedale. Please DM to inquire.",
    primaryCta: { label: "DM to inquire", href: "https://ig.me/m/sc.grooming" },
    images: [
      { src: "/images/post-2.jpg", alt: "A freshly groomed white dog sitting on the grooming table at SC Grooming", width: 3072, height: 4096 },
      { src: "/images/post-6.jpg", alt: "A freshly groomed apricot doodle on the grooming table at SC Grooming", width: 1440, height: 1800 },
      { src: "/images/post-9.jpg", alt: "A freshly groomed white bichon on the grooming table at SC Grooming", width: 1440, height: 1800 },
    ],
    secondaryCta: { label: "See the work", href: "#gallery" },
  },

  highlights: [
    "Toronto pet groomer, as listed in the bio",
    "Breed cuts, including poodle, shih tzu, bichon and doodle",
    "Regular grooms for dogs in Yorkville and Rosedale",
    "Please DM to inquire",
  ],

  about: {
    title: "Welcome to SC Grooming",
    body: [
      "SC Grooming is a Toronto pet groomer. Please DM to inquire, as listed in the bio.",
      "Recent posts show breed cuts for poodles, shih tzus, bichons and doodles, and regular grooms tagged for Yorkville and Rosedale.",
    ],
    image: { src: "/images/post-2.jpg", alt: "A freshly groomed white dog sitting on the grooming table at SC Grooming", width: 3072, height: 4096 },
  },

  menu: {
    label: "Services",
    title: "Pet grooming",
    variant: "list",
    showPrices: false,
    priceNote: "Please DM to inquire. Prices were not listed on recent posts.",
    groups: [
      {
        title: "Grooming",
        items: [
          { name: "Dog grooming and breed cuts", description: "Recent posts show grooms for poodles, shih tzus, bichons and doodles." },
          { name: "Regular grooms", description: "Posts have been tagged for Yorkville and Rosedale, as well as Toronto." },
        ],
      },
    ],
    footnote: "Please DM to inquire. Toronto.",
  },

  gallery: {
    title: "Recent grooms",
    items: [
      { src: "/images/post-2.jpg", width: 3072, height: 4096, alt: "A freshly groomed white dog sitting on the grooming table at SC Grooming", caption: "A recent groom", href: "https://www.instagram.com/p/DgJFc79B7fT/" },
      { src: "/images/post-6.jpg", width: 1440, height: 1800, alt: "A freshly groomed apricot doodle on the grooming table at SC Grooming", caption: "A doodle groom", href: "https://www.instagram.com/p/DI2nvVDtHAy/" },
      { src: "/images/post-9.jpg", width: 1440, height: 1800, alt: "A freshly groomed white bichon on the grooming table at SC Grooming", caption: "A bichon groom", href: "https://www.instagram.com/p/DFqwdHESI_I/" },
      { src: "/images/post-1.jpg", width: 1080, height: 1080, alt: "A freshly groomed apricot poodle at SC Grooming", caption: "A poodle groom", href: "https://www.instagram.com/p/DgSYHnABKLT/" },
      { src: "/images/post-4.jpg", width: 3072, height: 4096, alt: "A freshly groomed white dog held up after a groom at SC Grooming", caption: "A recent groom", href: "https://www.instagram.com/p/Df3JlFrhXEN/" },
      { src: "/images/post-3.jpg", width: 3072, height: 3072, alt: "A freshly groomed dark poodle at SC Grooming", caption: "A poodle groom", href: "https://www.instagram.com/p/DgERQ5TtJmj/" },
      { src: "/images/post-8.jpg", width: 1440, height: 1800, alt: "A freshly groomed cream doodle at SC Grooming", caption: "A doodle groom", href: "https://www.instagram.com/p/DFqwm_ZSC4y/" },
      { src: "/images/post-5.jpg", width: 1440, height: 1800, alt: "A freshly groomed shih tzu on the grooming table at SC Grooming", caption: "A shih tzu groom", href: "https://www.instagram.com/p/DK3LoKdNrny/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "sc.grooming",
    embeds: ["https://www.instagram.com/p/DgJFc79B7fT/", "https://www.instagram.com/p/DI2nvVDtHAy/", "https://www.instagram.com/p/DFqwdHESI_I/"],
  },

  order: {
    label: "How to book",
    title: "Inquire about a groom",
    intro: "Please DM to inquire, as listed in the bio. SC Grooming is a Toronto pet groomer.",
    headerCtaLabel: "DM to inquire",
    dmMessage: "Hi SC Grooming! I would like to inquire about a groom.\nDog breed:\nPreferred date:",
    links: [
      { label: "Message on Instagram", href: "https://ig.me/m/sc.grooming" },
    ],
    note: "Toronto, including Yorkville and Rosedale as tagged on recent posts.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I book?", a: "Please DM to inquire, as listed in the bio." },
    { q: "Where are you based?", a: "Toronto. Recent posts have been tagged for Yorkville and Rosedale." },
    { q: "What grooms do you offer?", a: "Dog grooming and breed cuts. Recent posts show poodles, shih tzus, bichons and doodles." },
  ],

  contact: {
    title: "Contact",
    area: "Toronto, ON",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/sc.grooming/" },
    ],
  },

  seo: {
    title: "SC Grooming | Pet groomer in Toronto",
    description: "Toronto pet grooming, including breed cuts for poodles, shih tzus, bichons and doodles, and regular grooms tagged for Yorkville and Rosedale. DM to inquire.",
    keywords: ["SC Grooming", "Toronto pet groomer", "Yorkville dog grooming", "Rosedale dog groomer"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
