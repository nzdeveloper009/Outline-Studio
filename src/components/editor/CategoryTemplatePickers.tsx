import { useState } from 'react'
import { Plus, Sparkles, Trash2 } from 'lucide-react'
import { useOutline } from '../../context/OutlineContext'
import { getAllCategories, getCategoryMeta, TEMPLATES } from '../../data/catalog'
import { Section, Tag } from '../ui/primitives'

const pickBtn = (active: boolean, extra = '') =>
  `editor-pick rounded-xl p-3 text-left transition ${active ? 'editor-pick-active ring-1 ring-[var(--accent-border)]' : ''} ${extra}`

export function CategoryPicker() {
  const { data, setCategory, addCustomCategory, removeCustomCategory } = useOutline()
  const [newName, setNewName] = useState('')
  const categories = getAllCategories()

  const handleAdd = () => {
    if (!newName.trim()) return
    addCustomCategory(newName)
    setNewName('')
  }

  return (
    <Section
      title="Workshop Category"
      hint="Pick a built-in category or add your own — colors & templates auto-generate from the name"
    >
      <div className="mb-3 space-y-2">
        <label className="editor-label block">Add custom category</label>
        <div className="flex gap-2">
          <input
            className="editor-input editor-input-sm flex-1"
            placeholder="e.g. Blockchain, Game Dev, UI/UX Design…"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          />
          <button
            type="button"
            onClick={handleAdd}
            disabled={!newName.trim()}
            className="flex shrink-0 items-center gap-1 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-bg)] px-3 py-2 text-xs font-semibold text-[var(--accent-text)] disabled:opacity-40"
          >
            <Plus size={14} /> Add
          </button>
        </div>
        <p className="editor-muted flex items-center gap-1 text-[10px]">
          <Sparkles size={11} className="text-[var(--accent)]" />
          Theme, icon & recommended templates are generated from your category name — no API key needed.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {categories.map((cat) => {
          const active = data.category === cat.id
          return (
            <div key={cat.id} className="relative">
              <button
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`${pickBtn(active)} w-full ${cat.custom ? 'pr-8' : ''}`}
              >
                <div className="mb-1 flex items-center gap-2">
                  <span className="text-lg">{cat.icon}</span>
                  <span className="editor-title text-xs font-semibold">{cat.shortName}</span>
                  {cat.custom && (
                    <span className="rounded bg-[var(--accent-bg)] px-1 py-0.5 text-[8px] font-bold uppercase text-[var(--accent-text)]">
                      Custom
                    </span>
                  )}
                </div>
                <p className="editor-muted text-[10px] leading-snug">{cat.description}</p>
                <div className="mt-2 flex gap-1">
                  {[cat.suggestedPalette.dark, cat.suggestedPalette.primary, cat.suggestedPalette.light].map(
                    (c) => (
                      <span key={c} className="h-3 w-3 rounded-full ring-1 ring-[var(--border)]" style={{ background: c }} />
                    ),
                  )}
                </div>
              </button>
              {cat.custom && (
                <button
                  type="button"
                  title="Remove custom category"
                  onClick={() => removeCustomCategory(cat.id)}
                  className="editor-muted absolute right-2 top-2 rounded p-1 hover:text-[var(--danger)]"
                >
                  <Trash2 size={12} />
                </button>
              )}
            </div>
          )
        })}
      </div>
    </Section>
  )
}

export function TemplatePicker() {
  const { data, update } = useOutline()
  const cat = getCategoryMeta(data.category)

  return (
    <Section title="Outline Template" hint="Pick a layout — ★ Recommended = best match for your category">
      <div className="grid grid-cols-2 gap-2">
        {TEMPLATES.map((tpl) => {
          const active = data.templateId === tpl.id
          const recommended = cat.recommendedTemplates.includes(tpl.id)
          return (
            <button
              key={tpl.id}
              type="button"
              onClick={() => update({ templateId: tpl.id })}
              className={pickBtn(
                active,
                `relative pt-8 ${recommended && !active ? 'border-emerald-500/40 bg-[var(--chip-green-bg)] hover:border-emerald-500/60' : ''}`,
              )}
            >
              {recommended && (
                <span className="absolute left-2 top-2 z-10">
                  <Tag prominent>Recommended</Tag>
                </span>
              )}
              <TemplateThumb id={tpl.id} palette={data.palette} />
              <p className="editor-title mt-2 text-xs font-semibold">{tpl.name}</p>
              <p className="editor-muted mt-0.5 text-[10px]">{tpl.description}</p>
            </button>
          )
        })}
      </div>
    </Section>
  )
}

function TemplateThumb({ id, palette }: { id: string; palette: { dark: string; primary: string; light: string; mid?: string } }) {
  return (
    <div className="h-16 overflow-hidden rounded-lg border border-[var(--border)] bg-white">
      {id === 'roadmap-classic' && (
        <div>
          <div className="h-5" style={{ background: palette.dark }} />
          <div className="h-1" style={{ background: palette.primary }} />
          <div className="flex gap-1 p-1">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-6 flex-1 rounded-sm" style={{ background: palette.light, borderTop: `2px solid ${palette.primary}` }} />
            ))}
          </div>
        </div>
      )}
      {id === 'modern-cards' && (
        <div className="flex flex-col gap-1 p-1.5">
          <div className="h-4 rounded-md shadow-sm" style={{ background: palette.primary }} />
          <div className="grid grid-cols-2 gap-1">
            <div className="h-5 rounded-md" style={{ background: palette.light }} />
            <div className="h-5 rounded-md" style={{ background: palette.light }} />
          </div>
        </div>
      )}
      {id === 'academic-clean' && (
        <div className="p-1.5">
          <div className="mb-1 h-2 w-2/3 bg-slate-800" />
          <div className="space-y-0.5">
            {[0, 1, 2].map((i) => <div key={i} className="h-1 bg-slate-200" />)}
          </div>
        </div>
      )}
      {id === 'timeline-pro' && (
        <div className="flex p-1.5">
          <div className="mr-1 w-1 rounded-full" style={{ background: palette.primary }} />
          <div className="flex-1 space-y-1">
            {[0, 1].map((i) => (
              <div key={i} className="h-4 rounded-sm" style={{ background: palette.light }} />
            ))}
          </div>
        </div>
      )}
      {id === 'magazine-bold' && (
        <div className="p-1.5">
          <div className="mb-1 h-5 rounded-sm" style={{ background: palette.dark }} />
          <div className="grid grid-cols-2 gap-1">
            <div className="h-4 rounded-sm" style={{ background: palette.light }} />
            <div className="h-4 rounded-sm" style={{ background: palette.light }} />
          </div>
        </div>
      )}
      {id === 'corporate-pro' && (
        <div className="flex h-full">
          <div className="w-2" style={{ background: palette.primary }} />
          <div className="flex-1 p-1.5 space-y-1">
            <div className="h-2 w-3/4 rounded-sm bg-slate-700" />
            <div className="h-3 rounded-sm" style={{ background: palette.light }} />
          </div>
        </div>
      )}
      {id === 'compact-grid' && (
        <div className="grid grid-cols-3 gap-0.5 p-1">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-4 rounded-sm" style={{ background: palette.light, borderTop: `2px solid ${palette.mid ?? palette.primary}` }} />
          ))}
        </div>
      )}
    </div>
  )
}
