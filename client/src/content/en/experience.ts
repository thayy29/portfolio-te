import type { Experience } from '../experience';

/**
 * English version of experience.ts, served at /en.
 * Role titles follow the English resume.
 */
export const experienceEn: Experience[] = [
  {
    company: 'Avanade',
    role: 'Software Developer (Front-end & Mobile)',
    period: '2021 — present',
    summary:
      'Global tech consultancy. Placed with enterprise clients in healthcare, pharmacy ' +
      'retail, and logistics, working on everything from business-critical systems to new apps.',
    highlights: [
      {
        context: 'Healthcare · Web',
        text:
          'Built the full appointment booking flow, with calendar views for both ' +
          'doctors and patients.',
      },
      {
        context: 'Pharmacy retail · Mobile',
        text:
          'Added destination lookup by latitude and longitude using a Google API, ' +
          'making it much easier for couriers to find delivery addresses.',
      },
      {
        context: 'Healthcare · Mobile',
        text:
          'Built the full user flow of a new healthcare app from scratch, using reusable ' +
          'design system components composed with React children.',
      },
    ],
    stack: ['React', 'React Native', 'TypeScript', 'Storybook', 'Design System', 'Azure DevOps'],
  },
  {
    company: 'Vitrio',
    role: 'Junior Front-end Developer',
    period: '2019 — 2021',
    highlights: [
      {
        text: 'Built and maintained landing pages, including for Black Friday campaigns.',
      },
    ],
  },
];
