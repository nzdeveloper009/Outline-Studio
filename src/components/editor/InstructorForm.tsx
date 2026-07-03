import { useOutline } from '../../context/OutlineContext'
import { Section, Field, ImageUpload } from '../ui/primitives'

const dirBtn = (active: boolean) =>
  `flex-1 rounded-xl border py-2.5 text-xs font-semibold uppercase transition ${
    active
      ? 'editor-pick-active border-[var(--accent-border)] text-[var(--accent-text)]'
      : 'editor-pick text-[var(--text-muted)]'
  }`

export function InstructorForm() {
  const { data, update } = useOutline()
  const inst = data.instructor

  return (
    <Section title="Instructor Block" hint="Shown in outline header when enabled">
      <label className="mb-3 flex cursor-pointer items-center gap-2">
        <input
          type="checkbox"
          checked={inst.enabled}
          onChange={(e) => update({ instructor: { ...inst, enabled: e.target.checked } })}
          className="rounded border-[var(--border)] accent-[var(--accent)]"
        />
        <span className="editor-label">Show instructor in outline</span>
      </label>
      {inst.enabled && (
        <div className="space-y-3">
          <Field label="Name" value={inst.name} onChange={(v) => update({ instructor: { ...inst, name: v } })} />
          <Field label="Email" value={inst.email} onChange={(v) => update({ instructor: { ...inst, email: v } })} type="email" />
          <Field label="LinkedIn URL" value={inst.linkedin} onChange={(v) => update({ instructor: { ...inst, linkedin: v } })} />
        </div>
      )}
    </Section>
  )
}

export function CertificateBadgeUpload() {
  const { data, update } = useOutline()

  return (
    <Section title="Certificate Badge" hint="Optional image on certificate banners">
      <ImageUpload
        label="Certificate badge image"
        hint="Shown beside certificate titles (optional)"
        value={data.images.certificateBadge}
        onChange={(certificateBadge) => update({ images: { ...data.images, certificateBadge } })}
      />
    </Section>
  )
}

export function LanguagePanel() {
  const { data, update } = useOutline()

  return (
    <Section title="Language & Direction" hint="Urdu / RTL support for UOG workshops">
      <div className="flex gap-2">
        {(['ltr', 'rtl'] as const).map((dir) => (
          <button
            key={dir}
            type="button"
            onClick={() => {
              update({
                textDirection: dir,
                fontId: dir === 'rtl' ? 'noto-nastaliq' : data.fontId === 'noto-nastaliq' ? 'inter' : data.fontId,
              })
            }}
            className={dirBtn(data.textDirection === dir)}
          >
            {dir === 'ltr' ? 'English (LTR)' : 'Urdu (RTL)'}
          </button>
        ))}
      </div>
      {data.textDirection === 'rtl' && (
        <p className="mt-2 text-[10px] text-[var(--chip-green-text)]">RTL enabled — Noto Nastaliq Urdu font recommended</p>
      )}
    </Section>
  )
}
