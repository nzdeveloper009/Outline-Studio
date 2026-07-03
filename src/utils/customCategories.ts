import type { CategoryMeta } from '../types/outline'

const STORAGE_KEY = 'outline-studio-custom-categories-v1'

export function loadCustomCategories(): CategoryMeta[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as CategoryMeta[]
    return Array.isArray(parsed) ? parsed.filter((c) => c.custom && c.id) : []
  } catch {
    return []
  }
}

export function saveCustomCategories(categories: CategoryMeta[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(categories.filter((c) => c.custom)))
}
