import type { OutlineData } from '../../types/outline'
import { useOutlineStyles, CategoryLogo, OutlineFooter, Page } from './shared'
import { paginate, flatWeeksFromTracks } from '../../utils/pagination'
import { ContinuationHeader, ResourcesSection, WhatsAppBlock } from './templateParts'
import { SortableFlatWeeks } from './PreviewSortable'
import type { WeekModule } from '../../types/outline'

function AcademicWeek({ week, p }: { week: WeekModule; p: OutlineData['palette'] }) {
  return (
    <div style={{ marginBottom: 12, paddingLeft: 12 }}>
      <h3 style={{ fontSize: 11, fontWeight: 700, color: p.dark, margin: '0 0 2px' }}>{week.number}. {week.title}</h3>
      <p style={{ fontSize: 9, color: p.mid, fontWeight: 600, margin: '0 0 4px' }}>{week.label}</p>
      <p style={{ fontSize: 10, color: '#444', margin: '0 0 4px' }}>{week.description}</p>
      <ol style={{ margin: 0, paddingLeft: 18, fontSize: 10, color: '#333' }}>
        {week.bullets.map((b, i) => <li key={i} style={{ marginBottom: 2 }}>{b}</li>)}
      </ol>
    </div>
  )
}

export function AcademicClean({ data }: { data: OutlineData }) {
  const styles = useOutlineStyles(data)
  const p = data.palette
  const allWeeks = flatWeeksFromTracks(data.tracks)
  const weekPages = paginate(allWeeks, 4, 6)
  const totalPages = weekPages.length

  return (
    <div style={{ ...styles, fontFamily: data.fontId === 'source-serif' ? 'Georgia, serif' : (styles.fontFamily as string) }}>
      {weekPages.map((weekChunk, pageIdx) => {
        const isFirst = pageIdx === 0
        const isLast = pageIdx === totalPages - 1
        return (
          <Page key={pageIdx}>
            {isFirst ? (
              <div style={{ borderBottom: `3px double ${p.dark}`, paddingBottom: 16, marginBottom: 20, textAlign: 'center' }}>
                <CategoryLogo data={data} size={40} />
                <h1 style={{ fontSize: 24, fontWeight: 700, color: p.dark, margin: '12px 0 4px' }}>{data.title}</h1>
                <p style={{ fontSize: 13, fontStyle: 'italic', color: p.mid, margin: 0 }}>{data.subtitle}</p>
                <p style={{ fontSize: 10, color: p.muted, marginTop: 8 }}>{data.organization}</p>
                <p style={{ fontSize: 10, color: p.muted }}>{data.schedule} · {data.eligibility}</p>
                {data.instructor.enabled && (
                  <p style={{ fontSize: 9, color: p.muted, marginTop: 6 }}>Instructor: {data.instructor.name} · {data.instructor.email}</p>
                )}
              </div>
            ) : (
              <ContinuationHeader data={data} variant="academic" />
            )}

            {isFirst && (
              <section style={{ marginBottom: 16 }}>
                <h2 style={{ fontSize: 12, fontWeight: 700, color: p.dark, borderBottom: `1px solid ${p.primary}`, paddingBottom: 4, marginBottom: 8 }}>
                  I. Course Overview
                </h2>
                <p style={{ fontSize: 11, lineHeight: 1.7, color: '#333', textAlign: 'justify' }}>{data.intro}</p>
              </section>
            )}

            <section>
              <h2 style={{ fontSize: 12, fontWeight: 700, color: p.dark, borderBottom: `1px solid ${p.primary}`, paddingBottom: 4, marginBottom: 10 }}>
                {isFirst ? 'II. Curriculum Modules' : 'Curriculum Modules (continued)'}
              </h2>
              <SortableFlatWeeks weeks={weekChunk} columns={1} renderWeek={(week) => <AcademicWeek week={week} p={p} />} />
            </section>

            {isLast && (
              <>
                {data.tracks.map((track) => track.certificateTitle && (
                  <p key={track.id} style={{ fontSize: 10, fontWeight: 600, color: p.dark, fontStyle: 'italic', marginTop: 8 }}>
                    → {track.certificateTitle}{track.certificateDescription ? `: ${track.certificateDescription}` : ''}
                  </p>
                ))}
                {data.whatsapp.enabled && (
                  <section style={{ margin: '12px 0', padding: 12, border: `1px solid ${p.primary}`, borderRadius: 4 }}>
                    <WhatsAppBlock data={data} compact />
                  </section>
                )}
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
