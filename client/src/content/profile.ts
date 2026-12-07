/**
 * Who I am, as the site presents it.
 * Kept in the repo (not fetched) so the hero never renders empty when an API is slow or down.
 */
export const profile = {
  name: 'Thayana',
  headline:
    'Interfaces React e React Native para operações que não podem parar: logística, saúde e varejo.',
  role: 'Desenvolvedora Front-end e Mobile',
  employer: 'Avanade',
  since: 2020,
  location: 'São Paulo, BR',
  avatarUrl: 'https://github.com/thayy29.png',
  links: {
    github: 'https://github.com/thayy29',
    linkedin: 'https://www.linkedin.com/in/thaysoares/',
  },
} as const;
