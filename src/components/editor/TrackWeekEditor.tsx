import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import {
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical, Plus, Trash2, ChevronDown, ChevronUp, Link2, Copy } from 'lucide-react'
import { useState } from 'react'
import { useOutline } from '../../context/OutlineContext'
import { Section, Field } from '../ui/primitives'
import type { WeekModule } from '../../types/outline'

function SortableWeek({
  week,
  trackId,
  expanded,
  onToggle,
}: {
  week: WeekModule
  trackId: string
  expanded: boolean
  onToggle: () => void
}) {
  const {
    updateWeek,
    removeWeek,
    duplicateWeek,
    addBullet,
    removeBullet,
    updateBullet,
    addChip,
    removeChip,
    updateChip,
  } = useOutline()

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: week.id,
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="editor-card overflow-hidden"
    >
      <div className="flex items-center gap-2 border-b border-[var(--border)] px-2 py-2">
        <button
          type="button"
          className="editor-muted cursor-grab touch-none rounded p-1 hover:text-[var(--text)] active:cursor-grabbing"
          {...attributes}
          {...listeners}
        >
          <GripVertical size={16} />
        </button>
        <span
          className="week-number-badge relative inline-block shrink-0 rounded-md text-white"
          data-week-number-badge=""
          style={{
            background: 'var(--track-color, #333)',
            width: String(week.number).length > 1 ? 'auto' : 24,
            minWidth: 24,
            height: 24,
            padding: String(week.number).length > 1 ? '0 5px' : 0,
          }}
        >
          <span
            className="week-number-badge__label"
            style={{
              fontSize: 11,
              fontWeight: 700,
              fontFamily: 'Arial, Helvetica, sans-serif',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {week.number}
          </span>
        </span>
        <button type="button" onClick={onToggle} className="min-w-0 flex-1 text-left">
          <p className="editor-title truncate text-xs font-semibold">{week.title}</p>
          <p className="editor-muted truncate text-[10px]">{week.label}</p>
        </button>
        <button type="button" onClick={onToggle} className="editor-muted p-1">
          {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
        <button
          type="button"
          onClick={() => duplicateWeek(trackId, week.id)}
          title="Duplicate module"
          className="editor-muted p-1 hover:text-[var(--link)]"
        >
          <Copy size={14} />
        </button>
        <button
          type="button"
          onClick={() => removeWeek(trackId, week.id)}
          className="editor-muted p-1 hover:text-[var(--danger)]"
        >
          <Trash2 size={14} />
        </button>
      </div>

      {expanded && (
        <div className="space-y-3 p-3">
          <Field label="Title" value={week.title} onChange={(v) => updateWeek(trackId, week.id, { title: v })} />
          <Field label="Label" value={week.label} onChange={(v) => updateWeek(trackId, week.id, { label: v })} />
          <Field label="Description" value={week.description} onChange={(v) => updateWeek(trackId, week.id, { description: v })} multiline />

          <div>
            <p className="editor-label mb-1.5">Bullet topics</p>
            <div className="space-y-1">
              {week.bullets.map((b, i) => (
                <div key={i} className="flex gap-1">
                  <input
                    className="editor-input editor-input-sm flex-1"
                    value={b}
                    onChange={(e) => updateBullet(trackId, week.id, i, e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => removeBullet(trackId, week.id, i)}
                    className="editor-muted rounded-lg px-2 hover:text-[var(--danger)]"
                  >
                    ×
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => addBullet(trackId, week.id)}
                className="editor-link text-[10px]"
              >
                + Add bullet
              </button>
            </div>
          </div>

          <div>
            <p className="editor-label mb-1.5 flex items-center gap-1">
              <Link2 size={12} /> Resource chips (hyperlinks)
            </p>
            <div className="space-y-1.5">
              {week.chips.map((chip) => (
                <div key={chip.id} className="editor-card-inner flex gap-1 p-1.5">
                  <input
                    className="editor-input editor-input-sm flex-1 text-[11px]"
                    value={chip.label}
                    onChange={(e) => updateChip(trackId, week.id, chip.id, { label: e.target.value })}
                    placeholder="Label"
                  />
                  <input
                    className="editor-input editor-input-sm flex-1 text-[11px] text-[var(--link)]"
                    value={chip.url}
                    onChange={(e) => updateChip(trackId, week.id, chip.id, { url: e.target.value })}
                    placeholder="URL"
                  />
                  <button
                    type="button"
                    onClick={() => removeChip(trackId, week.id, chip.id)}
                    className="editor-muted px-1 hover:text-[var(--danger)]"
                  >
                    ×
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => addChip(trackId, week.id)}
                className="editor-link text-[10px]"
              >
                + Add resource chip
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export function TrackWeekEditor() {
  const { data, reorderWeeks, addWeek, updateTrack } = useOutline()
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  return (
    <div className="space-y-4">
      {data.tracks.map((track) => (
        <Section
          key={track.id}
          title={track.name.replace(' CERTIFICATE TRACK', '')}
          hint={`${track.weeks.length} modules · drag to reorder`}
        >
          <div className="mb-3 space-y-2">
            <Field
              label="Track banner title"
              value={track.name}
              onChange={(v) => updateTrack(track.id, { name: v })}
            />
            <Field
              label="Weeks label"
              value={track.weeksLabel}
              onChange={(v) => updateTrack(track.id, { weeksLabel: v })}
            />
            <Field
              label="Certificate title"
              value={track.certificateTitle}
              onChange={(v) => updateTrack(track.id, { certificateTitle: v })}
            />
            <Field
              label="Certificate description"
              value={track.certificateDescription}
              onChange={(v) => updateTrack(track.id, { certificateDescription: v })}
              multiline
            />
          </div>

          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={(event: DragEndEvent) => {
              const { active, over } = event
              if (!over || active.id === over.id) return
              const oldIndex = track.weeks.findIndex((w) => w.id === active.id)
              const newIndex = track.weeks.findIndex((w) => w.id === over.id)
              const reordered = [...track.weeks]
              const [moved] = reordered.splice(oldIndex, 1)
              reordered.splice(newIndex, 0, moved)
              reorderWeeks(track.id, reordered)
            }}
          >
            <SortableContext items={track.weeks.map((w) => w.id)} strategy={verticalListSortingStrategy}>
              <div className="space-y-2" style={{ '--track-color': data.palette.dark } as React.CSSProperties}>
                {track.weeks.map((week) => (
                  <SortableWeek
                    key={week.id}
                    week={week}
                    trackId={track.id}
                    expanded={expandedId === week.id}
                    onToggle={() => setExpandedId(expandedId === week.id ? null : week.id)}
                  />
                ))}
              </div>
            </SortableContext>
          </DndContext>

          <button
            type="button"
            onClick={() => addWeek(track.id)}
            className="editor-btn-dashed mt-2 flex w-full items-center justify-center gap-1 rounded-xl py-2.5 text-xs"
          >
            <Plus size={14} /> Add module
          </button>
        </Section>
      ))}
    </div>
  )
}
