import type { OutlineData } from '../../types/outline'
import { useOutlineStyles, CategoryLogo, OutlineFooter, Page } from './shared'
import { paginate, flatWeeksFromTracks } from '../../utils/pagination'
import { ContinuationHeader, LevelCardsRow, ResourcesSection, WhatsAppBlock } from './templateParts'
import { SortableTimelineWeeks } from './PreviewSortable'

export function TimelinePro({ data }: { data: OutlineData }) {
  const styles = useOutlineStyles(data)
  const p = data.palette
  const allWeeks = flatWeeksFromTracks(data.tracks)
  const weekPages = paginate(allWeeks, 5, 6)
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
                <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', marginBottom: 20 }}>
                  <CategoryLogo data={data} size={48} />
                  <div style={{ flex: 1 }}>
                    <h1 style={{ fontSize: 22, fontWeight: 800, color: p.dark, margin: 0 }}>{data.title}</h1>
                    <p style={{ fontSize: 12, color: p.primary, fontWeight: 600, margin: '4px 0' }}>{data.subtitle}</p>
                    <p style={{ fontSize: 9, color: p.muted }}>{data.organization} · {data.schedule}</p>
                    {data.instructor.enabled && <p style={{ fontSize: 9, color: p.muted }}>{data.instructor.name}</p>}
                  </div>
                  {data.images.profile && (
                    <img src={data.images.profile} alt="" style={{ width: 56, height: 56, borderRadius: '50%', objectFit: 'cover' }} />
                  )}
                </div>
                <p style={{ fontSize: 10, color: '#444', lineHeight: 1.5, marginBottom: 16 }}>{data.intro}</p>
                <LevelCardsRow data={data} />
                <WhatsAppBlock data={data} />
              </>
            ) : (
              <ContinuationHeader data={data} variant="timeline" />
            )}

            <div style={{ position: 'relative', paddingLeft: 28 }}>
              <div style={{ position: 'absolute', left: 10, top: 0, bottom: 0, width: 3, background: isFirst ? `linear-gradient(180deg, ${p.primary}, ${p.deep})` : p.deep, borderRadius: 2 }} />
              <SortableTimelineWeeks weeks={weekChunk} palette={p} deep={!isFirst} />
            </div>

            {isLast && <ResourcesSection data={data} />}
            <OutlineFooter data={data} page={pageIdx + 1} />
          </Page>
        )
      })}
    </div>
  )
}
