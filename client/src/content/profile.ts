/**
 * Who I am, as the site presents it.
 * Kept in the repo (not fetched) so the hero never renders empty when an API is slow or down.
 */
export const profile = {
  name: 'Thayana',
  role: 'Frontend Developer · UI/UX · Creative Technologist',
  location: 'São Paulo, BR',
  avatarUrl: 'https://github.com/thayy29.png',
  links: {
    github: 'https://github.com/thayy29',
    linkedin: 'https://www.linkedin.com/in/thaysoares/',
  },
} as const;
