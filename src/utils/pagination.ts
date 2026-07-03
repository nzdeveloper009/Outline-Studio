import type { WeekModule } from '../types/outline'

/** Split items across pages: first page gets `first`, subsequent pages get `rest` each */
export function paginate<T>(items: T[], first: number, rest: number): T[][] {
  if (items.length === 0) return []
  const pages: T[][] = []
  pages.push(items.slice(0, first))
  let i = first
  while (i < items.length) {
    pages.push(items.slice(i, i + rest))
    i += rest
  }
  return pages
}

export function flatWeeksFromTracks(tracks: { weeks: WeekModule[] }[]): WeekModule[] {
  return tracks.flatMap((t) => t.weeks)
}

export function weekIds(weeks: WeekModule[]): string[] {
  return weeks.map((w) => w.id)
}
