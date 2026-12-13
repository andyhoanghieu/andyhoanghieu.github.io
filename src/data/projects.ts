import { PROJECTS as ANDY_PROJECTS, type ProjectArticleBlock } from './andy-projects';

export type { ProjectArticleBlock };

export interface ProjectGalleryItem {
  type: 'image' | 'video' | 'vimeo';
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface Project {
  index: number;
  slug: string;
  title: string;
  category: string;
  summary: string;
  about: string;
  roleLabels: string[];
  roleValues: string[];
  launch: string;
  launchFull: string;
  recognition: string[];
  colors: [string, string, string];
  liveUrl: string;
  buttonLabel: string;
  coverImage: string;
  gallery: ProjectGalleryItem[];
  articleBlocks?: ProjectArticleBlock[];
  nextSlug: string;
  nextProjectTitle: string;
}

const COLOR_PALETTES: [string, string, string][] = [
  ['rgb(116, 48, 247)', 'rgb(17, 17, 17)', 'rgb(245, 242, 255)'],
  ['rgb(0, 192, 71)', 'rgb(23, 23, 23)', 'rgb(236, 236, 236)'],
  ['rgb(255, 73, 73)', 'rgb(24, 24, 24)', 'rgb(254, 254, 232)'],
  ['rgb(31, 111, 235)', 'rgb(17, 17, 17)', 'rgb(247, 247, 247)'],
  ['rgb(239, 206, 3)', 'rgb(17, 17, 17)', 'rgb(236, 236, 236)']
];

const CATEGORY_MAP: Record<string, string> = {
  'jprep-onesource': 'EdTech / SaaS',
  'tadt-smarthome': 'IoT / Mobile App',
  'meey-finance': 'Fintech / Web App',
  'hitachi-ecospace': 'Enterprise / Web',
  'sonthanh-logistic-desigsystem': 'Design System',
  'meey-land': 'PropTech / Platform',
  'eduplax-quiz': 'EdTech / Gamification',
  'meey-map': 'GIS / Web App',
  'meey-atlas': 'PropTech / GIS',
  'sonthanh-logistic-vts': 'Logistics / Web App',
  'sonthanh-logistic-kho': 'Logistics / WMS',
  'lotte-mall-parking': 'Smart Parking / Mobile',
  seland: 'Real Estate / Web',
  'eduplax-website': 'EdTech / Website',
  'sonic-car-rental': 'Mobility / Dispatch',
  'me-group-japan': 'Corporate / Web',
  'jprep-ims': 'EdTech / Operations',
  cadena: 'B2B SaaS / Sales CRM'
};

export const PROJECTS: Project[] = ANDY_PROJECTS.map((item, idx) => {
  const nextItem = ANDY_PROJECTS[(idx + 1) % ANDY_PROJECTS.length];
  const blockImages: ProjectGalleryItem[] = (item.articleBlocks ?? [])
    .filter((b): b is Extract<ProjectArticleBlock, { type: 'img' }> => b.type === 'img')
    .map((b, imgIdx) => ({
      type: 'image',
      src: b.src,
      width: b.width || 1600,
      height: b.height || 1000,
      alt: b.alt || `${item.title} visual ${imgIdx + 1}`
    }));

  const gallery: ProjectGalleryItem[] =
    blockImages.length > 0
      ? [
          {
            type: 'image',
            src: item.imageUrl,
            width: 1600,
            height: 1200,
            alt: `${item.title} cover`
          },
          ...blockImages
        ]
      : [
          {
            type: 'image',
            src: item.imageUrl,
            width: 1600,
            height: 1200,
            alt: `${item.title} cover`
          }
        ];

  return {
    index: idx + 1,
    slug: item.slug,
    title: item.title.toUpperCase(),
    category: CATEGORY_MAP[item.slug] ?? 'UI/UX Design',
    summary: item.description,
    about: item.overview || item.description,
    roleLabels: [item.client ? 'Client' : 'Team', 'Role'],
    roleValues: [item.client || 'Confidential', item.role || 'UI/UX Designer'],
    launch: item.startDate || '2024',
    launchFull: item.startDate || '2024',
    recognition: [],
    colors: COLOR_PALETTES[idx % COLOR_PALETTES.length],
    liveUrl: '',
    buttonLabel: 'Visit site',
    coverImage: item.imageUrl,
    gallery,
    articleBlocks: item.articleBlocks,
    nextSlug: nextItem.slug,
    nextProjectTitle: nextItem.title.toUpperCase()
  };
});

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
