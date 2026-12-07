import type { UiCopy } from '../ui';

/**
 * English interface copy for /en: labels, buttons, statuses and accessible names.
 * Same shape as content/ui.ts, so TypeScript flags any missing string.
 */
export const uiEn: UiCopy = {
  nav: {
    label: 'Main',
    home: 'Back to top',
    theme: 'Toggle light and dark theme',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: { label: 'PT', href: '/', lang: 'pt-BR', title: 'Ler em português' },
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
    liveStatus: 'Live',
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
    spotifySuffix: 'on Spotify',
    productionTitle: 'Production',
    productionText: 'My own tracks, newest first.',
    listenSoundcloud: 'Listen on SoundCloud ↗',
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
};
