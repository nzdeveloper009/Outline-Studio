import { compressToEncodedURIComponent, decompressFromEncodedURIComponent } from 'lz-string'
import type { OutlineData } from '../types/outline'

const SHARE_PARAM = 'outline'

export function encodeShareUrl(data: OutlineData): string {
  const json = JSON.stringify(data)
  const compressed = compressToEncodedURIComponent(json)
  const base = `${window.location.origin}${window.location.pathname}`
  return `${base}?${SHARE_PARAM}=${compressed}`
}

export function decodeShareUrl(search: string): OutlineData | null {
  try {
    const params = new URLSearchParams(search.startsWith('?') ? search : `?${search}`)
    const raw = params.get(SHARE_PARAM)
    if (!raw) return null
    const json = decompressFromEncodedURIComponent(raw)
    if (!json) return null
    return JSON.parse(json) as OutlineData
  } catch {
    return null
  }
}

export function exportJson(data: OutlineData): string {
  return JSON.stringify(data, null, 2)
}

export function importJson(raw: string): OutlineData {
  const parsed = JSON.parse(raw) as OutlineData
  if (!parsed.title || !parsed.tracks) throw new Error('Invalid outline JSON')
  return parsed
}

export function downloadJson(data: OutlineData, filename: string) {
  const blob = new Blob([exportJson(data)], { type: 'application/json' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = filename
  a.click()
  URL.revokeObjectURL(a.href)
}
