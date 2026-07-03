import type { OutlineData } from '../../types/outline'
import {
  useOutlineStyles,
  CategoryLogo,
  CertBanner,
  TrackBanner,
  OutlineFooter,
  Page,
  InstructorLine,
} from './shared'
import { TrackWeeksSortable } from './PreviewSortable'
import { ResourcesSection, WhatsAppBlock, ContinuationHeader, LevelCardsRow } from './templateParts'

export function RoadmapClassic({ data }: { data: OutlineData }) {
  const styles = useOutlineStyles(data)
  const p = data.palette
  const badge = data.images.certificateBadge

  const page1Weeks = data.tracks[0]?.weeks.slice(0, 3) ?? []
  const track2 = data.tracks[1]
  const track3 = data.tracks[2]
  const extraTracks = data.tracks.slice(3)
  const hasLastPageContent = track3 || extraTracks.length > 0 || data.resources.length > 0

  return (
    <div style={styles}>
      <Page>
        <div style={{ display: 'grid', gridTemplateColumns: '56px 1fr 72px', background: p.dark, borderRadius: 6, overflow: 'hidden' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 12 }}>
            <CategoryLogo data={data} size={40} />
          </div>
          <div style={{ padding: '14px 8px' }}>
            <div style={{ fontSize: 22, fontWeight: 800, color: '#fff', lineHeight: 1.1 }}>{data.title}</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: p.primary, marginTop: 4 }}>{data.subtitle}</div>
            <div style={{ fontSize: 9, color: p.lightText, marginTop: 6 }}>{data.organization}</div>
            <div style={{ fontSize: 9, color: p.lightText, marginTop: 3 }}>{data.schedule}</div>
            <div style={{ fontSize: 9, color: p.lightText, marginTop: 3 }}>{data.eligibility}</div>
            <InstructorLine data={data} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 8 }}>
            {data.images.profile ? (
              <img src={data.images.profile} alt="" style={{ width: 64, height: 64, borderRadius: '50%', objectFit: 'cover' }} />
            ) : (
              <div style={{ width: 64, height: 64, borderRadius: '50%', background: p.mid, opacity: 0.4 }} />
            )}
          </div>
        </div>
        <div style={{ height: 4, background: p.primary, margin: '0 0 10px' }} />

        <p style={{ fontSize: 10, color: '#333', lineHeight: 1.5, margin: '0 0 12px' }}>{data.intro}</p>

        {data.tracks[0]?.levelCards.length > 0 && <LevelCardsRow data={data} />}

        {data.whatsapp.enabled && <WhatsAppBlock data={data} />}

        {data.tracks[0] && (
          <>
            <TrackBanner name={data.tracks[0].name} weeksLabel={data.tracks[0].weeksLabel} palette={p} />
            <TrackWeeksSortable trackId={data.tracks[0].id} weeks={page1Weeks} palette={p} />
          </>
        )}
        <OutlineFooter data={data} page={1} />
      </Page>

      <Page>
        <ContinuationHeader data={data} variant="roadmap" />
        {data.tracks[0] && (
          <TrackWeeksSortable trackId={data.tracks[0].id} weeks={data.tracks[0].weeks.slice(3)} palette={p} />
        )}
        {data.tracks[0] && (
          <CertBanner title={data.tracks[0].certificateTitle} description={data.tracks[0].certificateDescription} palette={p} badgeImage={badge} />
        )}
        {track2 && (
          <>
            <TrackBanner name={track2.name} weeksLabel={track2.weeksLabel} palette={p} />
            <TrackWeeksSortable trackId={track2.id} weeks={track2.weeks} palette={p} />
            <CertBanner title={track2.certificateTitle} description={track2.certificateDescription} palette={p} badgeImage={badge} />
          </>
        )}
        {!hasLastPageContent && <ResourcesSection data={data} />}
        <OutlineFooter data={data} page={2} />
      </Page>

      {hasLastPageContent && (
        <Page>
          <ContinuationHeader data={data} variant="roadmap" />
          {track3 && (
            <>
              <TrackBanner name={track3.name} weeksLabel={track3.weeksLabel} palette={p} />
              <TrackWeeksSortable trackId={track3.id} weeks={track3.weeks} palette={p} />
              <CertBanner title={track3.certificateTitle} description={track3.certificateDescription} palette={p} badgeImage={badge} />
            </>
          )}
          {extraTracks.map((track) => (
            <div key={track.id}>
              <TrackBanner name={track.name} weeksLabel={track.weeksLabel} palette={p} />
              <TrackWeeksSortable trackId={track.id} weeks={track.weeks} palette={p} />
              <CertBanner title={track.certificateTitle} description={track.certificateDescription} palette={p} badgeImage={badge} />
            </div>
          ))}
          <ResourcesSection data={data} />
          <OutlineFooter data={data} page={3} />
        </Page>
      )}
    </div>
  )
}
