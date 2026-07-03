import { useOutline } from '../../context/OutlineContext'
import { PRESET_PALETTES, FONTS } from '../../data/catalog'
import { Section, Tag } from '../ui/primitives'
import type { ColorPalette } from '../../types/outline'

const optionBtn = (active: boolean) =>
  `rounded-lg border px-2.5 py-2 text-left text-xs transition ${
    active
      ? 'editor-pick-active border-[var(--accent-border)] text-[var(--accent-text)]'
      : 'editor-pick text-[var(--text)]'
  }`

export function StylePanel() {
  const { data, update } = useOutline()

  const setColor = (key: keyof ColorPalette, value: string) => {
    update({ palette: { ...data.palette, [key]: value } })
  }

  return (
    <>
      <Section title="Color Palette" hint="Use presets or customize each color">
        <div className="mb-3 flex flex-wrap gap-1.5">
          {PRESET_PALETTES.map((p) => (
            <button
              key={p.name}
              type="button"
              title={p.name}
              onClick={() => update({ palette: { ...p.palette } })}
              className="editor-card flex items-center gap-1 rounded-full px-2 py-1 text-[10px] text-[var(--text)] hover:border-[var(--accent-border)]"
            >
              <span className="h-3 w-3 rounded-full" style={{ background: p.palette.primary }} />
              {p.name}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2">
          {(Object.keys(data.palette) as (keyof ColorPalette)[]).map((key) => (
            <label key={key} className="editor-card flex items-center gap-2 px-2 py-1.5">
              <input
                type="color"
                value={data.palette[key]}
                onChange={(e) => setColor(key, e.target.value)}
                className="h-6 w-6 cursor-pointer rounded border-0 bg-transparent"
              />
              <span className="editor-muted text-[10px] capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
            </label>
          ))}
        </div>
      </Section>

      <Section title="Typography & Size">
        <div className="space-y-3">
          <div>
            <p className="editor-label mb-2">Font family</p>
            <div className="grid grid-cols-2 gap-1.5">
              {FONTS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => update({ fontId: f.id })}
                  className={`flex items-center justify-between ${optionBtn(data.fontId === f.id)}`}
                >
                  <span>{f.name}</span>
                  {f.recommended && <Tag prominent>Rec</Tag>}
                  {!f.recommended && f.tag && <Tag color="indigo">{f.tag}</Tag>}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="editor-label mb-2">Page size</p>
            <div className="flex gap-2">
              {(['a4', 'letter'] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => update({ pageSize: s })}
                  className={`flex-1 py-2 font-medium uppercase ${optionBtn(data.pageSize === s)}`}
                >
                  {s}
                  {s === 'a4' && <span className="ml-1 text-[9px] opacity-60">recommended</span>}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
