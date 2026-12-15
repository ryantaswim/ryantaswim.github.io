export const profile = {
  name: "Ryan Taswim",
  role: "Graphic designer and digital marketer",
  place: "Kuala Lumpur, Malaysia",
  motto: "Scientia pro Humanitate.",
  email: "ryantaswim@gmail.com",
  phone: "+6016-618 4075",
  phoneHref: "tel:+60166184075",
  linkedin: "https://www.linkedin.com/in/ryan-taswim-150248361",
  linkedinLabel: "linkedin.com/in/ryan-taswim-150248361",
};

export const nav = [
  { to: "/about", label: "About me" },
  { to: "/employment", label: "Employment history" },
  { to: "/", label: "Past works" },
  { to: "/contact", label: "Contact me" },
] as const;

export type Job = {
  org: string;
  title: string;
  dates: string;
  place: string;
  summary: string;
  points: string[];
  work?: string;
};

export const jobs: Job[] = [
  {
    org: "Perdana University",
    title: "Graphic and web designer, creative advisor, performance marketer",
    dates: "October 2024 – September 2026",
    place: "Kuala Lumpur",
    summary:
      "I designed how the university explains itself: the website, the printed kits, the billboards, and the ads that bring a prospective student to the door.",
    points: [
      "Led a full website redesign and rebuilt programme journeys so enrolment steps were easier to follow.",
      "Managed Meta and Google Ads. Qualified lead generation rose by up to 60%.",
      "Led recruitment marketing for the BSc in Occupational Therapy and filled 100% of the 2026 quota.",
      "Taught FS3134, Introduction to Multimedia and Innovation, and sat on the Creative Media Review Committee.",
    ],
    work: "perdana-university-website",
  },
  {
    org: "An Nusrah Healthcare",
    title: "Graphic designer, ad campaign manager, social media manager",
    dates: "March 2023 – May 2024",
    place: "Seri Kembangan, Selangor",
    summary:
      "Sole designer for patient-facing marketing across seven healthcare outlets. The work had to be plain enough for a mixed community and consistent enough that every clinic felt like one practice.",
    points: [
      "Rebuilt the logo, visual identity, website, and ad creative for all seven outlets.",
      "Built audiences from Facebook Ads data and hit monthly targets across Klang Valley and Perak.",
      "Shot and edited short clinic films: walkthroughs, services, and plain-language explainers.",
    ],
  },
  {
    org: "Pets In Need Herts",
    title: "Graphic designer, volunteer",
    dates: "May 2022 – February 2023",
    place: "Hertfordshire, England",
    summary:
      "I gave the charity a visual identity and a fundraising kit: posters, a food-bank map, banners, and flyers for people who needed help and people who could give it.",
    points: [],
    work: "pets-in-need-herts",
  },
  {
    org: "Tertib Publishing",
    title: "Junior digital marketing officer and book cover designer",
    dates: "October 2021 – March 2022",
    place: "Petaling Jaya, Selangor",
    summary:
      "Day-to-day marketing for the site and social channels, plus covers. The clearest brief was a new box for My Way of Parenting by Dato’ Dr. Sheikh Muszaphar Shukor, Malaysia’s first astronaut.",
    points: [
      "Wrote, designed, and scheduled content for both trade and reader audiences.",
      "Redesigned the flashcard box so his name still carried weight and the package looked current on a shop shelf.",
    ],
    work: "my-way-of-parenting",
  },
  {
    org: "Freskool (Camar Tanjung)",
    title: "Graphic designer, social media manager, SEO strategist",
    dates: "January 2021 – August 2021",
    place: "Seri Manjung, Perak",
    summary:
      "An air-conditioning workshop that needed to sound like the technicians, not like an agency. I learned the repair steps on the floor, then turned them into posts, a service guide, and search copy.",
    points: [
      "Grew organic traffic with Google Analytics and Trends and held a top-five Google ranking.",
    ],
    work: "freskool",
  },
  {
    org: "Independent practice",
    title: "Design consultant",
    dates: "July 2020 – December 2020",
    place: "Kuala Lumpur",
    summary:
      "A short stretch of my own studio: finding the client, scoping the job, and delivering identity and digital design without a team behind me.",
    points: [],
  },
  {
    org: "Patriots Publishing",
    title: "Graphic designer and book design lead",
    dates: "December 2015 – June 2020",
    place: "Kuala Lumpur",
    summary:
      "I handled the book design desk across fiction, non-fiction, history, and science. Several titles became bestsellers at Popular, MPH, and Gallery Bookstore.",
    points: [
      "Designed Dunia Tanpa Tembok II, which won the National Book Award 2019.",
      "Designed Tasjil Anis Salatin, later archived by Arkib Negara.",
      "Designed Malaya 1941, shown at the Frankfurt Book Fair in a rights deal with South Korea’s Sanzini Books.",
      "Prepared print-ready files and sat with printers through colour proofs.",
    ],
    work: "dunia-tanpa-tembok",
  },
];

export const education = [
  {
    title: "Diploma in Art and Design",
    detail: "Graphic Design and Digital Media, UiTM Seri Iskandar, Perak, 2017",
  },
  {
    title: "APEL.A pathway",
    detail: "Master of Business Administration candidate, Perdana University, in progress since 2025",
  },
];

export const certificates = [
  "Foundations of User Experience Design, Google via Coursera, 2022",
  "Fundamentals of Digital Marketing, Google Digital Garage, 2022",
  "Enterprise Design Thinking Practitioner, IBM, 2022",
  "Basic Principles of Design, Adobe and IBM via IBM SkillsBuild, 2022",
  "Certificate of Recognition for tutoring FS3134, Perdana University, 2026",
  "Poster Competition Jury, Harmoni-Mesra Week, UCSI University, 2025",
  "Inner Development Goals for leaders, National Training Week, 2025",
];

export const skillGroups = [
  {
    label: "Design",
    items: "Photoshop, Illustrator, InDesign, After Effects, Premiere Pro, DaVinci Resolve, Figma, Canva",
  },
  {
    label: "Web",
    items: "HTML, WordPress, Elementor",
  },
  {
    label: "Marketing",
    items: "Meta Ads, Google Ads, Analytics, Trends, SEO, Buffer, Metricool",
  },
  {
    label: "Practice",
    items: "Journey mapping, information architecture, accessibility, brand systems, print production",
  },
];
