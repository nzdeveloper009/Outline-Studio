import { useOutline } from '../../context/OutlineContext'
import { getPresetsForCategory } from '../../data/modulePresets'
import { getCategoryMeta } from '../../data/catalog'
import { Section } from '../ui/primitives'

export function ModuleLibrary() {
  const { data, insertPresetWeek } = useOutline()
  const cat = getCategoryMeta(data.category)
  const presets = getPresetsForCategory(data.category, cat)
  const firstTrackId = data.tracks[0]?.id

  return (
    <Section title="Module Library" hint="Preset modules for your category — click to add to first track">
      <div className="space-y-2">
        {presets.map((preset) => (
          <button
            key={preset.id}
            type="button"
            disabled={!firstTrackId}
            onClick={() => firstTrackId && insertPresetWeek(firstTrackId, preset)}
            className="editor-pick w-full rounded-xl p-3 text-left transition disabled:opacity-40"
          >
            <p className="editor-title text-xs font-semibold">{preset.title}</p>
            <p className="editor-muted text-[10px]">{preset.label}</p>
            <p className="editor-muted mt-1 line-clamp-2 text-[10px]">{preset.description}</p>
          </button>
        ))}
      </div>
      <p className="editor-muted mt-2 text-[10px]">Adds to the first certificate track. Drag to reorder after adding.</p>
    </Section>
  )
}
