import { useRef } from 'react'
import { OutlineProvider } from './context/OutlineContext'
import { ThemeProvider } from './context/ThemeContext'
import { EditorSidebar } from './components/editor/EditorSidebar'
import { ExportBar } from './components/editor/ExportBar'
import { PreviewPanel } from './components/preview/PreviewPanel'

export default function App() {
  const exportRef = useRef<HTMLDivElement>(null)

  return (
    <ThemeProvider>
      <OutlineProvider>
        <div className="app-shell flex h-screen flex-col overflow-hidden">
          <ExportBar exportRef={exportRef} />
          <div className="flex min-h-0 flex-1">
            <EditorSidebar />
            <main className="min-w-0 flex-1">
              <PreviewPanel exportRef={exportRef} />
            </main>
          </div>
        </div>
      </OutlineProvider>
    </ThemeProvider>
  )
}
