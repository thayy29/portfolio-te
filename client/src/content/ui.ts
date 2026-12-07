/**
 * Interface copy: labels, buttons, statuses and accessible names.
 * The English version in en/ui.ts must keep the same shape.
 */
export const ui = {
  nav: {
    label: 'Principal',
    home: 'Voltar ao início',
    theme: 'Alternar tema claro e escuro',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    /** Link to the other language's page */
    language: { label: 'EN', href: '/en', lang: 'en', title: 'Read in English' },
    links: {
      experience: 'Experiência',
      projects: 'Projetos',
      about: 'Sobre',
      music: 'Música',
      contact: 'Contato',
    },
  },
  hero: {
    label: 'Dev // Front-end & Mobile',
    viewProjects: '▸ Ver Projetos',
    downloadResume: '↓ Baixar CV',
  },
  experience: {
    label: 'Experiência // Carreira',
    title: 'Experiência',
    stackLabel: 'Tecnologias',
  },
  projects: {
    label: 'Projetos // Seleção',
    title: 'Projetos',
    stackLabel: 'Tecnologias',
    /** Status value that gets the green "live" badge */
    liveStatus: 'No ar',
    live: 'Ver ao vivo ↗',
    code: 'Código ↗',
  },
  about: {
    label: 'Sobre // Bio',
    title: 'Sobre mim',
  },
  music: {
    label: 'Música // Som',
    title: 'Música',
    playlistsTitle: 'Playlists',
    playlistsText: 'O que eu escuto, do deep house ao jazz japonês. Escolha uma capa.',
    playlistsLoading: 'Carregando playlists...',
    playlistsError: 'Não foi possível carregar as playlists agora.',
    /** Accessible name of the Spotify player: "Playlist <name> no Spotify" */
    spotifySuffix: 'no Spotify',
    productionTitle: 'Produção',
    productionText: 'As faixas que eu produzo, das mais recentes às mais antigas.',
    listenSoundcloud: 'Ouvir no SoundCloud ↗',
    soundcloudTitle: 'Faixas de Thayana no SoundCloud',
  },
  contact: {
    label: 'Contato // Mensagem',
    headline: ['Quer conversar?', 'Minha caixa de entrada', 'está aberta.'],
    fields: {
      name: 'Seu nome',
      email: 'Seu e-mail',
      message: 'Sua mensagem',
    },
    submit: {
      idle: '▸ Enviar mensagem',
      sending: 'Enviando…',
      sent: '✓ Mensagem enviada',
      error: '▸ Tentar de novo',
    },
    sent: 'Recebi sua mensagem e respondo em breve.',
    errorPrefix: 'Não consegui enviar agora. Escreva direto para',
    mailSubject: 'Contato pelo portfólio',
    resume: 'CV (PDF) ↓',
  },
  footer: {
    madeWith: 'Feito com ♥',
  },
  globe: {
    label: 'Globo terrestre girando, com São Paulo em destaque',
  },
};

export type UiCopy = typeof ui;
