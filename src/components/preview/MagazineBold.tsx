import type { OutlineData, WeekModule } from '../../types/outline'
import { useOutlineStyles, CategoryLogo, ResourceChipView, OutlineFooter, Page, InstructorLine } from './shared'
import { paginate, flatWeeksFromTracks } from '../../utils/pagination'
import { ContinuationHeader, LevelCardsRow, ResourcesSection, WhatsAppBlock } from './templateParts'
import { SortableFlatWeeks } from './PreviewSortable'

function ModuleRow({ week, palette: p }: { week: WeekModule; palette: OutlineData['palette'] }) {
  return (
    <div style={{ marginBottom: 14, paddingBottom: 12, borderBottom: '1px solid #eee' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
        <span style={{ fontSize: 20, fontWeight: 900, color: p.primary, lineHeight: 1 }}>{week.number}</span>
        <span style={{ fontSize: 12, fontWeight: 800, color: p.dark }}>{week.title}</span>
      </div>
      <div style={{ fontSize: 8, color: p.mid, fontWeight: 700, marginTop: 2 }}>{week.label}</div>
      <ul style={{ margin: '4px 0', padding: 0, listStyle: 'none' }}>
        {week.bullets.slice(0, 3).map((b, i) => (
          <li key={i} style={{ fontSize: 9, color: '#444' }}>— {b}</li>
        ))}
      </ul>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
        {week.chips.map((c) => <ResourceChipView key={c.id} chip={c} palette={p} />)}
      </div>
    </div>
  )
}

export function MagazineBold({ data }: { data: OutlineData }) {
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
          <Page key={pageIdx} style={{ padding: isFirst ? 0 : '28px 40px', overflow: 'hidden' }}>
            {isFirst ? (
              <>
                <div style={{ background: p.dark, padding: '36px 40px 28px', color: '#fff' }}>
                  <CategoryLogo data={data} size={44} />
                  <h1 style={{ fontSize: 36, fontWeight: 900, margin: '16px 0 6px', lineHeight: 1.05 }}>{data.title}</h1>
                  <p style={{ fontSize: 16, fontWeight: 600, color: p.primary, margin: 0 }}>{data.subtitle}</p>
                  <div style={{ marginTop: 14, fontSize: 10, color: p.lightText, lineHeight: 1.6 }}>
                    <div>{data.organization}</div>
                    <div>{data.schedule}</div>
                    <div>{data.eligibility}</div>
                  </div>
                  <InstructorLine data={data} />
                </div>
                <div style={{ height: 6, background: `linear-gradient(90deg, ${p.primary}, ${p.mid}, ${p.deep})` }} />
                <div style={{ padding: '24px 40px' }}>
                  <p style={{ fontSize: 12, color: '#333', lineHeight: 1.65, margin: '0 0 20px' }}>{data.intro}</p>
                  <LevelCardsRow data={data} />
                  <WhatsAppBlock data={data} />
                  <SortableFlatWeeks weeks={weekChunk} columns={2} renderWeek={(week) => <ModuleRow week={week} palette={p} />} />
                </div>
              </>
            ) : (
              <>
                <ContinuationHeader data={data} variant="magazine" />
                <SortableFlatWeeks weeks={weekChunk} columns={2} renderWeek={(week) => <ModuleRow week={week} palette={p} />} />
              </>
            )}

            {isLast && (
              <div style={{ padding: isFirst ? '0 40px 24px' : 0 }}>
                {!isFirst && data.whatsapp.enabled && <WhatsAppBlock data={data} compact />}
                <ResourcesSection data={data} />
              </div>
            )}
            <div style={{ padding: isFirst ? '0 40px 24px' : 0 }}>
              <OutlineFooter data={data} page={pageIdx + 1} />
            </div>
          </Page>
        )
      })}
    </div>
  )
}
