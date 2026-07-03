import { v4 as uuid } from 'uuid'
import { createDefaultOutline } from '../data/defaults'
import type { OutlineData, CertificateTrack, WeekModule } from '../types/outline'

/** Fill missing fields when loading older JSON / localStorage */
export function migrateOutline(raw: Partial<OutlineData>): OutlineData {
  const base = createDefaultOutline(raw.category ?? 'mobile')
  const merged: OutlineData = {
    ...base,
    ...raw,
    palette: { ...base.palette, ...raw.palette },
    whatsapp: {
      ...base.whatsapp,
      ...raw.whatsapp,
      autoGenerateQr: raw.whatsapp?.autoGenerateQr ?? true,
    },
    images: {
      ...base.images,
      ...raw.images,
      certificateBadge: raw.images?.certificateBadge ?? null,
    },
    instructor: {
      ...base.instructor,
      ...raw.instructor,
    },
    textDirection: raw.textDirection ?? 'ltr',
    tracks: (raw.tracks ?? base.tracks).map((t: CertificateTrack) => ({
      ...t,
      levelCards: t.levelCards ?? [],
      weeks: t.weeks.map((w: WeekModule, i: number) => ({ ...w, number: w.number ?? i + 1 })),
    })),
    resources: raw.resources ?? base.resources,
  }
  return merged
}

export function cloneWeek(week: WeekModule, number?: number): WeekModule {
  return {
    ...week,
    id: uuid(),
    number: number ?? week.number,
    bullets: [...week.bullets],
    chips: week.chips.map((c) => ({ ...c, id: uuid() })),
  }
}

export function cloneTrack(track: CertificateTrack): CertificateTrack {
  return {
    ...track,
    id: uuid(),
    levelCards: track.levelCards.map((c) => ({ ...c })),
    weeks: track.weeks.map((w, i) => cloneWeek(w, i + 1)),
  }
}

export function createEmptyTrack(index: number): CertificateTrack {
  const labels = ['BEGINNER', 'INTERMEDIATE', 'ADVANCED', 'EXPERT']
  const label = labels[index] ?? `TRACK ${index + 1}`
  return {
    id: uuid(),
    name: `${label} CERTIFICATE TRACK`,
    weeksLabel: `Weeks · Track ${index + 1}`,
    levelCards: [],
    weeks: [
      {
        id: uuid(),
        number: 1,
        title: 'New Module',
        label: 'WEEK 1',
        description: 'Module description',
        bullets: ['Topic 1', 'Topic 2'],
        chips: [{ id: uuid(), label: 'Resource', url: 'https://' }],
      },
    ],
    certificateTitle: `${label.charAt(0) + label.slice(1).toLowerCase()} Certificate`,
    certificateDescription: '',
  }
}

export function renumberAllWeeks(tracks: CertificateTrack[]): CertificateTrack[] {
  let n = 1
  return tracks.map((t) => ({
    ...t,
    weeks: t.weeks.map((w) => ({ ...w, number: n++ })),
  }))
}
