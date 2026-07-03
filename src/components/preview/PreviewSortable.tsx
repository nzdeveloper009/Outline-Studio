import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import {
  SortableContext,
  useSortable,
  rectSortingStrategy,
  verticalListSortingStrategy,
  arrayMove,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical } from 'lucide-react'
import type { CSSProperties, ReactNode } from 'react'
import type { OutlineData, WeekModule, ResourceLink } from '../../types/outline'
import { useOutline } from '../../context/OutlineContext'
import { WeekBlock, ResourceChipView } from './shared'
import { weekIds, flatWeeksFromTracks } from '../../utils/pagination'

/** Merge a reordered visible subset back into the full ordered list */
function mergeReorderedSubset<T extends { id: string }>(full: T[], subset: T[], activeId: string, overId: string): T[] {
  const oldIndex = subset.findIndex((item) => item.id === activeId)
  const newIndex = subset.findIndex((item) => item.id === overId)
  if (oldIndex < 0 || newIndex < 0) return full
  const reordered = arrayMove(subset, oldIndex, newIndex)
  const visibleIds = new Set(subset.map((item) => item.id))
  let cursor = 0
  return full.map((item) => (visibleIds.has(item.id) ? reordered[cursor++] : item))
}

function DragHandle({ style, ...props }: { style?: CSSProperties } & Record<string, unknown>) {
  return (
    <button
      type="button"
      {...props}
      style={{
        background: '#6366f1',
        color: '#fff',
        border: 'none',
        borderRadius: 4,
        padding: 4,
        cursor: 'grab',
        display: 'flex',
        alignItems: 'center',
        zIndex: 5,
        ...style,
      }}
      title="Drag to reorder"
    >
      <GripVertical size={14} />
    </button>
  )
}

function SortableShell({
  id,
  children,
  editMode,
  handleStyle,
}: {
  id: string
  children: ReactNode
  editMode: boolean
  handleStyle?: CSSProperties
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id, disabled: !editMode })

  if (!editMode) return <>{children}</>

  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.65 : 1,
        position: 'relative',
        outline: '2px dashed #6366f1',
        outlineOffset: 2,
        borderRadius: 6,
      }}
    >
      <DragHandle style={{ position: 'absolute', left: -30, top: 8, ...handleStyle }} {...attributes} {...listeners} />
      {children}
    </div>
  )
}

export function SortableWeekBlock({
  week,
  trackId: _trackId,
  palette,
  showBorder,
}: {
  week: WeekModule
  trackId: string
  palette: OutlineData['palette']
  showBorder?: boolean
}) {
  const { ui } = useOutline()
  return (
    <SortableShell id={week.id} editMode={ui.previewEditMode}>
      <WeekBlock week={week} palette={palette} showBorder={showBorder} />
    </SortableShell>
  )
}

export function TrackWeeksSortable({
  trackId,
  weeks,
  palette,
}: {
  trackId: string
  weeks: WeekModule[]
  palette: OutlineData['palette']
}) {
  const { ui, reorderWeeks, data } = useOutline()
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 8 } }))

  const content = weeks.map((w, i) =>
    ui.previewEditMode ? (
      <SortableWeekBlock key={w.id} week={w} trackId={trackId} palette={palette} showBorder={i < weeks.length - 1} />
    ) : (
      <WeekBlock key={w.id} week={w} palette={palette} showBorder={i < weeks.length - 1} />
    ),
  )

  if (!ui.previewEditMode) return <>{content}</>

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={(e: DragEndEvent) => {
        const { active, over } = e
        if (!over || active.id === over.id) return
        const track = data.tracks.find((t) => t.id === trackId)
        if (!track) return
        const merged = mergeReorderedSubset(track.weeks, weeks, String(active.id), String(over.id))
        reorderWeeks(trackId, merged)
      }}
    >
      <SortableContext items={weeks.map((w) => w.id)} strategy={verticalListSortingStrategy}>
        {content}
      </SortableContext>
    </DndContext>
  )
}

/** Flat week list — reorder across all tracks (module numbers update globally) */
export function SortableFlatWeeks({
  weeks,
  renderWeek,
  columns = 1,
}: {
  weeks: WeekModule[]
  renderWeek: (week: WeekModule, index: number) => ReactNode
  columns?: 1 | 2 | 3
}) {
  const { ui, reorderGlobalWeeks, data } = useOutline()
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 8 } }))

  const items = weeks.map((w, i) =>
    ui.previewEditMode ? (
      <SortableShell key={w.id} id={w.id} editMode handleStyle={columns > 1 ? { left: 4, top: 4 } : undefined}>
        {renderWeek(w, i)}
      </SortableShell>
    ) : (
      <div key={w.id}>{renderWeek(w, i)}</div>
    ),
  )

  const gridStyle: CSSProperties =
    columns === 3
      ? { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }
      : columns === 2
        ? { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }
        : {}

  if (!ui.previewEditMode) {
    return columns > 1 ? <div style={gridStyle}>{items}</div> : <>{items}</>
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={(e: DragEndEvent) => {
        const { active, over } = e
        if (!over || active.id === over.id) return
        const fullIds = weekIds(flatWeeksFromTracks(data.tracks))
        const oldIndex = fullIds.indexOf(String(active.id))
        const newIndex = fullIds.indexOf(String(over.id))
        if (oldIndex < 0 || newIndex < 0) return
        reorderGlobalWeeks(arrayMove(fullIds, oldIndex, newIndex))
      }}
    >
      <SortableContext items={weeks.map((w) => w.id)} strategy={columns > 1 ? rectSortingStrategy : verticalListSortingStrategy}>
        {columns > 1 ? <div style={{ ...gridStyle, paddingLeft: ui.previewEditMode ? 8 : 0 }}>{items}</div> : <div style={{ paddingLeft: 8 }}>{items}</div>}
      </SortableContext>
    </DndContext>
  )
}

export function SortableTimelineWeeks({
  weeks,
  palette: p,
  deep = false,
}: {
  weeks: WeekModule[]
  palette: OutlineData['palette']
  deep?: boolean
}) {
  return (
    <SortableFlatWeeks
      weeks={weeks}
      columns={1}
      renderWeek={(week) => (
        <div style={{ position: 'relative', marginBottom: 14, paddingLeft: 28 }}>
          <div
            style={{
              position: 'absolute',
              left: 2,
              top: 4,
              width: 14,
              height: 14,
              borderRadius: '50%',
              background: deep ? p.deep : p.primary,
              border: '3px solid #fff',
              boxShadow: deep ? 'none' : `0 0 0 2px ${p.primary}`,
            }}
          />
          <div style={{ background: p.light, borderRadius: 8, padding: '10px 12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span style={{ fontSize: 12, fontWeight: 800, color: p.dark }}>{week.title}</span>
              <span style={{ fontSize: 8, fontWeight: 700, color: p.mid }}>{week.label}</span>
            </div>
            <p style={{ fontSize: 9, color: p.muted, margin: '4px 0' }}>{week.description}</p>
            <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
              {week.bullets.map((b, i) => (
                <li key={i} style={{ fontSize: 9, color: '#333' }}>▸ {b}</li>
              ))}
            </ul>
            <div style={{ marginTop: 4, display: 'flex', gap: 4, flexWrap: 'wrap' }}>
              {week.chips.map((c) => (
                <ResourceChipView key={c.id} chip={c} palette={p} />
              ))}
            </div>
          </div>
        </div>
      )}
    />
  )
}

export function SortableResourcesGrid({ data }: { data: OutlineData }) {
  const { ui, reorderResources } = useOutline()
  const p = data.palette
  const half = Math.ceil(data.resources.length / 2)
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 8 } }))

  const ResourceItem = ({ r }: { r: ResourceLink }) => {
    const sortable = ui.previewEditMode
    const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: r.id, disabled: !sortable })

    const style: CSSProperties = sortable
      ? { transform: CSS.Transform.toString(transform), transition, outline: '1px dashed #6366f1' }
      : {}

    return (
      <div ref={sortable ? setNodeRef : undefined} style={{ ...style, background: p.light, padding: '8px 10px', borderRadius: 4, marginBottom: 6, display: 'flex', gap: 6, alignItems: 'flex-start' }}>
        {sortable && (
          <button type="button" {...attributes} {...listeners} style={{ background: 'none', border: 'none', cursor: 'grab', padding: 0, color: p.mid }}>
            <GripVertical size={12} />
          </button>
        )}
        <div>
          <div style={{ fontSize: 10, fontWeight: 700, color: p.dark }}>
            <span style={{ color: p.mid }}>● </span>
            {r.title}
          </div>
          <a href={r.url} style={{ fontSize: 9, color: p.mid, textDecoration: 'none' }}>
            {r.url.replace(/^https?:\/\//, '')}
          </a>
        </div>
      </div>
    )
  }

  const grid = (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
      {[0, 1].map((col) => (
        <div key={col}>
          {data.resources.slice(col * half, (col + 1) * half).map((r) => (
            <ResourceItem key={r.id} r={r} />
          ))}
        </div>
      ))}
    </div>
  )

  if (!ui.previewEditMode) return grid

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={(e: DragEndEvent) => {
        const { active, over } = e
        if (!over || active.id === over.id) return
        const oldIndex = data.resources.findIndex((r) => r.id === active.id)
        const newIndex = data.resources.findIndex((r) => r.id === over.id)
        const next = [...data.resources]
        const [moved] = next.splice(oldIndex, 1)
        next.splice(newIndex, 0, moved)
        reorderResources(next)
      }}
    >
      <SortableContext items={data.resources.map((r) => r.id)} strategy={verticalListSortingStrategy}>
        {grid}
      </SortableContext>
    </DndContext>
  )
}
