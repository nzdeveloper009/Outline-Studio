export type WorkshopCategory = string

export type TemplateId =
  | 'roadmap-classic'
  | 'modern-cards'
  | 'academic-clean'
  | 'timeline-pro'
  | 'magazine-bold'
  | 'corporate-pro'
  | 'compact-grid'

export type FontId =
  | 'inter'
  | 'outfit'
  | 'dm-sans'
  | 'roboto'
  | 'poppins'
  | 'source-serif'
  | 'noto-nastaliq'

export type PageSize = 'a4' | 'letter'
export type TextDirection = 'ltr' | 'rtl'

export interface ColorPalette {
  dark: string
  primary: string
  mid: string
  deep: string
  light: string
  muted: string
  lightText: string
}

export interface ResourceChip {
  id: string
  label: string
  url: string
}

export interface WeekModule {
  id: string
  number: number
  title: string
  label: string
  description: string
  bullets: string[]
  chips: ResourceChip[]
}

export interface CertificateTrack {
  id: string
  name: string
  weeksLabel: string
  levelCards: { title: string; after: string; description: string }[]
  weeks: WeekModule[]
  certificateTitle: string
  certificateDescription: string
}

export interface ResourceLink {
  id: string
  title: string
  url: string
}

export interface WhatsAppConfig {
  enabled: boolean
  groupTitle: string
  groupUrl: string
  qrImage: string | null
  autoGenerateQr: boolean
}

export interface InstructorInfo {
  enabled: boolean
  name: string
  email: string
  linkedin: string
}

export interface OutlineImages {
  logo: string | null
  profile: string | null
  certificateBadge: string | null
}

export interface OutlineData {
  category: WorkshopCategory
  templateId: TemplateId
  palette: ColorPalette
  fontId: FontId
  pageSize: PageSize
  textDirection: TextDirection
  title: string
  subtitle: string
  organization: string
  schedule: string
  eligibility: string
  intro: string
  tracks: CertificateTrack[]
  whatsapp: WhatsAppConfig
  resources: ResourceLink[]
  images: OutlineImages
  instructor: InstructorInfo
  footerOrg: string
}

export interface SavedProject {
  id: string
  name: string
  data: OutlineData
  updatedAt: string
}

export interface ModulePreset {
  id: string
  title: string
  label: string
  description: string
  bullets: string[]
  chips: { label: string; url: string }[]
}

export interface CategoryMeta {
  id: string
  name: string
  shortName: string
  description: string
  icon: string
  suggestedPalette: ColorPalette
  recommendedTemplates: TemplateId[]
  defaultTitle: string
  custom?: boolean
  presetSeed?: string
}

export interface TemplateMeta {
  id: TemplateId
  name: string
  description: string
  preview: string
  bestFor: WorkshopCategory[]
}

export interface FontMeta {
  id: FontId
  name: string
  family: string
  recommended?: boolean
  tag?: string
  rtl?: boolean
}

export interface UIState {
  printPreviewMode: boolean
  previewEditMode: boolean
}
