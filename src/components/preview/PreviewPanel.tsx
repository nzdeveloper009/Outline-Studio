import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { useOutline } from '../../context/OutlineContext'
import { loadFont } from '../../utils/helpers'
import { RoadmapClassic } from './RoadmapClassic'
import { ModernCards } from './ModernCards'
import { AcademicClean } from './AcademicClean'
import { TimelinePro } from './TimelinePro'
import { MagazineBold } from './MagazineBold'
import { CorporatePro } from './CorporatePro'
import { CompactGrid } from './CompactGrid'
import type { OutlineData } from '../../types/outline'
import type { ComponentType } from 'react'

const TEMPLATE_MAP: Record<OutlineData['templateId'], ComponentType<{ data: OutlineData }>> = {
  'roadmap-classic': RoadmapClassic,
  'modern-cards': ModernCards,
  'academic-clean': AcademicClean,
  'timeline-pro': TimelinePro,
  'magazine-bold': MagazineBold,
  'corporate-pro': CorporatePro,
  'compact-grid': CompactGrid,
}

export function PreviewPanel({ exportRef }: { exportRef?: React.RefObject<HTMLDivElement | null> }) {
  const { data, ui, setUi } = useOutline()
  const innerRef = useRef<HTMLDivElement>(null)
  const ref = exportRef ?? innerRef

  useEffect(() => {
    loadFont(data.fontId)
  }, [data.fontId])

  const Template = TEMPLATE_MAP[data.templateId] ?? RoadmapClassic

  const previewContent = (
    <div ref={ref} className="mx-auto w-[794px] shrink-0" style={{ transformOrigin: 'top center', paddingLeft: ui.previewEditMode ? 32 : 0 }}>
      <Template data={data} />
    </div>
  )

  if (ui.printPreviewMode) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col bg-zinc-200">
        <div className="flex items-center justify-between border-b border-zinc-300 bg-white px-4 py-3">
          <div>
            <h2 className="text-sm font-semibold text-zinc-900">Print Preview</h2>
            <p className="text-xs text-zinc-500">Exact page layout before export · scroll to review all pages</p>
          </div>
          <button type="button" onClick={() => setUi({ printPreviewMode: false })} className="rounded-lg p-2 text-zinc-600 hover:bg-zinc-100">
            <X size={18} />
          </button>
        </div>
        <div className="flex-1 overflow-auto p-8">
          <div className="mx-auto" style={{ width: 794 }}>
            <Template data={data} />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3">
        <div>
          <h2 className="font-display text-sm font-semibold">Live Preview</h2>
          <p className="text-[10px] text-[var(--text-muted)]">
            {ui.previewEditMode ? 'Canvas drag ON — reorder modules & resources on preview' : 'Updates as you edit'}
          </p>
        </div>
        <span className="rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1 text-[10px]">
          {data.templateId.replace(/-/g, ' ')}
        </span>
      </div>
      <div className="preview-canvas flex-1 overflow-auto p-6">
        {previewContent}
      </div>
    </div>
  )
}
