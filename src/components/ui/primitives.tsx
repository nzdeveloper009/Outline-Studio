import type { ReactNode } from 'react'

export function Section({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
      <div className="mb-3">
        <h3 className="font-display text-sm font-semibold text-[var(--text)]">{title}</h3>
        {hint && <p className="editor-muted mt-0.5 text-xs">{hint}</p>}
      </div>
      {children}
    </section>
  )
}

export function Field({
  label,
  value,
  onChange,
  placeholder,
  multiline,
  type = 'text',
}: {
  label: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
  multiline?: boolean
  type?: string
}) {
  const cls =
    'editor-input placeholder:text-[var(--text-muted)] focus:border-[var(--accent-border)] focus:outline-none focus:ring-2 focus:ring-[color-mix(in_srgb,var(--accent)_18%,transparent)]'

  return (
    <label className="block space-y-1.5">
      <span className="editor-label">{label}</span>
      {multiline ? (
        <textarea
          className={`${cls} min-h-[72px] resize-y`}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={3}
        />
      ) : (
        <input
          className={cls}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
        />
      )}
    </label>
  )
}

export function Tag({ children, color = 'indigo', prominent }: { children: ReactNode; color?: string; prominent?: boolean }) {
  if (prominent) {
    return (
      <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white shadow-md shadow-emerald-500/40 ring-2 ring-emerald-300/60">
        ★ {children}
      </span>
    )
  }
  const colors: Record<string, string> = {
    indigo: 'border-[var(--accent-border)] bg-[var(--chip-indigo-bg)] text-[var(--chip-indigo-text)]',
    green: 'border-emerald-500/40 bg-[var(--chip-green-bg)] text-[var(--chip-green-text)]',
    amber: 'border-amber-500/30 bg-[var(--chip-amber-bg)] text-[var(--chip-amber-text)]',
  }
  return (
    <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${colors[color] ?? colors.indigo}`}>
      {children}
    </span>
  )
}

export function ImageUpload({
  label,
  value,
  onChange,
  hint,
}: {
  label: string
  value: string | null
  onChange: (v: string | null) => void
  hint?: string
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="editor-label">{label}</span>
        {value && (
          <button
            type="button"
            onClick={() => onChange(null)}
            className="text-[10px] text-[var(--danger)] hover:text-[var(--danger-hover)]"
          >
            Remove
          </button>
        )}
      </div>
      {hint && <p className="editor-muted text-[10px]">{hint}</p>}
      <label className="editor-btn-dashed flex cursor-pointer flex-col items-center justify-center rounded-xl px-4 py-5 transition hover:bg-[var(--accent-bg)]">
        {value ? (
          <img src={value} alt="" className="max-h-20 max-w-full rounded-lg object-contain" />
        ) : (
          <span className="editor-muted text-xs">Click to upload image</span>
        )}
        <input
          type="file"
          accept="image/*"
          className="hidden"
          onChange={async (e) => {
            const file = e.target.files?.[0]
            if (!file) return
            const { readFileAsDataUrl } = await import('../../utils/helpers')
            onChange(await readFileAsDataUrl(file))
          }}
        />
      </label>
    </div>
  )
}
