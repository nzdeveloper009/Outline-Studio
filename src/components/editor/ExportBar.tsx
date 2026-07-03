import { useState } from 'react'
import {
  Download,
  Undo2,
  Redo2,
  Printer,
  Sun,
  Moon,
  Move,
} from 'lucide-react'
import { useOutline } from '../../context/OutlineContext'
import { useTheme } from '../../context/ThemeContext'
import { exportToPdf } from '../../utils/helpers'

export function ExportBar({ exportRef }: { exportRef: React.RefObject<HTMLDivElement | null> }) {
  const { data, canUndo, canRedo, undo, redo, ui, setUi } = useOutline()
  const { theme, toggleTheme } = useTheme()
  const [exporting, setExporting] = useState(false)

  const handleExport = async () => {
    if (!exportRef.current) return
    setExporting(true)
    try {
      const slug = data.title.toLowerCase().replace(/\s+/g, '-').slice(0, 40)
      await exportToPdf(exportRef.current, `${slug}-outline.pdf`, data.pageSize)
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="toolbar flex flex-wrap items-center gap-2 border-b px-4 py-2">
      <button type="button" onClick={handleExport} disabled={exporting} className="btn-primary flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold">
        <Download size={14} />
        {exporting ? 'Exporting…' : 'Export PDF'}
      </button>

      <button type="button" onClick={undo} disabled={!canUndo} className="btn-ghost rounded-lg p-2 disabled:opacity-30" title="Undo">
        <Undo2 size={15} />
      </button>
      <button type="button" onClick={redo} disabled={!canRedo} className="btn-ghost rounded-lg p-2 disabled:opacity-30" title="Redo">
        <Redo2 size={15} />
      </button>

      <div className="mx-1 h-5 w-px bg-[var(--border)]" />

      <button
        type="button"
        onClick={() => setUi({ printPreviewMode: !ui.printPreviewMode })}
        className={`btn-ghost flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs ${ui.printPreviewMode ? 'ring-1 ring-indigo-400/50 bg-indigo-500/15' : ''}`}
      >
        <Printer size={14} /> Print preview
      </button>

      <button
        type="button"
        onClick={() => setUi({ previewEditMode: !ui.previewEditMode })}
        className={`btn-ghost flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs ${ui.previewEditMode ? 'ring-1 ring-emerald-400/50 bg-emerald-500/15' : ''}`}
      >
        <Move size={14} /> Canvas drag
      </button>

      <div className="ml-auto flex items-center gap-2">
        <span className="hidden text-[10px] text-[var(--text-muted)] sm:inline">{data.pageSize.toUpperCase()} · {projectLabel(data)}</span>
        <button type="button" onClick={toggleTheme} className="btn-ghost rounded-lg p-2" title="Toggle theme">
          {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
        </button>
      </div>
    </div>
  )
}

function projectLabel(data: { title: string }) {
  return data.title.slice(0, 28)
}
