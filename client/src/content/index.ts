import { profile as profilePt } from './profile';
import { experience as experiencePt } from './experience';
import { projects as projectsPt } from './projects';
import { ui as uiPt } from './ui';
import { profileEn } from './en/profile';
import { experienceEn } from './en/experience';
import { projectsEn } from './en/projects';
import { uiEn } from './en/ui';

export type Locale = 'pt' | 'en';

/** Each language has its own page (/ and /en), so the locale is fixed for the whole visit */
export const locale: Locale =
  typeof window !== 'undefined' && window.location.pathname.startsWith('/en') ? 'en' : 'pt';

const content = {
  pt: { profile: profilePt, experience: experiencePt, projects: projectsPt, ui: uiPt },
  // Links, avatar and resume are the same in both languages
  en: { profile: { ...profilePt, ...profileEn }, experience: experienceEn, projects: projectsEn, ui: uiEn },
};

export const { profile, experience, projects, ui } = content[locale];
