export interface Project {
  slug: string;
  name: string;
  summary: string;
  stack: string[];
  /** Shown in the badge; ui.projects.liveStatus gets the live style */
  status: string;
  repoUrl: string;
  liveUrl?: string;
}

/**
 * Hand-picked projects, in display order.
 * Every claim here must match what the repository actually does.
 */
export const projects: Project[] = [
  {
    slug: 'portfolio',
    name: 'Portfólio',
    summary:
      'Este site. Design system próprio inspirado no hardware da Teenage Engineering, ' +
      'animações em Canvas e um proxy Node.js com cache para as APIs do GitHub, SoundCloud e Spotify.',
    stack: ['React', 'TypeScript', 'Vite', 'Node.js', 'Express'],
    status: 'No ar',
    repoUrl: 'https://github.com/thayy29/portfolio-te',
    liveUrl: 'https://thayanaclasso.vercel.app',
  },
  {
    slug: 'api-receitas',
    name: 'API de Receitas',
    summary:
      'API REST em Node.js com validação por schemas Zod e documentação interativa gerada ' +
      'a partir deles (Swagger + Scalar). Ambiente local com Postgres e Redis em Docker.',
    stack: ['Node.js', 'TypeScript', 'Fastify', 'Zod', 'Docker'],
    status: 'Em desenvolvimento',
    repoUrl: 'https://github.com/thayy29/api-recipe',
  },
  {
    slug: 'rumo',
    name: 'Rumo',
    summary:
      'App mobile para produtores de música eletrônica finalizarem suas tracks, ' +
      'com planejamento documentado: PRD, arquitetura e design.',
    stack: ['React Native', 'Expo', 'TypeScript', 'SQLite'],
    status: 'Em desenvolvimento',
    repoUrl: 'https://github.com/thayy29/app-rumo',
  },
];
