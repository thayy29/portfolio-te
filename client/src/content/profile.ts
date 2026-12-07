/**
 * Who I am, as the site presents it.
 * Kept in the repo (not fetched) so the hero never renders empty when an API is slow or down.
 */
export const profile = {
  name: 'Thayana',
  /** Two lines on purpose: greeting with name, then the role */
  headline: ['Oi, eu sou a Thayana,', 'desenvolvedora front-end e mobile.'],
  intro: 'Crio apps em React e React Native para saúde, varejo e logística desde 2020.',
  /** About section text; words light up one by one on scroll */
  bio:
    'Trabalhei com marketing antes de virar desenvolvedora. Hoje faço apps ' +
    'web e mobile para saúde e varejo. Também produzo música eletrônica, e o ' +
    'Rumo, meu projeto pessoal, é um app para quem produz.',
  role: 'Desenvolvedora Front-end e Mobile',
  employer: 'Avanade',
  location: 'São Paulo, BR',
  /** Career numbers for the About section; every figure must match the resume */
  stats: [
    { value: 5, suffix: '+', label: 'Anos de experiência' },
    { value: 4, label: 'Clientes de grande porte' },
    { text: 'Web + Mobile', label: 'React e React Native' },
  ],
  avatarUrl: 'https://github.com/thayy29.png',
  /** English resume, served from client/public */
  resumeUrl: '/thayana-classo-cv.pdf',
  links: {
    github: 'https://github.com/thayy29',
    linkedin: 'https://www.linkedin.com/in/thaysoares/',
  },
} as const;
