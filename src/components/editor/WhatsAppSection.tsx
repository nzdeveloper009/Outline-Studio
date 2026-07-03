import { useOutline } from '../../context/OutlineContext'
import { Section, Field, ImageUpload } from '../ui/primitives'

export function WhatsAppSection() {
  const { data, update, refreshWhatsAppQr } = useOutline()
  const wa = data.whatsapp

  return (
    <Section title="WhatsApp Community" hint="Optional — QR auto-generates from group URL">
      <label className="mb-3 flex cursor-pointer items-center gap-2">
        <input
          type="checkbox"
          checked={wa.enabled}
          onChange={(e) => update({ whatsapp: { ...wa, enabled: e.target.checked } })}
          className="rounded border-[var(--border)] accent-[var(--accent)]"
        />
        <span className="editor-label">Show WhatsApp section in outline</span>
      </label>

      {wa.enabled && (
        <div className="space-y-3">
          <Field label="Group title" value={wa.groupTitle} onChange={(v) => update({ whatsapp: { ...wa, groupTitle: v } })} />
          <Field label="Group link (URL)" value={wa.groupUrl} onChange={(v) => update({ whatsapp: { ...wa, groupUrl: v } })} type="url" />
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={wa.autoGenerateQr}
              onChange={(e) => update({ whatsapp: { ...wa, autoGenerateQr: e.target.checked } })}
              className="rounded border-[var(--border)] accent-emerald-600"
            />
            <span className="editor-label">Auto-generate QR from URL</span>
          </label>
          {wa.qrImage && (
            <div className="editor-card flex items-center gap-3 p-3">
              <img src={wa.qrImage} alt="QR" className="h-16 w-16 rounded bg-white p-1" />
              <button type="button" onClick={() => refreshWhatsAppQr()} className="editor-link text-xs">
                Regenerate QR
              </button>
            </div>
          )}
          {!wa.autoGenerateQr && (
            <ImageUpload label="Manual QR upload" value={wa.qrImage} onChange={(qrImage) => update({ whatsapp: { ...wa, qrImage } })} />
          )}
        </div>
      )}
    </Section>
  )
}
