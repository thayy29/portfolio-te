/**
 * English version of profile.ts, served at /en.
 * Same facts as the Portuguese file and the resume; only the language changes.
 */
export const profileEn = {
  name: 'Thayana',
  /** Two lines on purpose: greeting with name, then the role */
  headline: ["Hi, I'm Thayana,", 'a front-end and mobile developer.'],
  intro: "I've been building React and React Native apps for healthcare, retail, and logistics since 2020.",
  /** About section text; words light up one by one on scroll */
  bio:
    'I came to code from marketing and stuck around. These days I build web and ' +
    'mobile apps for healthcare and retail. Outside of work, I produce electronic ' +
    "music, and sometimes the two overlap, like with Rumo, an app I'm building for producers.",
  role: 'Front-end and Mobile Developer',
  employer: 'Avanade',
  location: 'São Paulo, Brazil',
  /** Career numbers for the About section; every figure must match the resume */
  stats: [
    { value: 5, suffix: '+', label: 'Years of experience' },
    { value: 4, label: 'Enterprise clients' },
    { text: 'Web + Mobile', label: 'React and React Native' },
  ],
} as const;
