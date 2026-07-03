import type { OutlineData } from '../../types/outline'
import { useOutlineStyles, CategoryLogo, ResourceChipView, OutlineFooter, Page, WeekNumberBadge } from './shared'
import { paginate, flatWeeksFromTracks } from '../../utils/pagination'
import { ContinuationHeader, ResourcesSection, WhatsAppBlock } from './templateParts'
import { SortableFlatWeeks } from './PreviewSortable'
import type { WeekModule } from '../../types/outline'

function GridCell({ week, p }: { week: WeekModule; p: OutlineData['palette'] }) {
  return (
    <div style={{ background: p.light, borderRadius: 6, padding: '8px 10px', borderTop: `3px solid ${p.primary}`, minHeight: 100 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
        <WeekNumberBadge value={week.number} palette={p} size="sm" />
        <span style={{ fontSize: 9, fontWeight: 800, color: p.dark, lineHeight: 1.2 }}>{week.title}</span>
      </div>
      <div style={{ fontSize: 7, color: p.mid, fontWeight: 700 }}>{week.label}</div>
      <ul style={{ margin: '4px 0', padding: 0, listStyle: 'none' }}>
        {week.bullets.slice(0, 2).map((b, i) => (
          <li key={i} style={{ fontSize: 7.5, color: '#444', marginBottom: 1 }}>• {b}</li>
        ))}
      </ul>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
        {week.chips.slice(0, 1).map((c) => (
          <ResourceChipView key={c.id} chip={c} palette={p} />
        ))}
      </div>
    </div>
  )
}

export function CompactGrid({ data }: { data: OutlineData }) {
  const styles = useOutlineStyles(data)
  const p = data.palette
  const allWeeks = flatWeeksFromTracks(data.tracks)
  const weekPages = paginate(allWeeks, 9, 9)
  const totalPages = weekPages.length

  return (
    <div style={styles}>
      {weekPages.map((weekChunk, pageIdx) => {
        const isFirst = pageIdx === 0
        const isLast = pageIdx === totalPages - 1
        return (
          <Page key={pageIdx}>
            {isFirst ? (
              <>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12, paddingBottom: 12, borderBottom: `3px solid ${p.primary}` }}>
                  <CategoryLogo data={data} size={32} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h1 style={{ fontSize: 18, fontWeight: 800, color: p.dark, margin: 0 }}>{data.title}</h1>
                    <p style={{ fontSize: 10, color: p.mid, margin: '2px 0 0' }}>{data.subtitle} · {data.schedule}</p>
                  </div>
                </div>
                <p style={{ fontSize: 9, color: '#444', margin: '0 0 14px', lineHeight: 1.45 }}>{data.intro}</p>
                <WhatsAppBlock data={data} compact />
              </>
            ) : (
              <ContinuationHeader data={data} variant="compact" />
            )}

            <SortableFlatWeeks weeks={weekChunk} columns={3} renderWeek={(week) => <GridCell week={week} p={p} />} />

            {isLast && <ResourcesSection data={data} />}
            <OutlineFooter data={data} page={pageIdx + 1} />
          </Page>
        )
      })}
    </div>
  )
}
