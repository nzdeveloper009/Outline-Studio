import {
  createContext,
  useContext,
  useRef,
  useCallback,
  useState,
  useEffect,
  useMemo,
  type ReactNode,
} from 'react'
import { v4 as uuid } from 'uuid'
import type {
  OutlineData,
  WeekModule,
  ResourceChip,
  CertificateTrack,
  SavedProject,
  UIState,
  ModulePreset,
  CategoryMeta,
} from '../types/outline'
import { createDefaultOutline, createCategorySample } from '../data/defaults'
import { setCustomCategoriesCache } from '../data/catalog'
import { loadCustomCategories, saveCustomCategories } from '../utils/customCategories'
import { generateCategoryFromName } from '../utils/categoryGenerator'
import {
  initProjects,
  saveProjects,
  setActiveProjectId,
  upsertProject,
} from '../utils/projects'
import { migrateOutline, cloneWeek, cloneTrack, createEmptyTrack, renumberAllWeeks } from '../utils/outlineHelpers'
import { generateQrDataUrl } from '../utils/qr'
import { decodeShareUrl } from '../utils/share'

const MAX_HISTORY = 50

interface OutlineContextValue {
  data: OutlineData
  projectName: string
  projects: SavedProject[]
  activeProjectId: string
  ui: UIState
  canUndo: boolean
  canRedo: boolean
  update: (patch: Partial<OutlineData>) => void
  replaceData: (data: OutlineData) => void
  setCategory: (category: OutlineData['category']) => void
  reset: () => void
  undo: () => void
  redo: () => void
  setUi: (patch: Partial<UIState>) => void
  saveProject: (name?: string) => void
  loadProject: (id: string) => void
  createProject: (name: string) => void
  deleteProject: (id: string) => void
  renameProject: (name: string) => void
  updateTrack: (trackId: string, patch: Partial<CertificateTrack>) => void
  addTrack: () => void
  removeTrack: (trackId: string) => void
  duplicateTrack: (trackId: string) => void
  setTrackCount: (count: number) => void
  reorderWeeks: (trackId: string, weeks: WeekModule[]) => void
  reorderAllWeeksInTrack: (trackId: string, fromIndex: number, toIndex: number) => void
  addWeek: (trackId: string) => void
  removeWeek: (trackId: string, weekId: string) => void
  duplicateWeek: (trackId: string, weekId: string) => void
  insertPresetWeek: (trackId: string, preset: ModulePreset) => void
  updateWeek: (trackId: string, weekId: string, patch: Partial<WeekModule>) => void
  addBullet: (trackId: string, weekId: string) => void
  removeBullet: (trackId: string, weekId: string, index: number) => void
  updateBullet: (trackId: string, weekId: string, index: number, value: string) => void
  addChip: (trackId: string, weekId: string) => void
  removeChip: (trackId: string, weekId: string, chipId: string) => void
  updateChip: (trackId: string, weekId: string, chipId: string, patch: Partial<ResourceChip>) => void
  reorderResources: (resources: OutlineData['resources']) => void
  reorderGlobalWeeks: (orderedWeekIds: string[]) => void
  refreshWhatsAppQr: () => Promise<void>
  customCategories: CategoryMeta[]
  addCustomCategory: (name: string) => void
  removeCustomCategory: (id: string) => void
}

const OutlineContext = createContext<OutlineContextValue | null>(null)

export function OutlineProvider({ children }: { children: ReactNode }) {
  const skipHistory = useRef(false)
  const qrTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const initial = initProjects()
  const [projects, setProjectsState] = useState<SavedProject[]>(initial.projects)
  const [activeProjectId, setActiveId] = useState(initial.activeId)
  const activeProject = projects.find((p) => p.id === activeProjectId) ?? projects[0]

  const initialData = migrateOutline(activeProject.data)
  const historyRef = useRef<{ past: OutlineData[]; index: number }>({
    past: [initialData],
    index: 0,
  })

  const [data, setDataRaw] = useState<OutlineData>(initialData)
  const [projectName, setProjectName] = useState(activeProject.name)
  const [historyTick, setHistoryTick] = useState(0)
  const [ui, setUiState] = useState<UIState>({ printPreviewMode: false, previewEditMode: false })
  const [customCategories, setCustomCategoriesState] = useState<CategoryMeta[]>(() => {
    const loaded = loadCustomCategories()
    setCustomCategoriesCache(loaded)
    return loaded
  })

  const syncCustomCategories = useCallback((next: CategoryMeta[]) => {
    setCustomCategoriesState(next)
    setCustomCategoriesCache(next)
    saveCustomCategories(next)
  }, [])

  const syncHistoryState = () => setHistoryTick((t) => t + 1)

  const setData = useCallback((updater: OutlineData | ((d: OutlineData) => OutlineData)) => {
    setDataRaw((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater
      const migrated = migrateOutline(next)
      if (!skipHistory.current) {
        const { past, index } = historyRef.current
        const trimmed = past.slice(0, index + 1)
        const newPast = [...trimmed, migrated].slice(-MAX_HISTORY)
        historyRef.current = { past: newPast, index: newPast.length - 1 }
        syncHistoryState()
      }
      skipHistory.current = false
      return migrated
    })
  }, [])

  // Debounced auto-save
  useEffect(() => {
    const t = setTimeout(() => {
      setProjectsState((prev) => {
        const updated = upsertProject(prev, activeProjectId, projectName, data)
        saveProjects(updated)
        return updated
      })
      setActiveProjectId(activeProjectId)
    }, 400)
    return () => clearTimeout(t)
  }, [data, projectName, activeProjectId])

  useEffect(() => {
    const shared = decodeShareUrl(window.location.search)
    if (shared) {
      skipHistory.current = true
      const migrated = migrateOutline(shared)
      historyRef.current = { past: [migrated], index: 0 }
      setDataRaw(migrated)
      syncHistoryState()
      window.history.replaceState({}, '', window.location.pathname)
    }
  }, [])

  useEffect(() => {
    if (!data.whatsapp.enabled || !data.whatsapp.autoGenerateQr || !data.whatsapp.groupUrl) return
    if (qrTimer.current) clearTimeout(qrTimer.current)
    qrTimer.current = setTimeout(async () => {
      const qr = await generateQrDataUrl(data.whatsapp.groupUrl)
      if (qr) {
        skipHistory.current = true
        setDataRaw((d) => migrateOutline({ ...d, whatsapp: { ...d.whatsapp, qrImage: qr } }))
      }
    }, 400)
    return () => {
      if (qrTimer.current) clearTimeout(qrTimer.current)
    }
  }, [data.whatsapp.groupUrl, data.whatsapp.autoGenerateQr, data.whatsapp.enabled])

  void historyTick

  const update = useCallback((patch: Partial<OutlineData>) => setData((d) => ({ ...d, ...patch })), [setData])
  const replaceData = useCallback((next: OutlineData) => setData(migrateOutline(next)), [setData])
  const setCategory = useCallback((category: string) => setData(createCategorySample(category)), [setData])

  const addCustomCategory = useCallback(
    (name: string) => {
      const trimmed = name.trim()
      if (!trimmed) return
      const existingIds = customCategories.map((c) => c.id)
      const meta = generateCategoryFromName(trimmed, existingIds)
      const next = [...customCategories, meta]
      syncCustomCategories(next)
      setData(createCategorySample(meta.id))
    },
    [customCategories, setData, syncCustomCategories],
  )

  const removeCustomCategory = useCallback(
    (id: string) => {
      const next = customCategories.filter((c) => c.id !== id)
      syncCustomCategories(next)
      if (data.category === id) {
        setData(createCategorySample('mobile'))
      }
    },
    [customCategories, data.category, setData, syncCustomCategories],
  )
  const reset = useCallback(() => setData(createDefaultOutline()), [setData])

  const undo = useCallback(() => {
    const { past, index } = historyRef.current
    if (index <= 0) return
    skipHistory.current = true
    historyRef.current.index = index - 1
    setDataRaw(migrateOutline(past[index - 1]))
    syncHistoryState()
  }, [])

  const redo = useCallback(() => {
    const { past, index } = historyRef.current
    if (index >= past.length - 1) return
    skipHistory.current = true
    historyRef.current.index = index + 1
    setDataRaw(migrateOutline(past[index + 1]))
    syncHistoryState()
  }, [])

  const setUi = useCallback((patch: Partial<UIState>) => setUiState((u) => ({ ...u, ...patch })), [])

  const saveProject = useCallback(
    (name?: string) => {
      if (name) setProjectName(name)
      setProjectsState((prev) => {
        const updated = upsertProject(prev, activeProjectId, name ?? projectName, data)
        saveProjects(updated)
        return updated
      })
    },
    [activeProjectId, projectName, data],
  )

  const loadProject = useCallback((id: string) => {
    setProjectsState((prev) => {
      const p = prev.find((x) => x.id === id)
      if (!p) return prev
      setActiveId(id)
      setActiveProjectId(id)
      setProjectName(p.name)
      skipHistory.current = true
      const migrated = migrateOutline(p.data)
      historyRef.current = { past: [migrated], index: 0 }
      setDataRaw(migrated)
      syncHistoryState()
      return prev
    })
  }, [])

  const createProject = useCallback((name: string) => {
    const id = uuid()
    const fresh = createDefaultOutline()
    fresh.title = name
    const entry: SavedProject = { id, name, data: fresh, updatedAt: new Date().toISOString() }
    setProjectsState((prev) => {
      const updated = [...prev, entry]
      saveProjects(updated)
      return updated
    })
    setActiveId(id)
    setActiveProjectId(id)
    setProjectName(name)
    skipHistory.current = true
    historyRef.current = { past: [fresh], index: 0 }
    setDataRaw(fresh)
    syncHistoryState()
  }, [])

  const deleteProject = useCallback(
    (id: string) => {
      setProjectsState((prev) => {
        if (prev.length <= 1) return prev
        const updated = prev.filter((p) => p.id !== id)
        saveProjects(updated)
        if (activeProjectId === id) {
          const first = updated[0]
          setActiveId(first.id)
          setActiveProjectId(first.id)
          setProjectName(first.name)
          skipHistory.current = true
          const migrated = migrateOutline(first.data)
          historyRef.current = { past: [migrated], index: 0 }
          setDataRaw(migrated)
          syncHistoryState()
        }
        return updated
      })
    },
    [activeProjectId],
  )

  const renameProject = useCallback((name: string) => setProjectName(name), [])

  const mapTrack = useCallback(
    (trackId: string, fn: (t: CertificateTrack) => CertificateTrack) =>
      setData((d) => ({ ...d, tracks: renumberAllWeeks(d.tracks.map((t) => (t.id === trackId ? fn(t) : t))) })),
    [setData],
  )

  const mapAllTracks = useCallback(
    (fn: (tracks: CertificateTrack[]) => CertificateTrack[]) =>
      setData((d) => ({ ...d, tracks: renumberAllWeeks(fn(d.tracks)) })),
    [setData],
  )

  const updateTrack = useCallback((trackId: string, patch: Partial<CertificateTrack>) => mapTrack(trackId, (t) => ({ ...t, ...patch })), [mapTrack])
  const addTrack = useCallback(() => mapAllTracks((tracks) => [...tracks, createEmptyTrack(tracks.length)]), [mapAllTracks])
  const removeTrack = useCallback((trackId: string) => mapAllTracks((tracks) => (tracks.length <= 1 ? tracks : tracks.filter((t) => t.id !== trackId))), [mapAllTracks])
  const duplicateTrack = useCallback((trackId: string) => {
    mapAllTracks((tracks) => {
      const idx = tracks.findIndex((t) => t.id === trackId)
      if (idx < 0) return tracks
      const copy = cloneTrack(tracks[idx])
      copy.name = `${tracks[idx].name} (Copy)`
      const next = [...tracks]
      next.splice(idx + 1, 0, copy)
      return next
    })
  }, [mapAllTracks])

  const setTrackCount = useCallback((count: number) => {
    const n = Math.max(1, Math.min(6, count))
    mapAllTracks((tracks) => {
      if (tracks.length === n) return tracks
      if (tracks.length < n) return [...tracks, ...Array.from({ length: n - tracks.length }, (_, i) => createEmptyTrack(tracks.length + i))]
      return tracks.slice(0, n)
    })
  }, [mapAllTracks])

  const reorderWeeks = useCallback((trackId: string, weeks: WeekModule[]) => mapTrack(trackId, (t) => ({ ...t, weeks })), [mapTrack])
  const reorderAllWeeksInTrack = useCallback((trackId: string, fromIndex: number, toIndex: number) => {
    mapTrack(trackId, (t) => {
      const weeks = [...t.weeks]
      const [moved] = weeks.splice(fromIndex, 1)
      weeks.splice(toIndex, 0, moved)
      return { ...t, weeks }
    })
  }, [mapTrack])

  const addWeek = useCallback((trackId: string) => mapTrack(trackId, (t) => ({
    ...t,
    weeks: [...t.weeks, { id: uuid(), number: t.weeks.length + 1, title: 'New Module', label: `WEEK ${t.weeks.length + 1}`, description: 'Module description', bullets: ['Topic 1', 'Topic 2'], chips: [{ id: uuid(), label: 'Resource', url: 'https://' }] }],
  })), [mapTrack])

  const removeWeek = useCallback((trackId: string, weekId: string) => mapTrack(trackId, (t) => ({ ...t, weeks: t.weeks.filter((w) => w.id !== weekId) })), [mapTrack])

  const duplicateWeek = useCallback((trackId: string, weekId: string) => {
    mapTrack(trackId, (t) => {
      const idx = t.weeks.findIndex((w) => w.id === weekId)
      if (idx < 0) return t
      const copy = cloneWeek(t.weeks[idx])
      copy.title = `${copy.title} (Copy)`
      const weeks = [...t.weeks]
      weeks.splice(idx + 1, 0, copy)
      return { ...t, weeks }
    })
  }, [mapTrack])

  const insertPresetWeek = useCallback((trackId: string, preset: ModulePreset) => {
    mapTrack(trackId, (t) => ({
      ...t,
      weeks: [...t.weeks, { id: uuid(), number: t.weeks.length + 1, title: preset.title, label: preset.label, description: preset.description, bullets: [...preset.bullets], chips: preset.chips.map((c) => ({ id: uuid(), ...c })) }],
    }))
  }, [mapTrack])

  const updateWeek = useCallback((trackId: string, weekId: string, patch: Partial<WeekModule>) => mapTrack(trackId, (t) => ({ ...t, weeks: t.weeks.map((w) => (w.id === weekId ? { ...w, ...patch } : w)) })), [mapTrack])
  const addBullet = useCallback((trackId: string, weekId: string) => mapTrack(trackId, (t) => ({ ...t, weeks: t.weeks.map((w) => (w.id === weekId ? { ...w, bullets: [...w.bullets, 'New topic'] } : w)) })), [mapTrack])
  const removeBullet = useCallback((trackId: string, weekId: string, index: number) => mapTrack(trackId, (t) => ({ ...t, weeks: t.weeks.map((w) => (w.id === weekId ? { ...w, bullets: w.bullets.filter((_, i) => i !== index) } : w)) })), [mapTrack])
  const updateBullet = useCallback((trackId: string, weekId: string, index: number, value: string) => mapTrack(trackId, (t) => ({ ...t, weeks: t.weeks.map((w) => (w.id === weekId ? { ...w, bullets: w.bullets.map((b, i) => (i === index ? value : b)) } : w)) })), [mapTrack])
  const addChip = useCallback((trackId: string, weekId: string) => mapTrack(trackId, (t) => ({ ...t, weeks: t.weeks.map((w) => (w.id === weekId ? { ...w, chips: [...w.chips, { id: uuid(), label: 'Resource', url: 'https://' }] } : w)) })), [mapTrack])
  const removeChip = useCallback((trackId: string, weekId: string, chipId: string) => mapTrack(trackId, (t) => ({ ...t, weeks: t.weeks.map((w) => (w.id === weekId ? { ...w, chips: w.chips.filter((c) => c.id !== chipId) } : w)) })), [mapTrack])
  const updateChip = useCallback((trackId: string, weekId: string, chipId: string, patch: Partial<ResourceChip>) => mapTrack(trackId, (t) => ({ ...t, weeks: t.weeks.map((w) => (w.id === weekId ? { ...w, chips: w.chips.map((c) => (c.id === chipId ? { ...c, ...patch } : c)) } : w)) })), [mapTrack])
  const reorderResources = useCallback((resources: OutlineData['resources']) => update({ resources }), [update])

  const reorderGlobalWeeks = useCallback(
    (orderedWeekIds: string[]) => {
      setData((d) => {
        const flat = d.tracks.flatMap((t) => t.weeks)
        const byId = new Map(flat.map((w) => [w.id, w]))
        const reordered = orderedWeekIds.map((id) => byId.get(id)).filter(Boolean) as WeekModule[]
        if (reordered.length !== flat.length) return d
        const sizes = d.tracks.map((t) => t.weeks.length)
        let offset = 0
        const tracks = d.tracks.map((t, i) => {
          const weeks = reordered.slice(offset, offset + sizes[i])
          offset += sizes[i]
          return { ...t, weeks }
        })
        return { ...d, tracks: renumberAllWeeks(tracks) }
      })
    },
    [setData],
  )

  const refreshWhatsAppQr = useCallback(async () => {
    const qr = await generateQrDataUrl(data.whatsapp.groupUrl)
    if (qr) update({ whatsapp: { ...data.whatsapp, qrImage: qr } })
  }, [data.whatsapp, update])

  const value = useMemo(
    () => ({
      data, projectName, projects, activeProjectId, ui, customCategories,
      canUndo: historyRef.current.index > 0,
      canRedo: historyRef.current.index < historyRef.current.past.length - 1,
      update, replaceData, setCategory, addCustomCategory, removeCustomCategory, reset, undo, redo, setUi,
      saveProject, loadProject, createProject, deleteProject, renameProject,
      updateTrack, addTrack, removeTrack, duplicateTrack, setTrackCount,
      reorderWeeks, reorderAllWeeksInTrack, addWeek, removeWeek, duplicateWeek, insertPresetWeek,
      updateWeek, addBullet, removeBullet, updateBullet, addChip, removeChip, updateChip,
      reorderResources, reorderGlobalWeeks, refreshWhatsAppQr,
    }),
    [data, projectName, projects, activeProjectId, ui, customCategories, historyTick, update, replaceData, setCategory, addCustomCategory, removeCustomCategory, reset, undo, redo, setUi, saveProject, loadProject, createProject, deleteProject, renameProject, updateTrack, addTrack, removeTrack, duplicateTrack, setTrackCount, reorderWeeks, reorderAllWeeksInTrack, addWeek, removeWeek, duplicateWeek, insertPresetWeek, updateWeek, addBullet, removeBullet, updateBullet, addChip, removeChip, updateChip, reorderResources, reorderGlobalWeeks, refreshWhatsAppQr],
  )

  return <OutlineContext.Provider value={value}>{children}</OutlineContext.Provider>
}

export function useOutline() {
  const ctx = useContext(OutlineContext)
  if (!ctx) throw new Error('useOutline must be used within OutlineProvider')
  return ctx
}
