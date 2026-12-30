export const site = {
  name: "Thomas Voelker",
  fullName: "Thomas Jerard Voelker",
  title: "Thomas Voelker — Founder of Orilo",
  jobTitle: "Founder, developer, and product builder",
  location: "Greater Pittsburgh Region",
  email: "Thomas@cozzo.io",
  agent: {
    name: "Sara",
    role: "Personal Assistant",
    phone: "+12137290516",
    display: "(213) 729-0516",
    portrait: "/images/profile/sara.jpg",
  },
  availability: "Available for select projects",
  headline: "I build cool stuff with AI",
  tagline:
    "I run Orilo, a revenue-generating business for design, websites, and marketing, built on agentic workflows, and I'm building Cozzo, which compares and benchmarks AI voice agents. As the new organizer of AI Tinkerers Pittsburgh, I aim to host meetups and demo days to establish a like-minded AI community to the city.",
  description:
    "Thomas Voelker, founder of Orilo and Cozzo Labs LLC, Greater Pittsburgh. Orilo handles design, websites, and marketing. Cozzo compares and benchmarks AI voice agents.",
  portrait: {
    src: "/images/profile/thomas.jpg",
    webp: "/images/profile/thomas.webp",
    square: "/images/profile/thomas-square.jpg",
    alt: "Thomas Jerard Voelker smiling outdoors in natural light",
  },
  socials: [
    { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/thomas-voelker/" },
    { id: "github", label: "GitHub", href: "https://github.com/Thomas-Jerard" },
    { id: "x", label: "X", href: "https://x.com/voelker_thomas" },
  ],
  orilo: {
    name: "Orilo",
    url: "https://orilo.io/",
    company: "7homais Limited",
    pitch:
      "Your digital presence, handled. Marketing strategy, web design, and search and campaign planning. Founder-led and agent-backed.",
  },
  cozzo: {
    name: "Cozzo",
    url: "https://cozzo.io/",
    company: "Cozzo Labs LLC",
    x: "https://x.com/cozzoio",
  },
} as const;

export const cozzoVenture = {
  slug: "cozzo",
  kicker: "Venture · Live",
  name: "Cozzo",
  blurb: "Independent benchmarks and comparisons for AI voice agents.",
  summary:
    "Cozzo is an independent benchmark and comparison site for AI voice agents, run by Cozzo Labs LLC. It compares voice agent platforms, AI receptionists, speech APIs, telephony providers, and voice models, with prices taken from each vendor’s own page and no paid rankings.",
  why: "Voice AI moves fast, and the price is split across per-minute rates, phone lines, and add-ons. Businesses were being sold demos instead of data. Cozzo maps the field so the choice is based on cost and how a tool actually performs.",
  href: "https://cozzo.io/",
  features: [
    { title: "Finder", body: "A few questions, then the three tools that fit." },
    { title: "Cost calculator", body: "The real monthly bill, not a per-minute rate." },
    { title: "Side-by-side", body: "Price, billing, and fit, next to each other." },
    { title: "Benchmarks", body: "Platforms timed on real phone calls." },
    { title: "Price watch", body: "Vendor prices, checked against their own pages." },
    { title: "Buyer's guides", body: "Shortlists by industry, from dental offices to dealerships." },
  ],
} as const;

export const workplaces = [
  { id: "orilo", name: "Orilo", href: "https://orilo.io/", logo: "/images/brand/orilo-mark.png" },
  { id: "cozzo", name: "Cozzo", href: "https://cozzo.io/", logo: "/images/brand/cozzo.svg" },
  { id: "mercor", name: "Mercor", href: "https://www.mercor.com/", logo: "/images/logos/mercor.webp" },
  { id: "upmc", name: "UPMC", href: "https://www.upmc.com/", logo: "/images/logos/upmc.png" },
  { id: "adpia", name: "ADPIA", href: "https://insurance.adp.com/", logo: "/images/logos/adp.webp" },
  { id: "capstone", name: "Capstone Logistics", href: "https://www.capstonelogistics.com/", logo: "/images/logos/capstone.svg" },
] as const;

export const oriloServices = [
  { title: "Web design & development", body: "The site itself, designed and built." },
  { title: "Brand & content", body: "The look and the words a business uses in public." },
  { title: "Search & conversion", body: "Search and campaign planning so the work gets found." },
  { title: "Business systems", body: "The tools behind the site, so the business can run on it." },
  { title: "Social media", body: "Planned. Not a live service yet." },
  { title: "Paid advertising", body: "Planned. Not a live service yet." },
] as const;

export const featuredVenture = {
  slug: "orilo",
  kicker: "01 — Venture",
  name: "Orilo",
  blurb: "Your digital presence, handled.",
  summary:
    "My company. Marketing strategy, web design, and search and campaign planning for businesses that want the work handled. Founder-led, and built with agents.",
  href: "https://orilo.io/",
  image: "/images/projects/orilo-live.webp?v=20251230",
  live: true,
};

export const featuredClients = [
  {
    slug: "reinforce-gym",
    name: "Reinforce Gym",
    url: "https://www.reinforcegym.com/",
    image: "/images/projects/reinforce.webp?v=20251230",
    blurb: "A 24/7 gym in Latrobe. Equipment, classes, and memberships.",
  },
  {
    slug: "prime-stretch",
    name: "Prime Stretch",
    url: "https://primestretchpa.com/",
    image: "/images/projects/prime-stretch.webp?v=20251230",
    blurb: "Assisted stretching and therapeutic bodywork.",
  },
  {
    slug: "pevarnik",
    name: "Pevarnik Bros.",
    url: "https://pevarnik.com/",
    image: "/images/projects/pevarnik.webp?v=20251230",
    blurb: "Commercial power services, from estimate to the field.",
  },
] as const;

export const connectiveApp = {
  name: "Connective Fitness APP",
  status: "Development in Progress",
  icon: "/images/brand/connective-icon.svg",
  summary:
    "Holistic software that sits between a gym and its members. Scan-in access, a personal training dashboard, an AI assistant, generated training plans, nutrition, and recovery. Providing practical use cases for members and staff alike.",
  users: [
    { title: "For the gym", body: "Scan-in access and a live picture of who’s on the floor." },
    { title: "For the member", body: "Scan-in, training, diet, recovery, and gym classes all under one roof." },
  ],
} as const;

export const practice = [
  {
    id: "llm",
    title: "Large language models",
    brief: "Daily work in Grok and other frontier models.",
    more: "Drafting, research, and getting a model to actually ship instead of a demo.",
    hog: { name: "Grok", src: "/images/brand/grok.svg" },
  },
  {
    id: "agentic",
    title: "Agentic frameworks",
    brief: "Grok Bot and agents that run with their own computer.",
    more: "Overnight jobs that finish the work instead of chatting about it.",
    hog: { name: "Grok Bot", src: "/images/brand/grok-bot.svg" },
  },
  {
    id: "cloud",
    title: "Cloud agents",
    brief: "Codex and cloud coding agents inside the studio.",
    more: "The hands that help Orilo design and ship the work.",
    hog: { name: "Codex", src: "/images/brand/codex.svg" },
  },
] as const;

export const education = {
  school: "Ohio University",
  line: "Proud Bobcat",
  degree: "B.S. Biology, honors",
  place: "Athens, Ohio",
  bio: "I transferred to Athens in 2022 and finished on College Green",
  more: "I spent my time in Athens studying biology with intent to continue to Medical or PA school. While studying, I worked as a bartender at Broney's and trained regularly. My training eventually led to competing in an amateur body building competition the Natural Ohio in 2023. Later, I trained clients. I provided customized nutrition plans, training protocols, and supplement recommendations directly contributing to multiple client successes.",
  image: "/images/ohio/college-green.jpg",
  alt: "Rufus the Bobcat on a snowy College Green at Ohio University",
} as const;

export const about = {
  title: "Who is Thomas Voelker?",
  identity: "Thomas Jerard Voelker · Developer, founder of Orilo and Cozzo Labs LLC · Greater Pittsburgh",
  lead: "Developer, product builder, entrepreneur, and AI analyst. Currently building useful digital experiences and leading 7homais Limited, the company behind Orilo.",
  studio:
    "When I founded Orilo, the goal was a studio that handles a business's digital presence: marketing strategy, web design, and search and campaign planning. It is founder-led and agent-backed. The live work is design and development, brand and content, search and conversion, and business systems.",
  cozzo:
    "I also founded Cozzo Labs LLC, the company behind Cozzo (cozzo.io). It compares AI voice agents, AI receptionists, speech APIs, telephony providers, and voice models. Prices come from each vendor's own page, and a sponsor does not change a ranking.",
  path: "While building Orilo, I assist in post-training AI models for frontier labs. Before that, I worked in healthcare on a cardiac PCU at UPMC. Moreover, I have spent time in operations at ADP and Capstone Logistics.",
  product:
    "Independently, I am working on building connective software for gyms and their members. This software's capabilities are designed to help bridge the gap between large commercial gyms and smaller locally owned locations.",
  future: "I continue to expand my work into various ventures and have some awesome aspirations for future projects",
  place: "Greater Pittsburgh Region 📍",
  photos: [
    { src: "/images/profile/about-1.jpg?v=2", alt: "Thomas Voelker in a navy suit in a church aisle" },
    { src: "/images/profile/about-2.jpg?v=2", alt: "Thomas Voelker smiling outdoors in a tan suit" },
    { src: "/images/profile/about-3.jpg?v=2", alt: "Thomas Voelker in a car, looking at the camera" },
    { src: "/images/profile/about-4.jpg?v=2", alt: "Thomas Voelker behind the bar, throwing a peace sign" },
  ],
} as const;

export const craft = [
  "Web development",
  "Product development",
  "UI / UX design",
  "Creative direction",
  "Brand systems",
  "Managed websites",
  "Fitness",
  "Health & fitness technology",
  "AI infrastructure",
  "Cloud Agents",
  "AI Analyst",
  "LLM use cases",
] as const;

export const companies = [
  {
    name: "7homais Limited",
    status: "Operating",
    role: "Owner · Founder · CEO",
    body: "The product company behind Orilo and independent digital ventures.",
  },
  {
    name: "Orilo",
    status: "Operating",
    role: "Owner · Founder · CEO",
    body: "Design, websites, and marketing. Your digital presence, handled.",
    href: "https://orilo.io/",
  },
  {
    name: "Cozzo Labs LLC",
    status: "Operating",
    role: "Founder",
    body: "The company behind Cozzo, an independent comparison and benchmark site for AI voice agents.",
    href: "https://cozzo.io/",
  },
] as const;

export const hobbies = [
  { id: "stage", type: "image", src: "/images/hobbies/stage.jpg", alt: "Bodybuilder posing on stage at a competition, sponsor banners behind", label: "Bodybuilding" },
  { id: "gym", type: "image", src: "/images/hobbies/gym.jpg", alt: "Gym mirror selfie mid-training, racks of weights and machines behind", label: "Training" },
  { id: "range", type: "video", src: "/videos/hobby-range.mp4", poster: "/videos/hobby-range.jpg", alt: "Shooting at an indoor range with ear protection, paper targets downrange", label: "Ranging" },
  { id: "goats", type: "image", src: "/images/hobbies/goats.jpg?v=2", alt: "Mountain goats on a rocky ridge above a forested valley on a hike", label: "Hiking" },
  { id: "ridge", type: "image", src: "/images/hobbies/ridge.jpg?v=2", alt: "Hiking view from a rocky summit over a forested valley, a lake, and mountains", label: "Site seeing" },
  { id: "family", type: "image", src: "/images/hobbies/family.jpg", alt: "Family photo of six people in front of a Christmas tree", label: "Family" },
  { id: "flex", type: "video", src: "/videos/hobby-flex.mp4", poster: "/videos/hobby-flex.jpg", alt: "Lifting in the gym", label: "Lifting" },
  { id: "trophies", type: "image", src: "/images/hobbies/trophies.jpg", alt: "Two friends at a bodybuilding show backdrop with two trophies", label: "Friends" },
] as const;
