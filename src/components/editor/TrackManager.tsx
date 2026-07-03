import { Copy, Plus, Trash2 } from 'lucide-react'
import { useOutline } from '../../context/OutlineContext'
import { Section } from '../ui/primitives'

export function TrackManager() {
  const { data, setTrackCount, addTrack, removeTrack, duplicateTrack } = useOutline()

  return (
    <Section title="Certificate Tracks" hint="Custom track count — not always 3 × 4 weeks">
      <div className="mb-3 flex items-center gap-3">
        <label className="editor-label">Number of tracks</label>
        <input
          type="range"
          min={1}
          max={6}
          value={data.tracks.length}
          onChange={(e) => setTrackCount(Number(e.target.value))}
          className="flex-1 accent-[var(--accent)]"
        />
        <span className="editor-title w-6 text-center text-sm font-bold">{data.tracks.length}</span>
      </div>

      <div className="space-y-2">
        {data.tracks.map((track, i) => (
          <div key={track.id} className="editor-card flex items-center justify-between px-3 py-2">
            <div className="min-w-0">
              <p className="editor-title truncate text-xs font-medium">Track {i + 1}: {track.name}</p>
              <p className="editor-muted text-[10px]">{track.weeks.length} modules</p>
            </div>
            <div className="flex gap-1">
              <button type="button" onClick={() => duplicateTrack(track.id)} title="Duplicate track" className="editor-muted rounded p-1 hover:text-[var(--link)]">
                <Copy size={14} />
              </button>
              {data.tracks.length > 1 && (
                <button type="button" onClick={() => removeTrack(track.id)} className="editor-muted rounded p-1 hover:text-[var(--danger)]">
                  <Trash2 size={14} />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {data.tracks.length < 6 && (
        <button
          type="button"
          onClick={addTrack}
          className="editor-btn-dashed mt-2 flex w-full items-center justify-center gap-1 rounded-xl py-2 text-xs"
        >
          <Plus size={14} /> Add track
        </button>
      )}
    </Section>
  )
}
