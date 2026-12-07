/**
 * English version of projects.ts, served at /en.
 * Every claim here must match what the repository actually does.
 */
export type ProjectStatusEn = 'Live' | 'In development';

export const projectsEn = [
  {
    slug: 'portfolio',
    name: 'Portfolio',
    summary:
      'This site. A custom design system inspired by Teenage Engineering hardware, Canvas ' +
      'animations, and a caching Node.js proxy for the GitHub, SoundCloud, and Spotify APIs.',
    stack: ['React', 'TypeScript', 'Vite', 'Node.js', 'Express'],
    status: 'Live' as ProjectStatusEn,
    repoUrl: 'https://github.com/thayy29/portfolio-te',
    liveUrl: 'https://thayanaclasso.vercel.app/en',
  },
  {
    slug: 'api-receitas',
    name: 'Recipe API',
    summary:
      'Node.js REST API with Zod schema validation and interactive docs generated from ' +
      'those schemas (Swagger + Scalar). Runs locally with Postgres and Redis in Docker.',
    stack: ['Node.js', 'TypeScript', 'Fastify', 'Zod', 'Docker'],
    status: 'In development' as ProjectStatusEn,
    repoUrl: 'https://github.com/thayy29/api-recipe',
  },
  {
    slug: 'rumo',
    name: 'Rumo',
    summary:
      'Mobile app that helps electronic music producers finish their tracks. ' +
      'Planned before any code, with a PRD, architecture, and design docs.',
    stack: ['React Native', 'Expo', 'TypeScript', 'SQLite'],
    status: 'In development' as ProjectStatusEn,
    repoUrl: 'https://github.com/thayy29/app-rumo',
  },
];
