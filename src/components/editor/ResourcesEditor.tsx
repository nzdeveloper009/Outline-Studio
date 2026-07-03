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
import { v4 as uuid } from 'uuid'
import { Plus, Trash2, GripVertical } from 'lucide-react'
import { useOutline } from '../../context/OutlineContext'
import { Section, Field } from '../ui/primitives'
import type { ResourceLink } from '../../types/outline'

const inlineInput = 'editor-input editor-input-sm w-full'

function SortableResource({ resource }: { resource: ResourceLink }) {
  const { data, update } = useOutline()
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: resource.id })

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.5 : 1 }}
      className="editor-card flex gap-2 p-2"
    >
      <button type="button" className="editor-muted cursor-grab touch-none self-start p-1 hover:text-[var(--text)]" {...attributes} {...listeners}>
        <GripVertical size={14} />
      </button>
      <div className="flex-1 space-y-1.5">
        <input
          className={inlineInput}
          value={resource.title}
          onChange={(e) =>
            update({ resources: data.resources.map((x) => (x.id === resource.id ? { ...x, title: e.target.value } : x)) })
          }
          placeholder="Link title"
        />
        <input
          className={`${inlineInput} text-[var(--link)]`}
          value={resource.url}
          onChange={(e) =>
            update({ resources: data.resources.map((x) => (x.id === resource.id ? { ...x, url: e.target.value } : x)) })
          }
          placeholder="https://"
        />
      </div>
      <button
        type="button"
        onClick={() => update({ resources: data.resources.filter((x) => x.id !== resource.id) })}
        className="editor-muted self-start rounded-lg p-1.5 hover:text-[var(--danger)]"
      >
        <Trash2 size={14} />
      </button>
    </div>
  )
}

export function ResourcesEditor() {
  const { data, reorderResources } = useOutline()
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  return (
    <Section title="Connect & Resources" hint="Drag to reorder footer links">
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
          <div className="space-y-2">
            {data.resources.map((r) => (
              <SortableResource key={r.id} resource={r} />
            ))}
          </div>
        </SortableContext>
      </DndContext>
      <button
        type="button"
        onClick={() => reorderResources([...data.resources, { id: uuid(), title: 'New Resource', url: 'https://' }])}
        className="editor-btn-dashed mt-2 flex w-full items-center justify-center gap-1 rounded-xl py-2 text-xs"
      >
        <Plus size={14} /> Add resource link
      </button>
    </Section>
  )
}

export function LevelCardsEditor() {
  const { data, update } = useOutline()
  const track = data.tracks[0]
  if (!track?.levelCards.length) return null

  return (
    <Section title="Level Summary Cards" hint="Beginner / Intermediate / Advanced cards on page 1">
      <div className="space-y-2">
        {track.levelCards.map((card, i) => (
          <div key={i} className="editor-card space-y-2 p-3">
            <Field label="Level" value={card.title} onChange={(v) => {
              const cards = [...track.levelCards]
              cards[i] = { ...cards[i], title: v }
              update({ tracks: data.tracks.map((t, ti) => (ti === 0 ? { ...t, levelCards: cards } : t)) })
            }} />
            <Field label="After" value={card.after} onChange={(v) => {
              const cards = [...track.levelCards]
              cards[i] = { ...cards[i], after: v }
              update({ tracks: data.tracks.map((t, ti) => (ti === 0 ? { ...t, levelCards: cards } : t)) })
            }} />
            <Field label="Description" value={card.description} onChange={(v) => {
              const cards = [...track.levelCards]
              cards[i] = { ...cards[i], description: v }
              update({ tracks: data.tracks.map((t, ti) => (ti === 0 ? { ...t, levelCards: cards } : t)) })
            }} />
          </div>
        ))}
      </div>
    </Section>
  )
}
