/**
 * Single source of truth for all site copy.
 * Content is reused & modernized from the live site (wwfngo.org).
 * Swap `DONATE_URL` for the real payment provider when ready.
 */

export const DONATE_URL = "#donate"; // TODO: point to Razorpay / Donorbox / PayPal

export const org = {
  name: "Waste Pickers Welfare Foundation",
  shortName: "WWF",
  tagline: "When a Child Learns, an Entire Family Rises.",
  email: "contact@wwfngo.org",
  phones: ["+91 99681 25328", "+91 92119 97720"],
  address: "B-12A, Gali No. 2, East Nathu Colony, Shahdara, Delhi – 110093",
};

export const nav = [
  { label: "Our Story", href: "#story" },
  { label: "Journey", href: "#journey" },
  { label: "Programs", href: "#programs" },
  { label: "Stories", href: "#stories" },
  { label: "Get Involved", href: "#donate" },
] as const;

export const hero = {
  eyebrow: "Education for waste-picker children · Since 2014",
  headlineLead: "When a Child Learns,",
  headlineEmph: "an Entire Family Rises.",
  body: "Every child of a waste-picker family deserves a real education — not the landfill. We walk with them from vulnerability to opportunity, because learning is the one change that passes from one generation to the next.",
  primaryCta: "Support a Child",
  secondaryCta: "Our Impact",
};

type Stat = {
  value: number;
  suffix: string;
  label: string;
  detail: string;
  isYear?: boolean;
};

export const stats: readonly Stat[] = [
  {
    value: 500,
    suffix: "+",
    label: "Children educated",
    detail: "in our Community Learning Centres",
  },
  {
    value: 9600,
    suffix: "+",
    label: "Families reached",
    detail: "across Delhi NCR",
  },
  {
    value: 4000,
    suffix: "+",
    label: "People served each year",
    detail: "through health & welfare programs",
  },
  {
    value: 2014,
    suffix: "",
    label: "Serving since",
    detail: "a decade of community transformation",
    isYear: true,
  },
];

export const story = {
  eyebrow: "Our Story",
  heading: "Change that begins inside the community.",
  paragraphs: [
    "Our journey began informally in 2008, when a small group of social workers and professionals started walking into the waste-picker settlements of Delhi NCR — not to hand out charity, but to listen and understand.",
    "In 2014 that work became the Waste Pickers Welfare Foundation, a national-level voluntary organization registered under the Trust Registration Act, 1860 (Reg. No. 169).",
    "We believe true change comes from within communities. So we work alongside waste-picker families — not above them — helping them become the authors of their own transformation.",
  ],
  pillars: [
    { label: "Registered Trust", value: "Since 26 May 2014" },
    { label: "Where we work", value: "Delhi NCR" },
    { label: "How we work", value: "Community-led" },
  ],
};

export const founder = {
  eyebrow: "In memory of our founder",
  name: "Late Shri Bali Charan",
  years: "1969 – 2024",
  quote:
    "He started this journey with nothing but compassion. Today, I walk in his footsteps — carrying forward his dream of a world where no family is left behind.",
  attribution: "Virender Kumar, Secretary",
  body: "From his early days with the CRY Foundation to founding the Waste Pickers Welfare Foundation in 2014, Bali Charan believed deeply that every waste picker deserves dignity, every child deserves education, and every woman deserves empowerment. He walked into the darkest settlements with a lantern of hope — and lit a path thousands still follow.",
};

export const journey = {
  eyebrow: "The Transformation Journey",
  heading: "From the landfill to a classroom — one child at a time.",
  intro:
    "Education doesn't happen in a single leap. We meet each child where they are and walk every step with them.",
  steps: [
    {
      no: "01",
      title: "Before Education",
      body: "A child sorting waste beside their parents — out of school, unseen, and unsure a different life is even possible.",
    },
    {
      no: "02",
      title: "Learning Support",
      body: "Our Community Learning Centres provide non-formal education, daily mentoring, books, and the confidence to keep going.",
    },
    {
      no: "03",
      title: "School Admission",
      body: "We help families secure formal-school admission, uniforms, and the paperwork that so often stands in the way.",
    },
    {
      no: "04",
      title: "A Brighter Future",
      body: "A child who once sorted waste now dreams of becoming a teacher or a doctor — and lifts the whole family with them.",
    },
  ],
};

export const programs = {
  eyebrow: "Our Programs",
  heading: "Education first — and everything a family needs to make it last.",
  intro:
    "Learning sticks when the whole household is stable. Our programs surround each child with health, livelihood, and dignity.",
  items: [
    {
      title: "Foundational Education",
      stat: "500+ children",
      body: "Community Learning Centres give out-of-school children the non-formal foundation they need to enter — and stay in — formal school.",
      image: "/media/foundational education.png",
    },
    {
      title: "School Enrollment Support",
      stat: "Admissions & supplies",
      body: "We guide families through admissions and provide books, uniforms, and the documents that unlock a seat in a real classroom.",
      image: "/media/school enrollment support.png",
    },
    {
      title: "Health & Awareness",
      stat: "4,000+ served",
      body: "Monthly health camps with Max Foundation and CII bring free consultations and medicines — alongside drug-abuse prevention drives.",
      image: "/media/health and awareness.png",
    },
    {
      title: "Women Empowerment",
      stat: "200+ women",
      body: "Self-Help Groups and vocational training in stitching and tailoring help mothers earn, save, and lead.",
      image: "/media/women empowerment.png",
    },
    {
      title: "Skill Development",
      stat: "Youth & adults",
      body: "Hands-on training in trades like tailoring and computer basics turns daily survival into marketable, lasting skills.",
      image: "/media/skill developement.png",
    },
    {
      title: "Community Development",
      stat: "Rights & recognition",
      body: "We advocate for waste-picker rights, helping families obtain identity cards and access the government schemes meant for them.",
      image: "/media/community development.png",
    },
  ],
};

export const stories = {
  eyebrow: "Voices of Change",
  heading: "The families who lived the change.",
  items: [
    {
      quote:
        "The Foundation changed my children's future. Before they joined the learning centre, my kids had no hope of education. Now my eldest daughter wants to become a teacher. This organization gave my family dignity and a path forward.",
      name: "Meera",
      role: "Mother of three",
    },
    {
      quote:
        "My daughter is now in school because of the Foundation. The team helped us get her admission and provided books and uniform. She studies in a proper school now and dreams of becoming a doctor. Our lives have changed completely.",
      name: "Ramesh",
      role: "Waste picker",
    },
    {
      quote:
        "The health camp saved my family during the pandemic. When we had no way to get medicine or doctor consultations, the Foundation was there — with ration kits, medicines, and most importantly, hope. I will forever be grateful.",
      name: "Sunita",
      role: "Community leader",
    },
  ],
};

export const gallery = {
  eyebrow: "Community Gallery",
  heading: "Moments of transformation and hope.",
  intro:
    "Real children, real classrooms, real change — moments from the field across Delhi NCR.",
  items: [
    {
      src: "/media/photos/aarogyam_project_children_learning.png",
      alt: "Children learning together at an Aarogyam Project Community Learning Centre",
    },
    {
      src: "/media/photos/health.png",
      alt: "A free community health camp set up for waste-picker families",
    },
    {
      src: "/media/photos/women_community_session_seated.png",
      alt: "Women gathered for a community empowerment session",
    },
    {
      src: "/media/photos/aarogyam_project_classroom_poster.png",
      alt: "A classroom learning session run by the Foundation in Delhi",
    },
    {
      src: "/media/photos/wastepickers_welfare_foundation_distribution.png",
      alt: "A community distribution drive providing essential supplies to families",
    },
    {
      src: "/media/photos/ngo_worker_speaking_to_kids.png",
      alt: "A team member teaching and engaging with children",
    },
  ],
};

export const partners = {
  eyebrow: "Partners & Recognition",
  heading: "Backed by trusted institutions.",
  logos: ["Max Foundation", "CII", "Government of Delhi", "NGOs Alliance"],
  badges: [
    { label: "80G", value: "Tax-exemption certified" },
    { label: "DARPAN ID", value: "DL/2019/0246760" },
    { label: "PAN", value: "AAATW4653R" },
    { label: "Trust Reg.", value: "No. 169 · 26 May 2014" },
  ],
};

export const donate = {
  eyebrow: "Get Involved",
  heading: "Send one child from the landfill to a classroom.",
  body: "Your gift becomes books, uniforms, a school seat, and a future that reaches an entire family. Give once, or stand with us every month.",
  amounts: [
    { value: 500, impact: "A month of learning materials for a child" },
    { value: 1500, impact: "A child's books & uniform for a year", featured: true },
    { value: 5000, impact: "A full term of school for a family's child" },
  ],
  customLabel: "Other amount",
  primaryCta: "Support a Child",
  volunteerCta: "Volunteer with us",
  reassurance: "80G tax-exemption eligible · Secure giving · Cancel monthly anytime",
};

export const volunteer = {
  eyebrow: "Volunteer",
  heading: "Volunteer with us",
  body: "Share a few details and our team will reach out about the best way for you to help — from teaching children to community drives and outreach.",
  interests: [
    "Teaching & mentoring children",
    "Events & community drives",
    "Fundraising & outreach",
    "Skills — design, tech, content",
    "Wherever I'm needed most",
  ],
  submitCta: "Send my details",
  successTitle: "Thank you!",
  successBody:
    "Your email app should have opened with your details ready to send to our team. If it didn't, please write to us directly at bali.charan@gmail.com.",
};

export const footer = {
  blurb:
    "A national-level voluntary organization helping waste-picker families across Delhi NCR rise through education, health, and dignity. Founded 2014.",
  columns: [
    {
      title: "Explore",
      links: [
        { label: "Our Story", href: "#story" },
        { label: "The Journey", href: "#journey" },
        { label: "Programs", href: "#programs" },
        { label: "Impact Stories", href: "#stories" },
      ],
    },
    {
      title: "Get Involved",
      links: [
        { label: "Donate", href: "#donate" },
        { label: "Volunteer", href: "#volunteer" },
        { label: "Partner with us", href: "#partners" },
        { label: "Contact", href: "#footer" },
      ],
    },
  ],
  socials: [
    { label: "Facebook", href: "https://www.facebook.com/" },
    { label: "Twitter", href: "https://twitter.com/" },
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "WhatsApp", href: "https://wa.me/919968125328" },
  ],
  newsletter: {
    heading: "Stay close to the work",
    body: "Stories from the field and proof of your impact — a few times a year, never spam.",
    placeholder: "you@email.com",
    cta: "Subscribe",
  },
  legal: `© ${new Date().getFullYear()} Waste Pickers Welfare Foundation. All rights reserved.`,
};
