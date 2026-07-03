import { useState } from 'react'
import { Upload, Download, Link2, Copy, Check } from 'lucide-react'
import { useOutline } from '../../context/OutlineContext'
import { Section } from '../ui/primitives'
import { encodeShareUrl, downloadJson, importJson } from '../../utils/share'
import { migrateOutline } from '../../utils/outlineHelpers'

export function ImportExportPanel() {
  const { data, replaceData } = useOutline()
  const [shareUrl, setShareUrl] = useState('')
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')

  const handleShare = () => {
    const url = encodeShareUrl(data)
    setShareUrl(url)
  }

  const copyShare = async () => {
    if (!shareUrl) handleShare()
    const url = shareUrl || encodeShareUrl(data)
    await navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleImport = (file: File) => {
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const parsed = importJson(reader.result as string)
        replaceData(migrateOutline(parsed))
        setError('')
      } catch {
        setError('Invalid JSON file')
      }
    }
    reader.readAsText(file)
  }

  return (
    <Section title="Import / Export / Share" hint="JSON files & shareable links for team members">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => downloadJson(data, `${data.title.replace(/\s+/g, '-').slice(0, 30)}.json`)}
          className="editor-card flex items-center gap-1 rounded-lg px-3 py-2 text-xs text-[var(--text)] hover:border-[var(--accent-border)]"
        >
          <Download size={13} /> Export JSON
        </button>
        <label className="editor-card flex cursor-pointer items-center gap-1 rounded-lg px-3 py-2 text-xs text-[var(--text)] hover:border-[var(--accent-border)]">
          <Upload size={13} /> Import JSON
          <input type="file" accept=".json,application/json" className="hidden" onChange={(e) => {
            const f = e.target.files?.[0]
            if (f) handleImport(f)
            e.target.value = ''
          }} />
        </label>
      </div>

      {error && <p className="mt-2 text-xs text-[var(--danger)]">{error}</p>}

      <div className="mt-3 space-y-2">
        <button
          type="button"
          onClick={handleShare}
          className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-bg)] py-2 text-xs font-medium text-[var(--accent-text)]"
        >
          <Link2 size={13} /> Generate share link
        </button>
        {shareUrl && (
          <div className="editor-card-inner p-2">
            <p className="editor-muted mb-1 break-all text-[10px]">{shareUrl}</p>
            <button
              type="button"
              onClick={copyShare}
              className="flex items-center gap-1 text-xs text-[var(--chip-green-text)]"
            >
              {copied ? <Check size={12} /> : <Copy size={12} />}
              {copied ? 'Copied!' : 'Copy link'}
            </button>
          </div>
        )}
      </div>
    </Section>
  )
}
