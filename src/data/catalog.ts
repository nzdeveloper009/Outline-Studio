import type { CategoryMeta, ColorPalette, FontMeta, TemplateMeta } from '../types/outline'
import { loadCustomCategories } from '../utils/customCategories'
import { generateCategoryFromName } from '../utils/categoryGenerator'

export const BUILT_IN_CATEGORIES: CategoryMeta[] = [
  {
    id: 'mobile',
    name: 'Mobile Development',
    shortName: 'Mobile',
    description: 'Android, iOS, Flutter, cross-platform apps',
    icon: '📱',
    suggestedPalette: {
      dark: '#073A2D',
      primary: '#3DDB84',
      mid: '#1EA86B',
      deep: '#0A5B3F',
      light: '#E8F7EF',
      muted: '#5A6B63',
      lightText: '#C9E8D8',
    },
    recommendedTemplates: ['roadmap-classic', 'timeline-pro'],
    defaultTitle: 'Android App Development',
  },
  {
    id: 'cybersecurity',
    name: 'Cyber Security',
    shortName: 'Security',
    description: 'Ethical hacking, network security, forensics',
    icon: '🛡️',
    suggestedPalette: {
      dark: '#1A0A0A',
      primary: '#EF4444',
      mid: '#DC2626',
      deep: '#991B1B',
      light: '#FEF2F2',
      muted: '#6B5B5B',
      lightText: '#FECACA',
    },
    recommendedTemplates: ['modern-cards', 'roadmap-classic'],
    defaultTitle: 'Cyber Security Workshop',
  },
  {
    id: 'ai',
    name: 'Artificial Intelligence (AI)',
    shortName: 'AI / ML',
    description: 'Machine learning, deep learning, LLMs, data science',
    icon: '🧠',
    suggestedPalette: {
      dark: '#1E1033',
      primary: '#A855F7',
      mid: '#9333EA',
      deep: '#6B21A8',
      light: '#F3E8FF',
      muted: '#6B5B7B',
      lightText: '#E9D5FF',
    },
    recommendedTemplates: ['modern-cards', 'magazine-bold', 'timeline-pro'],
    defaultTitle: 'Artificial Intelligence Workshop',
  },
  {
    id: 'devops',
    name: 'DevOps',
    shortName: 'DevOps',
    description: 'CI/CD, Docker, Kubernetes, cloud infrastructure',
    icon: '⚙️',
    suggestedPalette: {
      dark: '#0F172A',
      primary: '#14B8A6',
      mid: '#0D9488',
      deep: '#115E59',
      light: '#F0FDFA',
      muted: '#64748B',
      lightText: '#99F6E4',
    },
    recommendedTemplates: ['timeline-pro', 'roadmap-classic'],
    defaultTitle: 'DevOps Engineering Workshop',
  },
  {
    id: 'automation',
    name: 'Automation',
    shortName: 'Automation',
    description: 'RPA, scripting, workflow automation, testing',
    icon: '🤖',
    suggestedPalette: {
      dark: '#1C1917',
      primary: '#F59E0B',
      mid: '#D97706',
      deep: '#92400E',
      light: '#FFFBEB',
      muted: '#78716C',
      lightText: '#FDE68A',
    },
    recommendedTemplates: ['modern-cards', 'academic-clean'],
    defaultTitle: 'Automation & RPA Workshop',
  },
  {
    id: 'web',
    name: 'Web Development (MERN)',
    shortName: 'MERN',
    description: 'MongoDB, Express, React, Node.js full-stack',
    icon: '🌐',
    suggestedPalette: {
      dark: '#0C1929',
      primary: '#3B82F6',
      mid: '#2563EB',
      deep: '#1D4ED8',
      light: '#EFF6FF',
      muted: '#64748B',
      lightText: '#BFDBFE',
    },
    recommendedTemplates: ['roadmap-classic', 'modern-cards'],
    defaultTitle: 'Full-Stack Web Development (MERN)',
  },
]

/** @deprecated use BUILT_IN_CATEGORIES or getAllCategories */
export const CATEGORIES = BUILT_IN_CATEGORIES

let customCategoriesCache: CategoryMeta[] = loadCustomCategories()

export function setCustomCategoriesCache(categories: CategoryMeta[]) {
  customCategoriesCache = categories.filter((c) => c.custom)
}

export function getCustomCategoriesCache(): CategoryMeta[] {
  return customCategoriesCache
}

export function getAllCategories(): CategoryMeta[] {
  return [...BUILT_IN_CATEGORIES, ...customCategoriesCache]
}

export function getCategoryMeta(id: string): CategoryMeta {
  const found = getAllCategories().find((c) => c.id === id)
  if (found) return found
  if (id.startsWith('custom-')) {
    const name = id
      .replace(/^custom-/, '')
      .replace(/-\d+$/, '')
      .replace(/-/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase())
    return { ...generateCategoryFromName(name), id }
  }
  return BUILT_IN_CATEGORIES[0]
}

export const PRESET_PALETTES: { name: string; palette: ColorPalette }[] = [
  { name: 'Forest Green', palette: BUILT_IN_CATEGORIES[0].suggestedPalette },
  { name: 'Crimson Shield', palette: BUILT_IN_CATEGORIES[1].suggestedPalette },
  { name: 'Neural Purple', palette: BUILT_IN_CATEGORIES[2].suggestedPalette },
  { name: 'Teal Ops', palette: BUILT_IN_CATEGORIES[3].suggestedPalette },
  { name: 'Amber Bot', palette: BUILT_IN_CATEGORIES[4].suggestedPalette },
  { name: 'Ocean Blue', palette: BUILT_IN_CATEGORIES[5].suggestedPalette },
  {
    name: 'Midnight Gold',
    palette: {
      dark: '#18181B',
      primary: '#EAB308',
      mid: '#CA8A04',
      deep: '#854D0E',
      light: '#FEFCE8',
      muted: '#71717A',
      lightText: '#FEF08A',
    },
  },
  {
    name: 'Rose Slate',
    palette: {
      dark: '#1E1B2E',
      primary: '#F472B6',
      mid: '#EC4899',
      deep: '#BE185D',
      light: '#FDF2F8',
      muted: '#6B7280',
      lightText: '#FBCFE8',
    },
  },
]

export const TEMPLATES: TemplateMeta[] = [
  {
    id: 'roadmap-classic',
    name: 'Roadmap Classic',
    description: 'Dark header, certificate tracks, week modules — like your Android PDF',
    preview: 'roadmap',
    bestFor: ['mobile', 'web', 'devops'],
  },
  {
    id: 'modern-cards',
    name: 'Modern Cards',
    description: 'Card-based layout with bold typography and soft shadows',
    preview: 'cards',
    bestFor: ['ai', 'cybersecurity', 'automation'],
  },
  {
    id: 'academic-clean',
    name: 'Academic Clean',
    description: 'University-style formal outline with serif headings',
    preview: 'academic',
    bestFor: ['automation', 'web', 'cybersecurity'],
  },
  {
    id: 'timeline-pro',
    name: 'Timeline Pro',
    description: 'Vertical timeline with milestone markers and progress flow',
    preview: 'timeline',
    bestFor: ['devops', 'ai', 'mobile'],
  },
  {
    id: 'magazine-bold',
    name: 'Magazine Bold',
    description: 'Large hero typography, editorial feel, two-column module spread',
    preview: 'magazine',
    bestFor: ['ai', 'cybersecurity', 'web'],
  },
  {
    id: 'corporate-pro',
    name: 'Corporate Pro',
    description: 'Left accent sidebar, professional training brochure layout',
    preview: 'corporate',
    bestFor: ['devops', 'automation', 'cybersecurity'],
  },
  {
    id: 'compact-grid',
    name: 'Compact Grid',
    description: 'Dense 3-column grid — fits more modules per page',
    preview: 'compact',
    bestFor: ['mobile', 'web', 'automation'],
  },
]

export const FONTS: FontMeta[] = [
  { id: 'inter', name: 'Inter', family: 'Inter, system-ui, sans-serif', recommended: true, tag: 'Recommended' },
  { id: 'outfit', name: 'Outfit', family: 'Outfit, system-ui, sans-serif', recommended: true, tag: 'Modern' },
  { id: 'dm-sans', name: 'DM Sans', family: 'DM Sans, system-ui, sans-serif', tag: 'Clean' },
  { id: 'roboto', name: 'Roboto', family: 'Roboto, system-ui, sans-serif', tag: 'Google' },
  { id: 'poppins', name: 'Poppins', family: 'Poppins, system-ui, sans-serif', tag: 'Friendly' },
  { id: 'source-serif', name: 'Source Serif', family: '"Source Serif 4", Georgia, serif', tag: 'Academic' },
  { id: 'noto-nastaliq', name: 'Noto Nastaliq Urdu', family: '"Noto Nastaliq Urdu", serif', tag: 'Urdu RTL', rtl: true },
]

export function getCategory(id: string) {
  return getCategoryMeta(id)
}

export function getTemplate(id: string) {
  return TEMPLATES.find((t) => t.id === id) ?? TEMPLATES[0]
}
