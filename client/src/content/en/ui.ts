/**
 * English interface copy for /en: labels, buttons, statuses and accessible names.
 * Mirrors the Portuguese strings that live in the components today.
 */
export const uiEn = {
  meta: {
    title: 'Thayana — Front-end and Mobile Developer',
    description:
      "Hi, I'm Thayana, a front-end and mobile developer. I've been building React and " +
      'React Native apps for healthcare, retail, and logistics since 2020.',
  },
  nav: {
    label: 'Main',
    home: 'Back to top',
    theme: 'Toggle light and dark theme',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    links: {
      experience: 'Experience',
      projects: 'Projects',
      about: 'About',
      music: 'Music',
      contact: 'Contact',
    },
  },
  hero: {
    label: 'Dev // Front-end & Mobile',
    viewProjects: '▸ View projects',
    downloadResume: '↓ Download resume',
  },
  experience: {
    label: 'Experience // Career',
    title: 'Experience',
    stackLabel: 'Technologies',
  },
  projects: {
    label: 'Projects // Selected work',
    title: 'Projects',
    stackLabel: 'Technologies',
    live: 'View live ↗',
    code: 'Code ↗',
  },
  about: {
    label: 'About // Bio',
    title: 'About me',
  },
  music: {
    label: 'Music // Sound',
    title: 'Music',
    playlistsTitle: 'Playlists',
    playlistsText: 'What I listen to, from deep house to Japanese jazz. Pick a cover.',
    playlistsLoading: 'Loading playlists...',
    playlistsError: "Couldn't load the playlists right now.",
    productionTitle: 'Production',
    productionText: 'My own tracks, newest first.',
    soundcloudTitle: "Thayana's tracks on SoundCloud",
  },
  contact: {
    label: 'Contact // Message',
    headline: ['Want to talk?', 'My inbox', 'is open.'],
    fields: {
      name: 'Your name',
      email: 'Your email',
      message: 'Your message',
    },
    submit: {
      idle: '▸ Send message',
      sending: 'Sending…',
      sent: '✓ Message sent',
      error: '▸ Try again',
    },
    sent: "Got your message. I'll get back to you soon.",
    errorPrefix: 'Something went wrong. Email me directly at',
    mailSubject: 'Contact from portfolio',
    resume: 'Resume (PDF) ↓',
  },
  footer: {
    madeWith: 'Made with ♥',
  },
  globe: {
    label: 'Spinning globe with São Paulo highlighted',
  },
} as const;
