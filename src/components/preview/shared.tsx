import type { CSSProperties, ReactNode } from 'react'
import type { OutlineData, ResourceChip, WeekModule } from '../../types/outline'
import { getCategoryMeta } from '../../data/catalog'
import { getFontFamily } from '../../utils/helpers'

export function useOutlineStyles(data: OutlineData): CSSProperties {
  return {
    fontFamily: getFontFamily(data.fontId),
    direction: data.textDirection,
    textAlign: data.textDirection === 'rtl' ? 'right' : 'left',
    '--c-dark': data.palette.dark,
    '--c-primary': data.palette.primary,
    '--c-mid': data.palette.mid,
    '--c-deep': data.palette.deep,
    '--c-light': data.palette.light,
    '--c-muted': data.palette.muted,
    '--c-light-text': data.palette.lightText,
  } as CSSProperties
}

export function CategoryLogo({ data, size = 48 }: { data: OutlineData; size?: number }) {
  const cat = getCategoryMeta(data.category)
  if (data.images.logo) {
    return <img src={data.images.logo} alt="" style={{ height: size, maxWidth: size * 1.5, objectFit: 'contain' }} />
  }
  return <span style={{ fontSize: size * 0.7 }}>{cat.icon}</span>
}

export function ResourceChipView({ chip, palette }: { chip: ResourceChip; palette: OutlineData['palette'] }) {
  return (
    <a
      href={chip.url}
      target="_blank"
      rel="noreferrer"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 4,
        padding: '3px 10px',
        borderRadius: 6,
        background: palette.light,
        color: palette.mid,
        fontSize: 10,
        fontWeight: 700,
        textDecoration: 'none',
      }}
    >
      ⚡ {chip.label}
    </a>
  )
}

export function WeekNumberBadge({
  value,
  palette,
  size = 'md',
  background = 'dark',
  borderRadius,
}: {
  value: number | string
  palette: OutlineData['palette']
  size?: 'sm' | 'md' | 'lg'
  background?: 'dark' | 'primary'
  borderRadius?: number
}) {
  const box = size === 'sm' ? 20 : size === 'lg' ? 28 : 24
  const fontSize = size === 'sm' ? 10 : size === 'lg' ? 12 : 11
  const digits = String(value).length
  const bg = background === 'primary' ? palette.primary : palette.dark

  return (
    <span
      className="week-number-badge"
      data-week-number-badge=""
      data-badge-size={box}
      aria-hidden
      style={{
        position: 'relative',
        display: 'inline-block',
        width: digits > 1 ? 'auto' : box,
        minWidth: box,
        height: box,
        flexShrink: 0,
        boxSizing: 'border-box',
        paddingLeft: digits > 1 ? 5 : 0,
        paddingRight: digits > 1 ? 5 : 0,
        background: bg,
        borderRadius: borderRadius ?? (size === 'md' ? 6 : 4),
        overflow: 'hidden',
        verticalAlign: 'middle',
        direction: 'ltr',
      }}
    >
      <span
        className="week-number-badge__label"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          color: '#fff',
          fontFamily: 'Arial, Helvetica, sans-serif',
          fontWeight: 700,
          fontSize,
          lineHeight: 1,
          fontVariantNumeric: 'tabular-nums',
          whiteSpace: 'nowrap',
          margin: 0,
          padding: 0,
        }}
      >
        {value}
      </span>
    </span>
  )
}

export function WeekBlock({
  week,
  palette,
  showBorder = true,
}: {
  week: WeekModule
  palette: OutlineData['palette']
  showBorder?: boolean
}) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '36px 1fr',
        gap: 12,
        padding: '8px 0',
        borderBottom: showBorder ? '1px solid #E3E8E5' : 'none',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <WeekNumberBadge value={week.number} palette={palette} size="lg" />
      </div>
      <div>
        <div style={{ fontSize: 14, fontWeight: 800, color: palette.dark }}>{week.title}</div>
        <div style={{ fontSize: 8, fontWeight: 700, color: palette.mid, letterSpacing: '0.06em', marginTop: 2 }}>
          {week.label}
        </div>
        <div style={{ fontSize: 10, color: palette.muted, marginTop: 4, lineHeight: 1.4 }}>{week.description}</div>
        <ul style={{ margin: '6px 0', padding: 0, listStyle: 'none' }}>
          {week.bullets.map((b, i) => (
            <li key={i} style={{ fontSize: 10, color: '#333', paddingLeft: 12, position: 'relative', marginBottom: 2 }}>
              <span style={{ position: 'absolute', left: 0, color: palette.primary, fontWeight: 700 }}>•</span>
              {b}
            </li>
          ))}
        </ul>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 4 }}>
          {week.chips.map((c) => (
            <ResourceChipView key={c.id} chip={c} palette={palette} />
          ))}
        </div>
      </div>
    </div>
  )
}

export function CertBanner({
  title,
  description,
  palette,
  badgeImage,
}: {
  title: string
  description?: string
  palette: OutlineData['palette']
  badgeImage?: string | null
}) {
  return (
    <div style={{ margin: '10px 0' }}>
      <div
        style={{
          background: palette.dark,
          color: '#fff',
          padding: '10px 16px',
          borderRadius: 4,
          fontWeight: 800,
          fontSize: 12,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}
      >
        {badgeImage ? (
          <img src={badgeImage} alt="" style={{ width: 22, height: 22, objectFit: 'contain' }} />
        ) : (
          <span style={{ color: palette.primary }}>✔</span>
        )}
        {title}
      </div>
      {description && (
        <div style={{ fontSize: 10, color: palette.muted, marginTop: 4, paddingLeft: 4 }}>{description}</div>
      )}
    </div>
  )
}

export function TrackBanner({ name, weeksLabel, palette }: { name: string; weeksLabel: string; palette: OutlineData['palette'] }) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: palette.primary,
        color: '#fff',
        padding: '8px 14px',
        borderRadius: 4,
        margin: '12px 0 8px',
        fontWeight: 800,
        fontSize: 11,
      }}
    >
      <span>{name}</span>
      <span style={{ color: palette.dark, fontSize: 10 }}>{weeksLabel}</span>
    </div>
  )
}

export function OutlineFooter({ data, page }: { data: OutlineData; page: number }) {
  return (
    <div
      style={{
        borderTop: '1px solid #ddd',
        paddingTop: 8,
        marginTop: 16,
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: 9,
        color: '#8A9A92',
      }}
    >
      <span>
        {data.title} Workshop 2026 · {data.footerOrg}
      </span>
      <span>Page {page}</span>
    </div>
  )
}

export function Page({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <div
      data-outline-page
      className="outline-page"
      style={{
        width: 794,
        maxWidth: 794,
        minHeight: 1123,
        background: '#fff',
        padding: '32px 36px',
        boxShadow: '0 4px 24px rgba(0,0,0,0.12)',
        marginBottom: 24,
        boxSizing: 'border-box',
        overflow: 'hidden',
        ...style,
      }}
    >
      {children}
    </div>
  )
}

export function InstructorLine({ data }: { data: OutlineData }) {
  if (!data.instructor.enabled) return null
  const p = data.palette
  return (
    <div style={{ fontSize: 9, color: p.lightText, marginTop: 6, lineHeight: 1.5 }}>
      <span style={{ fontWeight: 700, color: '#fff' }}>{data.instructor.name}</span>
      {data.instructor.email && <> · {data.instructor.email}</>}
      {data.instructor.linkedin && (
        <> · <a href={data.instructor.linkedin} style={{ color: p.primary, textDecoration: 'none' }}>LinkedIn</a></>
      )}
    </div>
  )
}
