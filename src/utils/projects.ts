import type { SavedProject, OutlineData } from '../types/outline'
import { createDefaultOutline } from '../data/defaults'

const PROJECTS_KEY = 'outline-studio-projects-v2'
const ACTIVE_KEY = 'outline-studio-active-v2'

export function loadProjects(): SavedProject[] {
  try {
    const raw = localStorage.getItem(PROJECTS_KEY)
    return raw ? (JSON.parse(raw) as SavedProject[]) : []
  } catch {
    return []
  }
}

export function saveProjects(projects: SavedProject[]) {
  localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects))
}

export function getActiveProjectId(): string | null {
  return localStorage.getItem(ACTIVE_KEY)
}

export function setActiveProjectId(id: string) {
  localStorage.setItem(ACTIVE_KEY, id)
}

export function initProjects(): { projects: SavedProject[]; activeId: string } {
  let projects = loadProjects()
  if (projects.length === 0) {
    const defaultData = createDefaultOutline()
    const id = crypto.randomUUID()
    projects = [
      {
        id,
        name: 'Android Workshop 2026',
        data: defaultData,
        updatedAt: new Date().toISOString(),
      },
    ]
    saveProjects(projects)
    setActiveProjectId(id)
    return { projects, activeId: id }
  }
  const activeId = getActiveProjectId() ?? projects[0].id
  if (!projects.find((p) => p.id === activeId)) {
    setActiveProjectId(projects[0].id)
    return { projects, activeId: projects[0].id }
  }
  return { projects, activeId }
}

export function upsertProject(projects: SavedProject[], id: string, name: string, data: OutlineData): SavedProject[] {
  const now = new Date().toISOString()
  const existing = projects.findIndex((p) => p.id === id)
  const entry: SavedProject = { id, name, data, updatedAt: now }
  if (existing >= 0) {
    const next = [...projects]
    next[existing] = entry
    return next
  }
  return [...projects, entry]
}
