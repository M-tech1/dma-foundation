/**
 * All copy for the /rehab page: Dr. Mohammed Audu Rehab Centre (DMARC).
 *
 * Edit this file to change the page; the components in components/rehab only render it.
 *
 * Text in [single brackets] is PLACEHOLDER content for the centre to supply
 * (numbers, fees, durations, dates, stories). Keep the brackets until the real
 * value is confirmed: they are highlighted on the page while SHOW_PLACEHOLDERS
 * (lib/content.ts) is true. Never replace them with invented figures.
 */
import { PLACEHOLDER_PHOTOS } from "./content";

/* ───────── types ───────── */

export type Audience = "self" | "loved-one" | "client";

export type AudienceCopy = {
  id: Audience;
  label: string;
  headline: string;
  text: string;
  cta: string;
};

export type Program = {
  id: string;
  title: string;
  setting: string;
  duration: string;
  description: string;
  included: string[];
  whoFor: string;
  /** Link for "Full program details". Empty until a program page exists. */
  detailsHref: string;
};

export type AdmissionStep = {
  title: string;
  text: string;
  listTitle: string;
  list: string[];
};

export type FacilityTab = {
  id: string;
  label: string;
  title: string;
  text: string;
  image: string;
  thumbs: { src: string; label: string }[];
};

export type Story = { quote: string; initials: string; detail: string };

export type FaqCategory = "Admission" | "Treatment" | "Costs" | "Family";
export type Faq = { q: string; a: string; category: FaqCategory };

export type ActivityTag = "Community" | "Insight" | "Centre news";
export type Activity = {
  title: string;
  tag: ActivityTag | string;
  date: string;
  image?: string;
  href: string;
};

export type SelfCheckResult = {
  title: string;
  text: string;
  cta: string;
};

export type CallbackTime = (typeof callback.times)[number];

/* ───────── helpers ───────── */

/** Stand-in landscape photos (tinted to the brand) until the centre's own photos arrive. */
const ph = (id: number, w = 1200, h = 800) =>
  `https://picsum.photos/id/${id}/${w}/${h}`;

/* ───────── content ───────── */

export const rehab = {
  name: "Dr. Mohammed Audu Rehab Centre",
  shortName: "DMARC",
  parent: "A project of the DMA Foundation",
  metaTitle:
    "Dr. Mohammed Audu Rehab Centre: Compassionate Rehabilitation & Recovery Support in Nigeria",
  metaDescription:
    "Medically supervised, confidential substance-use rehabilitation in Karu LGA, Nasarawa State: detox support, residential care, counselling, family support and aftercare. 24/7 helpline.",
  showPhotoTint: PLACEHOLDER_PHOTOS,
};

export const rehabContact = {
  phoneDisplay: "(+234) 0913 125 2197",
  tel: "tel:+2349131252197",
  whatsapp: "https://wa.me/2349131252197",
  email: "info@dmarehab.org",
  address: "Ado Kasa, Karu LGA, Nasarawa State",
};

export const utilityBar = {
  backHome: "DMA Foundation home",
  lead: "Admissions open now",
  helpline: "24/7 helpline",
};

/** Section anchors used by the header, footer and in-page buttons. */
export const anchors = {
  programs: "programs",
  selfCheck: "self-check",
  admissions: "admissions",
  facility: "facility",
  stories: "stories",
  faq: "faq",
  activities: "activities",
  callback: "callback",
} as const;

export const rehabNav = [
  { label: "Programs", href: `#${anchors.programs}` },
  { label: "Self-check", href: `#${anchors.selfCheck}` },
  { label: "Admissions", href: `#${anchors.admissions}` },
  { label: "Facility", href: `#${anchors.facility}` },
  { label: "Stories", href: `#${anchors.stories}` },
  { label: "FAQ", href: `#${anchors.faq}` },
  { label: "Activities", href: `#${anchors.activities}` },
];

export const hero = {
  eyebrow: "Substance-use rehabilitation · Karu, Nasarawa",
  switcherLabel: "I'm looking for help for:",
  audiences: [
    {
      id: "self",
      label: "Myself",
      headline: "You don't have to do this alone.",
      text: "A safe, structured, medically supervised environment to overcome substance use and reclaim your life, in complete confidence.",
      cta: "Talk to someone today",
    },
    {
      id: "loved-one",
      label: "A loved one",
      headline: "Help for someone you love.",
      text: "We guide families through every step, from starting the conversation to admission, family sessions and life after treatment.",
      cta: "Get family guidance",
    },
    {
      id: "client",
      label: "A client / patient",
      headline: "Refer with confidence.",
      text: "Doctors, employers, faith leaders and NGOs can refer clients for assessment and evidence-informed residential care.",
      cta: "Make a referral",
    },
  ] satisfies AudienceCopy[],
  secondaryCta: "Take a quick self-check",
  trust: [
    "100% confidential",
    "24/7 medical support",
    "Family involvement",
    "Aftercare included",
  ],
};

export const callback = {
  title: "Request a confidential call back",
  intro:
    "Leave a name and number. Our admissions team will call you, at a time that suits you.",
  nameLabel: "Name",
  phoneLabel: "Phone / WhatsApp",
  timeLabel: "Best time to call",
  times: ["As soon as possible", "Morning", "Afternoon", "Evening"] as const,
  submit: "Request a call back",
  privacy: "Your details are private and never shared.",
  errors: {
    name: "Please tell us your name.",
    phone: "Please enter a phone or WhatsApp number with at least 10 digits.",
    send: "We couldn't send your request. Please call (+234) 0913 125 2197.",
  },
  thanksTitle: "Request received",
  /** {name}, {phone} and {time} are filled in on the page. */
  thanks:
    "Thank you, {name}. A member of our admissions team will call {phone} ({time}). If you need us sooner, call the 24/7 helpline.",
  refLabel: "Your reference",
  again: "Submit another request",
};

export const trustStats = [
  { value: "20+", label: "individuals supported" },
  { value: "24/7", label: "medical & nursing support" },
  { value: "5 yrs", label: "serving Nasarawa & FCT" },
  { value: "Licenced", label: "accreditation", badge: true },
];

export const programsSection = {
  eyebrow: "Our programs",
  title: "Care that fits where you are in recovery",
  lede: "Every admission starts with an assessment, so each person gets a plan built around their health, history and goals.",
  includedTitle: "What's included",
  whoForTitle: "Who it's for",
  ask: "Ask about this program",
  details: "Full program details",
};

export const programs: Program[] = [
  {
    id: "detox",
    title: "Detoxification Support",
    setting: "Inpatient · medically supervised",
    duration: "[X–X days]",
    description:
      "Safe, medically managed withdrawal with round-the-clock monitoring.",
    included: [
      "Medical assessment on arrival",
      "24/7 nursing observation",
      "Managed withdrawal medication",
      "Nutrition and rest plan",
    ],
    whoFor:
      "Anyone physically dependent on alcohol, opioids, tramadol, codeine or sedatives.",
    detailsHref: "",
  },
  {
    id: "rehabilitation",
    title: "Substance Use Rehabilitation",
    setting: "Inpatient",
    duration: "[30 / 60 / 90 days]",
    description:
      "Structured programme treating dependency and the behaviours behind it.",
    included: [
      "Individual treatment plan",
      "Daily therapy & group sessions",
      "Life-skills and vocational activities",
      "Progress reviews with family",
    ],
    whoFor:
      "Adults and young people whose use affects health, work, studies or family.",
    detailsHref: "",
  },
  {
    id: "therapy",
    title: "Behavioural Therapy & Counselling",
    setting: "Inpatient & outpatient",
    duration: "[Weekly sessions]",
    description:
      "Individual and group therapy addressing the psychological and social roots.",
    included: [
      "CBT",
      "Motivational interviewing",
      "Group therapy",
      "Anger and stress management",
    ],
    whoFor: "Residents in treatment and people needing ongoing counselling.",
    detailsHref: "",
  },
  {
    id: "residential",
    title: "Residential Rehabilitation",
    setting: "Live-in care",
    duration: "[X weeks]",
    description: "Calm, secure live-in care with a daily therapeutic routine.",
    included: [
      "Private or shared rooms",
      "Structured daily schedule",
      "Recreation and fitness",
      "Spiritual support on request",
    ],
    whoFor: "People who need distance from triggers.",
    detailsHref: "",
  },
  {
    id: "aftercare",
    title: "Aftercare & Relapse Prevention",
    setting: "Outpatient",
    duration: "[6–12 months]",
    description: "Continuity of care after discharge.",
    included: [
      "Follow-up counselling",
      "Relapse-prevention planning",
      "Support groups",
      "Reintegration and job-readiness help",
    ],
    whoFor: "Everyone completing treatment, and their families.",
    detailsHref: "",
  },
  {
    id: "family",
    title: "Family Counselling",
    setting: "On site / online",
    duration: "[Ongoing]",
    description:
      "Helps families heal, set boundaries and support recovery at home.",
    included: [
      "Family education",
      "Joint counselling",
      "Visiting-day programme",
      "Family guide",
    ],
    whoFor: "Parents, spouses, siblings and carers.",
    detailsHref: "",
  },
];

export const selfCheck = {
  eyebrow: "Confidential self-check",
  title: "Is it time to talk to someone?",
  lede: "Five quick questions. Nothing is saved or sent: your answers stay on this screen.",
  questions: [
    "Have you felt you ought to cut down on drinking or drug use?",
    "Have people annoyed you by criticising your drinking or drug use?",
    "Have you felt bad or guilty about your drinking or drug use?",
    "Have you used first thing in the morning to steady your nerves or get going?",
    "Has your use caused problems at home, work, school or with money?",
  ],
  yes: "Yes",
  no: "No",
  restart: "Start over",
  results: {
    high: {
      title: "It may be time to talk to someone.",
      text: "Some of your answers suggest substance use may be affecting your life. A confidential assessment can help you understand your options.",
      cta: "Book a confidential assessment",
    },
    medium: {
      title: "Worth keeping an eye on.",
      text: "One of your answers suggests a possible concern. A short, private conversation with a counsellor can help.",
      cta: "Talk to a counsellor",
    },
    low: {
      title: "No warning signs from these questions.",
      text: "If you still have concerns, about yourself or someone else, we're happy to answer questions.",
      cta: "Ask us a question",
    },
  } satisfies Record<"high" | "medium" | "low", SelfCheckResult>,
  disclaimer: "This is a screening aid, not a diagnosis.",
};

export const admissions = {
  eyebrow: "Admissions",
  title: "Five steps from first call to first day",
  lede: "We walk with you through each step, and answer every question along the way.",
  back: "Back",
  next: "Next",
  done: "You're ready ✓",
  steps: [
    {
      title: "Reach out",
      text: "Contact us the way that feels easiest. A trained member of our admissions team will listen, answer your questions and explain what happens next.",
      listTitle: "Ways to reach us",
      list: [
        "24/7 helpline",
        "WhatsApp",
        "Call-back form",
        "Walk in at Ado Kasa",
      ],
    },
    {
      title: "Assessment",
      text: "A confidential assessment with our clinical team helps us understand the person's needs and recommend the right level of care.",
      listTitle: "We will ask about",
      list: [
        "Substances and duration",
        "Physical & mental health history",
        "Current medication",
        "Previous treatment",
      ],
    },
    {
      title: "Plan & fees",
      text: "We explain the recommended plan and all costs clearly before anything begins, so you can decide with confidence.",
      listTitle: "You will receive",
      list: [
        "Recommended program & duration",
        "Fee breakdown ₦ amounts",
        "Payment plan options",
        "Answers to family questions",
      ],
    },
    {
      title: "Confirm",
      text: "Once you're ready, we agree an admission date and send a checklist so nothing is forgotten.",
      listTitle: "What to bring",
      list: [
        "Valid ID",
        "Medical records & medication",
        "Clothing for 2 weeks",
        "Toiletries (no alcohol-based products)",
      ],
    },
    {
      title: "Arrive",
      text: "We welcome you on arrival and settle you in gently. Family members are briefed before they leave.",
      listTitle: "On day one",
      list: [
        "Medical check & intake",
        "Orientation",
        "Meet your counsellor",
        "Family briefing",
      ],
    },
  ] satisfies AdmissionStep[],
};

export const facility = {
  eyebrow: "Our facility",
  title: "A calm, safe place to recover",
  lede: "Clean, secure surroundings designed for rest, therapy and routine.",
  visit: "Book a visit or virtual tour",
  tabs: [
    {
      id: "Medical",
      label: "Medical unit",
      title: "Medical unit",
      text: "Medical and nursing unit description",
      image: "/assets/facility/men_medical.jpg",
      thumbs: [
        {
          src: "/assets/facility/men_medical.jpg",
          label: "medical unit photo 1",
        },

        {
          src: "/assets/facility/med_Rehab.jpg",
          label: "medical unit photo 2",
        },
      ],
    },

    {
      id: "Rooms",
      label: "Rooms",
      title: "Rooms",
      text: "Private and shared rooms description",
      image: "/assets/facility/facility-building.jpeg",
      thumbs: [
        {
          src: "/assets/facility/room2.jpeg",

          label: "Room photo 2",
        },
        {
          src: "/assets/facility/room.jpeg",
          label: "Room photo 1",
        },
        {
          src: "/assets/facility/facility-building2.jpeg",
          label: "Facility building photo 2",
        },
      ],
    },
    // {
    //   id: "therapy",
    //   label: "Therapy spaces",
    //   title: "Therapy spaces",
    //   text: "Counselling and group-therapy rooms description",
    //   image: ph(1043),
    //   thumbs: [
    //     { src: ph(1044, 600, 400), label: "[Therapy photo 1]" },
    //     { src: ph(1047, 600, 400), label: "[Therapy photo 2]" },
    //     { src: ph(1048, 600, 400), label: "[Therapy photo 3]" },
    //   ],
    // },
    // {
    //   id: "recreation",
    //   label: "Recreation",
    //   title: "Recreation",
    //   text: "Recreation, fitness and outdoor areas description",
    //   image: ph(1053),
    //   thumbs: [
    //     { src: ph(1056, 600, 400), label: "[Recreation photo 1]" },
    //     { src: ph(1057, 600, 400), label: "[Recreation photo 2]" },
    //     { src: ph(1059, 600, 400), label: "[Recreation photo 3]" },
    //   ],
    // },
    // {
  ] satisfies FacilityTab[],
};

export const stories = {
  eyebrow: "Impact stories",
  title: "Recovery is possible",
  note: "Stories are shared with written consent, using initials only.",
  prev: "Previous story",
  next: "Next story",
  items: [
    {
      quote:
        "At Dr. Mohammed Audu Foundation, we believe that everyone deserves a second chance. Through professional support, counseling, therapy, and a safe recovery environment, individuals can rebuild their confidence, restore relationships, and rediscover their purpose.",
      initials: "Initials",
      detail: "Program, year",
    },
    {
      quote:
        "Struggling with drug or substance use does not mean your life is over. No matter how difficult the journey may seem, recovery is possible, and every new day presents an opportunity for a fresh start.",
      initials: "Initials",
      detail: "Program, year",
    },
    {
      quote:
        "The journey to recovery is not always easy. There may be challenges, setbacks, and moments of uncertainty. However, these moments do not determine the outcome of your journey.",
      initials: "Initials",
      detail: "Program, year",
    },
    {
      quote:
        "Drug and substance use challenges can affect individuals, families, and communities. Sometimes, the hardest part of recovery is finding the courage to ask for help.",
      initials: "Initials",
      detail: "Program, year",
    },
  ] satisfies Story[],
  family: {
    title: "Worried about someone you love?",
    text: "Our free family guide explains the warning signs, how to start the conversation, and what to expect from treatment.",
    cta: "Download the family guide",
    /** Empty until the PDF is supplied; the button then emails a request instead. */
    href: "",
  },
};

export const faq = {
  eyebrow: "FAQ",
  title: "Questions families often ask",
  filterLabel: "Filter questions by topic",
  categories: ["All", "Admission", "Treatment", "Costs", "Family"] as const,
  items: [
    {
      category: "Treatment",
      q: "Is treatment confidential?",
      a: "Yes. Everything you share with us is private. We never share, publish or discuss information that could identify you or your family without written consent.",
    },
    {
      category: "Treatment",
      q: "How long does the programme last?",
      a: "[Programme length answer]",
    },
    {
      category: "Costs",
      q: "How much does treatment cost?",
      a: "[Fees and payment plans answer]",
    },
    {
      category: "Family",
      q: "Can family visit or call?",
      a: "[Visiting and calls policy answer]",
    },
    {
      category: "Admission",
      q: "What should we bring on admission?",
      a: "A valid ID, medical records and any current medication, clothing for [X] weeks, and toiletries (no alcohol-based products). We send a full checklist when you confirm admission.",
    },
    {
      category: "Admission",
      q: "Do you accept someone who does not want treatment?",
      a: "[Voluntary admission policy answer]",
    },
    {
      category: "Family",
      q: "How can I help a loved one who refuses help?",
      a: "[Guidance for families answer]",
    },
  ] satisfies Faq[],
};

export const activities = {
  eyebrow: "Recent activities",
  title: "News from the centre and the community",
  filterLabel: "Filter activities by tag",
  readMore: "Read more",
  all: "All",
  /** Always offered as filters; any extra tags set on CMS posts are added after these. */
  tags: ["Community", "Insight", "Centre news"] satisfies ActivityTag[],
  empty: "No posts with this tag yet.",
  viewAll: "See all activities",
  /** Shown only when the blog CMS (lib/blog.ts) returns no posts. */
  placeholders: [
    {
      title: "[Community outreach post title]",
      tag: "Community",
      date: "[Date]",
      image: ph(1011, 800, 500),
      href: "/blog",
    },
    {
      title: "[Insight article title]",
      tag: "Insight",
      date: "[Date]",
      image: ph(1015, 800, 500),
      href: "/blog",
    },
    {
      title: "[Centre news post title]",
      tag: "Centre news",
      date: "[Date]",
      image: ph(1018, 800, 500),
      href: "/blog",
    },
    {
      title: "[Community event post title]",
      tag: "Community",
      date: "[Date]",
      image: ph(1019, 800, 500),
      href: "/blog",
    },
    {
      title: "[Insight article title]",
      tag: "Insight",
      date: "[Date]",
      image: ph(1022, 800, 500),
      href: "/blog",
    },
  ] satisfies Activity[],
};

export const ctaBand = {
  title: "Help is available. Recovery starts with a conversation.",
  text: "Call or message us any time, day or night, or leave your number and our admissions team will call you back in confidence.",
  call: "Call the 24/7 helpline",
  whatsapp: "Chat on WhatsApp",
};

export const rehabFooter = {
  about:
    "Medically supervised, confidential rehabilitation and recovery support in Karu LGA, Nasarawa State.",
  exploreTitle: "Explore",
  supportTitle: "Support",
  support: [
    { label: "For families", href: `#${anchors.stories}` },
    { label: "Fees & payment", href: `#${anchors.faq}` },
    { label: "FAQs", href: `#${anchors.faq}` },
    { label: "Donate / Partner", href: "/#support" },
    { label: "Careers", href: "mailto:info@dmarehab.org?subject=Careers" },
  ],
  contactTitle: "Contact",
  newsletter: {
    title: "Stay in touch",
    text: "Occasional news and family resources. No spam.",
    label: "Email address",
    submit: "Sign up",
    error: "Please enter a valid email address.",
    success: "Thank you. You're on the list.",
  },
  emergency: "In an emergency, call 112 or go to the nearest hospital.",
  legal: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "" /* [Terms page URL] */ },
  ],
};

export const helpWidget = {
  open: "Need help now?",
  title: "We're here, day and night",
  call: "Call the 24/7 helpline",
  whatsapp: "Chat on WhatsApp",
  callback: "Request a call back",
  close: "Close help panel",
};
