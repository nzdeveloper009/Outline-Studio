import { useState } from 'react'
import { FolderOpen, Plus, Trash2, Save } from 'lucide-react'
import { useOutline } from '../../context/OutlineContext'
import { Section, Field } from '../ui/primitives'

export function ProjectPanel() {
  const {
    projects,
    activeProjectId,
    projectName,
    renameProject,
    saveProject,
    loadProject,
    createProject,
    deleteProject,
  } = useOutline()
  const [newName, setNewName] = useState('')

  return (
    <Section title="Projects" hint="Save & switch between multiple workshop outlines">
      <Field label="Current project name" value={projectName} onChange={renameProject} />
      <button
        type="button"
        onClick={() => saveProject()}
        className="mb-3 flex w-full items-center justify-center gap-1.5 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-bg)] py-2 text-xs font-semibold text-[var(--accent-text)] hover:opacity-90"
      >
        <Save size={13} /> Save project
      </button>

      <div className="mb-3 max-h-36 space-y-1 overflow-y-auto">
        {projects.map((p) => (
          <div
            key={p.id}
            className={`flex items-center gap-2 rounded-lg border px-2 py-1.5 ${
              p.id === activeProjectId
                ? 'editor-pick-active border-[var(--accent-border)]'
                : 'editor-card'
            }`}
          >
            <button
              type="button"
              onClick={() => loadProject(p.id)}
              className="editor-title flex min-w-0 flex-1 items-center gap-1.5 text-left text-xs"
            >
              <FolderOpen size={12} className="editor-muted shrink-0" />
              <span className="truncate">{p.name}</span>
            </button>
            {projects.length > 1 && (
              <button
                type="button"
                onClick={() => deleteProject(p.id)}
                className="editor-muted hover:text-[var(--danger)]"
              >
                <Trash2 size={12} />
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          className="editor-input editor-input-sm flex-1"
          placeholder="New project name…"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
        />
        <button
          type="button"
          disabled={!newName.trim()}
          onClick={() => {
            createProject(newName.trim())
            setNewName('')
          }}
          className="flex items-center gap-1 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-semibold text-white disabled:opacity-40"
        >
          <Plus size={13} /> New
        </button>
      </div>
    </Section>
  )
}
