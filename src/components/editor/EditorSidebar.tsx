import { useState } from 'react'
import { RotateCcw, Sparkles } from 'lucide-react'
import { useOutline } from '../../context/OutlineContext'
import { APP_BRAND } from '../../constants/brand'
import { CategoryPicker, TemplatePicker } from './CategoryTemplatePickers'
import { BasicInfoForm } from './BasicInfoForm'
import { StylePanel } from './StylePanel'
import { TrackWeekEditor } from './TrackWeekEditor'
import { LevelCardsEditor, ResourcesEditor } from './ResourcesEditor'
import { WhatsAppSection } from './WhatsAppSection'
import { ProjectPanel } from './ProjectPanel'
import { ImportExportPanel } from './ImportExportPanel'
import { ModuleLibrary } from './ModuleLibrary'
import { TrackManager } from './TrackManager'
import { InstructorForm, CertificateBadgeUpload, LanguagePanel } from './InstructorForm'

const TABS = [
  { id: 'basics', label: 'Basics' },
  { id: 'style', label: 'Style' },
  { id: 'content', label: 'Content' },
  { id: 'projects', label: 'Projects' },
  { id: 'extras', label: 'Extras' },
] as const

type TabId = (typeof TABS)[number]['id']

export function EditorSidebar() {
  const [tab, setTab] = useState<TabId>('basics')
  const { reset } = useOutline()

  return (
    <aside className="sidebar flex h-full w-[380px] shrink-0 flex-col border-r">
      <div className="border-b px-4 py-4">
        <div className="flex items-center gap-2">
          <Sparkles className="text-[var(--accent)]" size={18} />
          <div>
            <h1 className="font-display text-base font-bold text-[var(--text)]">{APP_BRAND.name}</h1>
            <p className="text-[10px] leading-snug text-[var(--text-muted)]">
              {APP_BRAND.tagline}
              <br />
              by{' '}
              <a
                href={APP_BRAND.linkedin}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-[var(--link)] hover:text-[var(--link-hover)] hover:underline"
                title={`${APP_BRAND.author} on LinkedIn`}
              >
                {APP_BRAND.author}
              </a>
              <span className="text-[var(--border)]"> · </span>
              <a
                href={APP_BRAND.githubProfile}
                target="_blank"
                rel="noreferrer"
                className="text-[var(--link)] hover:text-[var(--link-hover)] hover:underline"
                title="GitHub profile"
              >
                GitHub
              </a>
            </p>
          </div>
        </div>
      </div>

      <div className="flex gap-0.5 overflow-x-auto border-b px-2 py-2">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`shrink-0 rounded-lg px-2.5 py-1.5 text-[10px] font-medium transition ${
              tab === t.id ? 'editor-tab-active font-semibold' : 'text-[var(--text-muted)] hover:text-[var(--text)]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto p-3">
        {tab === 'basics' && (
          <>
            <CategoryPicker />
            <TemplatePicker />
            <BasicInfoForm />
            <InstructorForm />
            <LanguagePanel />
          </>
        )}
        {tab === 'style' && (
          <>
            <StylePanel />
            <CertificateBadgeUpload />
          </>
        )}
        {tab === 'content' && (
          <>
            <TrackManager />
            <ModuleLibrary />
            <LevelCardsEditor />
            <TrackWeekEditor />
          </>
        )}
        {tab === 'projects' && (
          <>
            <ImportExportPanel />
            <ProjectPanel />
          </>
        )}
        {tab === 'extras' && (
          <>
            <WhatsAppSection />
            <ResourcesEditor />
          </>
        )}
      </div>

      <div className="border-t p-3">
        <button type="button" onClick={reset} className="btn-ghost flex w-full items-center justify-center gap-1.5 rounded-xl border py-2 text-xs">
          <RotateCcw size={13} /> Reset to Android sample
        </button>
      </div>
    </aside>
  )
}
