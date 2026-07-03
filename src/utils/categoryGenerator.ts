import type { CategoryMeta, ModulePreset, TemplateId } from '../types/outline'
import { TEMPLATES } from '../data/catalog'
import { generatePaletteFromHue } from './colorUtils'

const FALLBACK_ICONS = ['💡', '🎯', '🚀', '📊', '🔬', '🎓', '⚡', '🧩', '🛠️', '📚', '🌟', '🔧']

const DOMAIN_RULES: {
  test: RegExp
  icon: string
  hue: number
  templates: TemplateId[]
  description: string
  presetSeed: string
}[] = [
  {
    test: /mobile|android|ios|flutter|swift|kotlin|app dev/i,
    icon: '📱',
    hue: 145,
    templates: ['roadmap-classic', 'timeline-pro'],
    description: 'Mobile apps, native & cross-platform development',
    presetSeed: 'mobile',
  },
  {
    test: /cyber|security|hack|forensic|pentest|infosec/i,
    icon: '🛡️',
    hue: 0,
    templates: ['modern-cards', 'roadmap-classic'],
    description: 'Security, ethical hacking & digital forensics',
    presetSeed: 'cybersecurity',
  },
  {
    test: /\bai\b|machine learning|ml\b|deep learning|llm|data science|neural/i,
    icon: '🧠',
    hue: 275,
    templates: ['modern-cards', 'magazine-bold', 'timeline-pro'],
    description: 'AI, machine learning & intelligent systems',
    presetSeed: 'ai',
  },
  {
    test: /devops|docker|kubernetes|k8s|ci\/?cd|cloud infra|terraform/i,
    icon: '⚙️',
    hue: 175,
    templates: ['timeline-pro', 'corporate-pro'],
    description: 'CI/CD, containers, cloud & infrastructure',
    presetSeed: 'devops',
  },
  {
    test: /automation|rpa|selenium|testing|qa\b|workflow/i,
    icon: '🤖',
    hue: 38,
    templates: ['modern-cards', 'academic-clean'],
    description: 'Automation, scripting & quality engineering',
    presetSeed: 'automation',
  },
  {
    test: /web|mern|react|node|frontend|backend|full.?stack|javascript/i,
    icon: '🌐',
    hue: 217,
    templates: ['roadmap-classic', 'modern-cards'],
    description: 'Web development & full-stack engineering',
    presetSeed: 'web',
  },
  {
    test: /blockchain|crypto|web3|solidity|smart contract/i,
    icon: '⛓️',
    hue: 260,
    templates: ['modern-cards', 'timeline-pro'],
    description: 'Blockchain, Web3 & decentralized apps',
    presetSeed: 'web',
  },
  {
    test: /game|unity|unreal|gamedev/i,
    icon: '🎮',
    hue: 320,
    templates: ['magazine-bold', 'timeline-pro'],
    description: 'Game design & interactive development',
    presetSeed: 'mobile',
  },
  {
    test: /design|ui|ux|figma|graphic/i,
    icon: '🎨',
    hue: 330,
    templates: ['magazine-bold', 'modern-cards'],
    description: 'UI/UX, visual design & creative tools',
    presetSeed: 'web',
  },
  {
    test: /database|sql|data engineer|analytics|bi\b/i,
    icon: '📊',
    hue: 200,
    templates: ['corporate-pro', 'academic-clean'],
    description: 'Databases, analytics & data engineering',
    presetSeed: 'ai',
  },
  {
    test: /iot|embedded|arduino|raspberry|hardware/i,
    icon: '🔌',
    hue: 25,
    templates: ['roadmap-classic', 'compact-grid'],
    description: 'IoT, embedded systems & hardware projects',
    presetSeed: 'automation',
  },
  {
    test: /cloud|aws|azure|gcp|serverless/i,
    icon: '☁️',
    hue: 195,
    templates: ['corporate-pro', 'timeline-pro'],
    description: 'Cloud platforms & scalable architecture',
    presetSeed: 'devops',
  },
]

function hashString(input: string): number {
  let h = 0
  for (let i = 0; i < input.length; i++) h = (Math.imul(31, h) + input.charCodeAt(i)) | 0
  return Math.abs(h)
}

export function slugifyCategoryName(name: string): string {
  const slug = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 48)
  return slug ? `custom-${slug}` : `custom-${hashString(name)}`
}

function shortNameFrom(fullName: string): string {
  const words = fullName.trim().split(/\s+/).filter(Boolean)
  if (words.length <= 2) return fullName.trim().slice(0, 18)
  return words
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() + w.slice(1))
    .join(' ')
    .slice(0, 18)
}

function pickTemplates(h: number): TemplateId[] {
  const ids = TEMPLATES.map((t) => t.id)
  const a = ids[h % ids.length]
  const b = ids[(h + 3) % ids.length]
  return a === b ? [a, ids[(h + 1) % ids.length]] : [a, b]
}

function matchDomain(name: string) {
  return DOMAIN_RULES.find((rule) => rule.test.test(name))
}

export function generateCategoryFromName(name: string, existingIds: string[] = []): CategoryMeta {
  const trimmed = name.trim()
  const lower = trimmed.toLowerCase()
  const domain = matchDomain(trimmed)
  const h = hashString(lower)

  let id = slugifyCategoryName(trimmed)
  if (existingIds.includes(id)) id = `${id}-${h % 9999}`

  const hue = domain?.hue ?? h % 360
  const icon = domain?.icon ?? FALLBACK_ICONS[h % FALLBACK_ICONS.length]
  const templates = domain?.templates ?? pickTemplates(h)

  return {
    id,
    name: trimmed,
    shortName: shortNameFrom(trimmed),
    description: domain?.description ?? `Hands-on ${trimmed} skills, projects & certificates`,
    icon,
    suggestedPalette: generatePaletteFromHue(hue),
    recommendedTemplates: templates,
    defaultTitle: trimmed.includes('Workshop') ? trimmed : `${trimmed} Workshop`,
    custom: true,
    presetSeed: domain?.presetSeed,
  }
}

/** Generic module presets when no built-in library matches */
export function generateModulePresetsForCategory(cat: CategoryMeta): ModulePreset[] {
  const topic = cat.shortName || cat.name
  const slug = topic.toLowerCase().replace(/\s+/g, '-')
  return [
    {
      id: `${slug}-intro`,
      title: `${topic} Foundations`,
      label: 'WEEK 1 · FOUNDATIONS',
      description: `Core concepts, tools, and environment setup for ${cat.name}.`,
      bullets: ['Workshop goals & learning outcomes', 'Tooling & environment setup', 'Key terminology & concepts', 'First hands-on exercise'],
      chips: [{ label: `${topic} Getting Started`, url: 'https://developer.mozilla.org/en-US/docs/Learn' }],
    },
    {
      id: `${slug}-core`,
      title: `${topic} Core Skills`,
      label: 'WEEK 4 · CORE',
      description: `Build practical ${topic.toLowerCase()} skills through guided labs.`,
      bullets: ['Guided lab walkthrough', 'Best practices & patterns', 'Debugging & troubleshooting', 'Peer review session'],
      chips: [{ label: 'Documentation', url: 'https://www.w3schools.com/' }],
    },
    {
      id: `${slug}-project`,
      title: `${topic} Mini Project`,
      label: 'WEEK 8 · PROJECT',
      description: `Apply ${topic.toLowerCase()} skills in a structured team project.`,
      bullets: ['Project brief & requirements', 'Architecture & planning', 'Implementation sprint', 'Demo & feedback'],
      chips: [{ label: 'Project Guide', url: 'https://github.com/' }],
    },
    {
      id: `${slug}-capstone`,
      title: `${topic} Capstone`,
      label: 'WEEK 12 · CAPSTONE',
      description: `Finalize and present your ${cat.name} capstone work.`,
      bullets: ['Polish & documentation', 'Testing & quality checks', 'Presentation skills', 'Certificate assessment'],
      chips: [{ label: 'Presentation Tips', url: 'https://www.ted.com/playlists/574/how_to_make_a_great_presentation' }],
    },
  ]
}
