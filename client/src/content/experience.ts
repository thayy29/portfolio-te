export interface Highlight {
  /** Sector and platform only: client names stay out of the site */
  context?: string;
  text: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  summary?: string;
  highlights: Highlight[];
  stack?: string[];
}

/**
 * Work history, newest first.
 * Every line here must be something I actually delivered.
 */
export const experience: Experience[] = [
  {
    company: 'Avanade',
    role: 'Desenvolvedora Front-end e Mobile',
    period: '2021 — atual',
    summary:
      'Consultoria de tecnologia. Alocada em clientes de grande porte de saúde, ' +
      'varejo farmacêutico e logística, da manutenção de sistemas críticos a apps criados do zero.',
    highlights: [
      {
        context: 'Saúde · Web',
        text:
          'Jornada completa de agendamento de consultas, com calendário nas visões ' +
          'de médico e paciente e todas as etapas do fluxo.',
      },
      {
        context: 'Varejo farmacêutico · Mobile',
        text:
          'Localização do destino por latitude e longitude com a API do Google, resolvendo ' +
          'a dificuldade dos entregadores em encontrar o endereço de entrega.',
      },
      {
        context: 'Saúde · Mobile',
        text:
          'Fluxo completo de um app de saúde criado do zero, com componentes reutilizáveis ' +
          'baseados no design system e composição via children.',
      },
    ],
    stack: ['React', 'React Native', 'TypeScript', 'Storybook', 'Design System', 'Azure DevOps'],
  },
  {
    company: 'Vitrio',
    role: 'Desenvolvedora Front-end Júnior',
    period: '2019 — 2021',
    highlights: [
      {
        text: 'Criação e manutenção de landing pages, inclusive durante as campanhas de Black Friday.',
      },
    ],
  },
];
