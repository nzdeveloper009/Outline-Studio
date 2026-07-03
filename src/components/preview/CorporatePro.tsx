import type { OutlineData } from '../../types/outline'
import { useOutlineStyles, CategoryLogo, OutlineFooter, Page } from './shared'
import { paginate, flatWeeksFromTracks } from '../../utils/pagination'
import { ContinuationHeader, ResourcesSection, WhatsAppBlock, CorporatePageShell } from './templateParts'
import { TrackWeeksSortable } from './PreviewSortable'
import { CertBanner, TrackBanner } from './shared'

export function CorporatePro({ data }: { data: OutlineData }) {
  const styles = useOutlineStyles(data)
  const p = data.palette
  const badge = data.images.certificateBadge
  const allWeeks = flatWeeksFromTracks(data.tracks)

  // Paginate by week count while preserving track sections where possible
  const weekPages = paginate(allWeeks, 5, 7)
  const totalPages = weekPages.length

  // Map flat week pages back to track groupings for display
  function weeksWithTrackContext(pageWeeks: typeof allWeeks) {
    const result: { track: (typeof data.tracks)[0]; weeks: typeof pageWeeks }[] = []
    const weekSet = new Set(pageWeeks.map((w) => w.id))
    for (const track of data.tracks) {
      const matched = track.weeks.filter((w) => weekSet.has(w.id))
      if (matched.length) result.push({ track, weeks: matched })
    }
    return result
  }

  return (
    <div style={styles}>
      {weekPages.map((weekChunk, pageIdx) => {
        const isFirst = pageIdx === 0
        const isLast = pageIdx === totalPages - 1
        const groups = weeksWithTrackContext(weekChunk)

        return (
          <Page key={pageIdx} style={{ padding: 0 }}>
            <CorporatePageShell data={data} sidebarColor={isFirst ? `linear-gradient(180deg, ${p.primary}, ${p.deep})` : p.dark}>
              {isFirst ? (
                <>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                    <div>
                      <CategoryLogo data={data} size={36} />
                      <h1 style={{ fontSize: 22, fontWeight: 800, color: p.dark, margin: '10px 0 4px' }}>{data.title}</h1>
                      <p style={{ fontSize: 11, color: p.mid, fontWeight: 600, margin: 0 }}>{data.subtitle}</p>
                    </div>
                    {data.images.profile && (
                      <img src={data.images.profile} alt="" style={{ width: 52, height: 52, borderRadius: 8, objectFit: 'cover' }} />
                    )}
                  </div>
                  <div style={{ background: p.light, borderRadius: 6, padding: '10px 14px', marginBottom: 14, fontSize: 10, color: '#333', lineHeight: 1.5 }}>
                    {data.intro}
                  </div>
                  <div style={{ fontSize: 9, color: p.muted, marginBottom: 12 }}>
                    <div>{data.organization}</div>
                    <div>{data.schedule} · {data.eligibility}</div>
                  </div>
                  <WhatsAppBlock data={data} />
                </>
              ) : (
                <ContinuationHeader data={data} variant="corporate" />
              )}

              {groups.map(({ track, weeks }) => (
                <div key={track.id + pageIdx} style={{ marginBottom: 12 }}>
                  <TrackBanner name={track.name} weeksLabel={track.weeksLabel} palette={p} />
                  <TrackWeeksSortable trackId={track.id} weeks={weeks} palette={p} />
                  {isLast && track.certificateTitle && (
                    <CertBanner title={track.certificateTitle} description={track.certificateDescription} palette={p} badgeImage={badge} />
                  )}
                </div>
              ))}

              {isLast && <ResourcesSection data={data} />}
              <OutlineFooter data={data} page={pageIdx + 1} />
            </CorporatePageShell>
          </Page>
        )
      })}
    </div>
  )
}
