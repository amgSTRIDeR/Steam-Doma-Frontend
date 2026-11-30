import type { IconName } from '../../components/Icon/Icon';
import alekseiPhoto from '../../assets/images/aleksei.png';
import nataliyaPhoto from '../../assets/images/nataliya.png';

export interface ListItemPoint {
  icon: IconName;
  text: string;
}

export interface ListItemData {
  id: string;
  title: string;
  text?: string;
  icon?: IconName;
  image?: string;
  points?: ListItemPoint[];
}

export const GOALS_DATA: ListItemData[] = [
  {
    id: 'fullstack',
    icon: 'icon-skill-tree',
    title: 'about.goalHeading1',
    text: 'about.goalDescription1',
  },
  {
    id: 'teamwork',
    icon: 'icon-crossed-swords',
    title: 'about.goalHeading2',
    text: 'about.goalDescription2',
  },
  {
    id: 'lifecycle',
    icon: 'icon-quest-route',
    title: 'about.goalHeading3',
    text: 'about.goalDescription3',
  },
];

export const TEAM_DATA: ListItemData[] = [
  {
    id: 'aleksei',
    image: alekseiPhoto,
    title: 'about.teamHeading1',
    text: 'about.teamRole1',
    points: [
      { icon: 'icon-sword', text: 'about.teamPoints1.backend' },
      { icon: 'icon-crosshair', text: 'about.teamPoints1.api' },
      { icon: 'icon-chest', text: 'about.teamPoints1.database' },
      { icon: 'icon-gamepad', text: 'about.teamPoints1.react' },
      { icon: 'icon-map', text: 'about.teamPoints1.filters' },
      { icon: 'icon-shield', text: 'about.teamPoints1.devops' },
    ],
  },
  {
    id: 'nataliya',
    image: nataliyaPhoto,
    title: 'about.teamHeading2',
    text: 'about.teamRole2',
    points: [
      { icon: 'icon-puzzle', text: 'about.teamPoints2.components' },
      { icon: 'icon-game-type', text: 'about.teamPoints2.responsive' },
      { icon: 'icon-joystick', text: 'about.teamPoints2.routing' },
      { icon: 'icon-scroll', text: 'about.teamPoints2.i18n' },
      { icon: 'icon-potion', text: 'about.teamPoints2.theme' },
      { icon: 'icon-crown', text: 'about.teamPoints2.design' },
    ],
  },
];

export interface TechBadge {
  label: string;
  color: string;
  icon: IconName;
}

export const TECH_STACK_DATA: TechBadge[] = [
  { label: 'React', color: '#4CADD0', icon: 'icon-react' },
  { label: 'TypeScript', color: '#3178C6', icon: 'icon-ts' },
  { label: 'SCSS', color: '#CC6699', icon: 'icon-scss' },
  { label: 'Apollo Client', color: '#311C87', icon: 'icon-rocket' },
  { label: 'Vitest', color: '#6E9F18', icon: 'icon-check-circle' },
  { label: 'Python', color: '#3776AB', icon: 'icon-python' },
  { label: 'FastAPI', color: '#009688', icon: 'icon-bolt' },
  { label: 'GraphQL', color: '#E10098', icon: 'icon-graphql' },
  { label: 'MongoDB', color: '#47A248', icon: 'icon-leaf' },
  { label: 'Azure DocumentDB', color: '#0078D4', icon: 'icon-database' },
  { label: 'Docker', color: '#2496ED', icon: 'icon-container' },
  { label: 'Azure Container Registry', color: '#0078D4', icon: 'icon-container' },
  { label: 'Azure Static Web Apps', color: '#0078D4', icon: 'icon-cloud' },
  { label: 'Azure Container Apps', color: '#0078D4', icon: 'icon-cloud' },
  { label: 'GitHub Actions', color: '#2088FF', icon: 'icon-workflow' },
  { label: 'Cloudflare', color: '#F38020', icon: 'icon-globe' },
];

export type FooterSectionId = 'edu' | 'globe' | 'shield-check' | 'database' | 'info' | 'mail';

export interface FooterLink {
  labelKey: string;
  url: string;
  isExternal?: boolean;
}

export interface FooterSection {
  id: FooterSectionId;
  hasDescription?: boolean;
  links: FooterLink[];
}

export const FOOTER_SECTIONS: FooterSection[] = [
  {
    id: 'edu',
    hasDescription: true,
    links: [
      {
        labelKey: 'RS School',
        url: 'https://rs.school/',
        isExternal: true,
      },
    ],
  },
  {
    id: 'globe',
    links: [
      {
        labelKey: 'footer.globeFrontend',
        url: 'https://github.com/amgSTRIDeR/Steam-Doma-Frontend',
        isExternal: true,
      },
      {
        labelKey: 'footer.globeBackend',
        url: 'https://github.com/amgSTRIDeR/Steam-Doma-Backend',
        isExternal: true,
      },
    ],
  },
  {
    id: 'shield-check',
    hasDescription: true,
    links: [
      {
        labelKey: 'footer.shieldCheckLink',
        url: '/privacy-policy',
        isExternal: false,
      },
    ],
  },
  {
    id: 'database',
    hasDescription: true,
    links: [
      {
        labelKey: 'Steam Dataset 2025',
        url: 'https://github.com/vintagedon/steam-dataset-2025',
        isExternal: true,
      },
      {
        labelKey: 'Donald Fountain (VintageDon)',
        url: 'https://github.com/vintagedon',
        isExternal: true,
      },
      {
        labelKey: 'Creative Commons Attribution 4.0 International (CC BY 4.0)',
        url: 'https://creativecommons.org/licenses/by/4.0/',
        isExternal: true,
      },
    ],
  },
  {
    id: 'info',
    hasDescription: true,
    links: [],
  },
  {
    id: 'mail',
    links: [
      {
        labelKey: 'alex.ovchinnikov.dev@gmail.com',
        url: 'mailto:alex.ovchinnikov.dev@gmail.com',
        isExternal: true,
      },
    ],
  },
];
