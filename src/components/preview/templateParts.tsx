import type { CSSProperties, ReactNode } from 'react'
import type { OutlineData } from '../../types/outline'
import { CategoryLogo } from './shared'
import { SortableResourcesGrid } from './PreviewSortable'

export type HeaderVariant = 'roadmap' | 'modern' | 'academic' | 'timeline' | 'magazine' | 'corporate' | 'compact'

export function ResourcesSection({ data }: { data: OutlineData }) {
  const p = data.palette
  if (data.resources.length === 0) return null
  return (
    <div style={{ marginTop: 12 }}>
      <div style={{ background: p.dark, color: '#fff', padding: '8px 14px', borderRadius: 4, fontWeight: 800, fontSize: 11, marginBottom: 8 }}>
        CONNECT & OFFICIAL RESOURCES
      </div>
      <SortableResourcesGrid data={data} />
    </div>
  )
}

export function WhatsAppBlock({ data, compact }: { data: OutlineData; compact?: boolean }) {
  if (!data.whatsapp.enabled) return null
  const p = data.palette
  if (compact) {
    return (
      <div style={{ background: p.dark, color: '#fff', borderRadius: 8, padding: 12, marginTop: 12, display: 'flex', gap: 12, fontSize: 10 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 800 }}>{data.whatsapp.groupTitle}</div>
          <a href={data.whatsapp.groupUrl} style={{ color: p.primary }}>Join group →</a>
        </div>
        {data.whatsapp.qrImage && <img src={data.whatsapp.qrImage} alt="" style={{ width: 56, height: 56, borderRadius: 4 }} />}
      </div>
    )
  }
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', background: p.dark, borderRadius: 6, padding: 14, marginBottom: 12, gap: 12 }}>
      <div>
        <div style={{ fontSize: 8, fontWeight: 700, color: p.primary, letterSpacing: '0.08em' }}>JOIN THE COMMUNITY</div>
        <div style={{ fontSize: 13, fontWeight: 800, color: '#fff', marginTop: 4 }}>{data.whatsapp.groupTitle}</div>
        <div style={{ fontSize: 9, color: p.lightText, marginTop: 4 }}>Scan the QR code or tap below for session reminders, resources & updates.</div>
        <a href={data.whatsapp.groupUrl} style={{ fontSize: 10, fontWeight: 700, color: p.primary, textDecoration: 'none', display: 'block', marginTop: 8 }}>
          &gt; Tap to open the WhatsApp group
        </a>
      </div>
      {data.whatsapp.qrImage && (
        <img src={data.whatsapp.qrImage} alt="QR" style={{ width: 72, height: 72, background: '#fff', padding: 4, borderRadius: 4 }} />
      )}
    </div>
  )
}

export function ContinuationHeader({ data, variant }: { data: OutlineData; variant: HeaderVariant }) {
  const p = data.palette
  switch (variant) {
    case 'roadmap':
      return (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: p.dark, padding: '10px 14px', borderRadius: 4, marginBottom: 10 }}>
          <span style={{ color: '#fff', fontWeight: 700, fontSize: 11 }}>
            <span style={{ color: p.primary }}>● </span>
            {data.title} Workshop 2026
          </span>
          <span style={{ color: p.primary, fontSize: 10 }}>Learning Roadmap</span>
        </div>
      )
    case 'modern':
      return (
        <div style={{ textAlign: 'center', paddingBottom: 16, marginBottom: 12, borderBottom: `2px solid ${p.primary}` }}>
          <CategoryLogo data={data} size={36} />
          <div style={{ fontSize: 16, fontWeight: 800, color: p.dark, marginTop: 8 }}>{data.title}</div>
          <div style={{ fontSize: 10, color: p.primary, fontWeight: 600 }}>{data.subtitle} · continued</div>
        </div>
      )
    case 'academic':
      return (
        <div style={{ borderBottom: `2px solid ${p.dark}`, paddingBottom: 10, marginBottom: 16, textAlign: 'center' }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: p.dark }}>{data.title}</div>
          <div style={{ fontSize: 10, fontStyle: 'italic', color: p.mid }}>{data.subtitle} — continued</div>
        </div>
      )
    case 'timeline':
      return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16, paddingBottom: 12, borderBottom: `3px solid ${p.primary}` }}>
          <CategoryLogo data={data} size={32} />
          <div>
            <div style={{ fontSize: 14, fontWeight: 800, color: p.dark }}>{data.title}</div>
            <div style={{ fontSize: 9, color: p.mid }}>Timeline · continued</div>
          </div>
        </div>
      )
    case 'magazine':
      return (
        <div style={{ marginBottom: 16 }}>
          <div style={{ background: p.dark, padding: '12px 16px', borderRadius: 4, color: '#fff' }}>
            <div style={{ fontSize: 14, fontWeight: 900 }}>{data.title}</div>
            <div style={{ fontSize: 9, color: p.primary }}>continued</div>
          </div>
          <div style={{ height: 3, background: p.primary, marginTop: 2 }} />
        </div>
      )
    case 'corporate':
      return (
        <div style={{ display: 'flex', marginBottom: 16, borderBottom: `2px solid ${p.light}` }}>
          <div style={{ width: 6, background: p.primary, marginRight: 12 }} />
          <div style={{ paddingBottom: 10 }}>
            <div style={{ fontSize: 14, fontWeight: 800, color: p.dark }}>{data.title}</div>
            <div style={{ fontSize: 9, color: p.mid }}>{data.subtitle} · continued</div>
          </div>
        </div>
      )
    case 'compact':
      return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12, paddingBottom: 8, borderBottom: `2px solid ${p.primary}` }}>
          <CategoryLogo data={data} size={24} />
          <div style={{ fontSize: 12, fontWeight: 800, color: p.dark }}>{data.title} <span style={{ fontWeight: 400, color: p.mid, fontSize: 10 }}>· continued</span></div>
        </div>
      )
  }
}

export function FullHeaderModern({ data }: { data: OutlineData }) {
  const p = data.palette
  return (
    <div style={{ textAlign: 'center', padding: '20px 0 24px' }}>
      <CategoryLogo data={data} size={56} />
      <h1 style={{ fontSize: 28, fontWeight: 800, color: p.dark, margin: '12px 0 4px' }}>{data.title}</h1>
      <p style={{ fontSize: 14, fontWeight: 600, color: p.primary, margin: 0 }}>{data.subtitle}</p>
      <p style={{ fontSize: 10, color: p.muted, marginTop: 8 }}>{data.organization}</p>
      <p style={{ fontSize: 10, color: p.muted }}>{data.schedule}</p>
      {data.instructor.enabled && (
        <p style={{ fontSize: 9, color: p.muted, marginTop: 4 }}>
          Instructor: {data.instructor.name}
        </p>
      )}
    </div>
  )
}

export function CorporatePageShell({
  children,
  sidebarColor,
  style,
}: {
  data: OutlineData
  children: ReactNode
  sidebarColor: string
  style?: CSSProperties
}) {
  return (
    <div style={{ padding: 0, display: 'flex', minHeight: 1123, ...style }}>
      <div style={{ width: 48, background: sidebarColor, flexShrink: 0 }} />
      <div style={{ flex: 1, padding: '28px 32px 24px', minWidth: 0 }}>{children}</div>
    </div>
  )
}

export function LevelCardsRow({ data }: { data: OutlineData }) {
  const p = data.palette
  const cards = data.tracks[0]?.levelCards ?? []
  if (!cards.length) return null
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginBottom: 12 }}>
      {cards.map((card, i) => (
        <div key={i} style={{ background: p.light, borderTop: `3px solid ${[p.primary, p.mid, p.deep][i]}`, padding: '10px 12px', borderRadius: 4 }}>
          <div style={{ fontSize: 11, fontWeight: 800, color: p.dark }}>{card.title}</div>
          <div style={{ fontSize: 7, fontWeight: 700, color: p.mid, marginTop: 2 }}>{card.after}</div>
          <div style={{ fontSize: 9, color: p.muted, marginTop: 4 }}>{card.description}</div>
        </div>
      ))}
    </div>
  )
}
