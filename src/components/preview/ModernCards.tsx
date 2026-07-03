import type { OutlineData } from '../../types/outline'
import { useOutlineStyles, ResourceChipView, OutlineFooter, Page, WeekNumberBadge } from './shared'
import { paginate, flatWeeksFromTracks } from '../../utils/pagination'
import {
  ContinuationHeader,
  FullHeaderModern,
  LevelCardsRow,
  ResourcesSection,
  WhatsAppBlock,
} from './templateParts'
import { SortableFlatWeeks } from './PreviewSortable'

function WeekCard({ week, palette: p }: { week: import('../../types/outline').WeekModule; palette: OutlineData['palette'] }) {
  return (
    <div style={{ background: '#fff', borderRadius: 10, padding: 12, border: `1px solid ${p.light}`, boxShadow: '0 2px 8px rgba(0,0,0,0.04)', height: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
        <WeekNumberBadge value={week.number} palette={p} size="md" background="primary" />
        <span style={{ fontSize: 11, fontWeight: 800, color: p.dark }}>{week.title}</span>
      </div>
      <div style={{ fontSize: 8, color: p.mid, fontWeight: 700 }}>{week.label}</div>
      <ul style={{ margin: '6px 0', padding: 0, listStyle: 'none' }}>
        {week.bullets.slice(0, 3).map((b, i) => (
          <li key={i} style={{ fontSize: 9, color: '#555', marginBottom: 2 }}>• {b}</li>
        ))}
      </ul>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
        {week.chips.map((c) => <ResourceChipView key={c.id} chip={c} palette={p} />)}
      </div>
    </div>
  )
}

export function ModernCards({ data }: { data: OutlineData }) {
  const styles = useOutlineStyles(data)
  const p = data.palette
  const allWeeks = flatWeeksFromTracks(data.tracks)
  const weekPages = paginate(allWeeks, 6, 8)
  const totalPages = weekPages.length

  return (
    <div style={styles}>
      {weekPages.map((weekChunk, pageIdx) => {
        const isFirst = pageIdx === 0
        const isLast = pageIdx === totalPages - 1
        return (
          <Page key={pageIdx} style={{ background: isFirst ? `linear-gradient(180deg, ${p.light} 0%, #fff 120px)` : '#fff' }}>
            {isFirst ? (
              <>
                <FullHeaderModern data={data} />
                <div style={{ background: '#fff', borderRadius: 12, padding: 16, boxShadow: `0 8px 32px ${p.primary}22`, marginBottom: 16 }}>
                  <p style={{ fontSize: 11, color: '#444', lineHeight: 1.6, margin: 0 }}>{data.intro}</p>
                </div>
                <LevelCardsRow data={data} />
                <WhatsAppBlock data={data} />
              </>
            ) : (
              <ContinuationHeader data={data} variant="modern" />
            )}

            <SortableFlatWeeks
              weeks={weekChunk}
              columns={2}
              renderWeek={(week) => <WeekCard week={week} palette={p} />}
            />

            {isLast && (
              <>
                {!isFirst && data.whatsapp.enabled && <WhatsAppBlock data={data} compact />}
                <ResourcesSection data={data} />
              </>
            )}
            <OutlineFooter data={data} page={pageIdx + 1} />
          </Page>
        )
      })}
    </div>
  )
}
