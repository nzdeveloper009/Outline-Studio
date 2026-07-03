import { FONTS } from '../data/catalog'
import type { FontId, PageSize } from '../types/outline'

/** A4 at 96 DPI — matches jsPDF A4 dimensions */
export const PAGE_PX = { width: 794, height: 1123 } as const

const FONT_LINKS: Partial<Record<FontId, string>> = {
  inter: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap',
  outfit: 'https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&display=swap',
  roboto: 'https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap',
  poppins: 'https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap',
  'source-serif': 'https://fonts.googleapis.com/css2?family=Source+Serif+4:wght@400;600;700&display=swap',
  'noto-nastaliq': 'https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400;500;600;700&display=swap',
}

export function getFontFamily(fontId: FontId): string {
  return FONTS.find((f) => f.id === fontId)?.family ?? 'Inter, system-ui, sans-serif'
}

export function loadFont(fontId: FontId) {
  const href = FONT_LINKS[fontId]
  if (!href) return
  const id = `font-${fontId}`
  if (document.getElementById(id)) return
  const link = document.createElement('link')
  link.id = id
  link.rel = 'stylesheet'
  link.href = href
  document.head.appendChild(link)
}

/** Wait for web fonts before capture so PDF text renders correctly */
async function waitForFonts() {
  if ('fonts' in document) {
    await document.fonts.ready
  }
  await new Promise((r) => setTimeout(r, 120))
}

function pdfFormat(pageSize: PageSize): 'a4' | 'letter' {
  return pageSize === 'letter' ? 'letter' : 'a4'
}

/**
 * Export each [data-outline-page] as its own PDF page.
 * Renders at exact page width so there is no right-side whitespace.
 */
export async function exportToPdf(
  container: HTMLElement,
  filename: string,
  pageSize: PageSize = 'a4',
) {
  const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
    import('html2canvas'),
    import('jspdf'),
  ])

  await waitForFonts()

  const pages = container.querySelectorAll<HTMLElement>('[data-outline-page]')
  if (pages.length === 0) {
    throw new Error('No outline pages found to export')
  }

  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: pdfFormat(pageSize) })
  const pageW = pdf.internal.pageSize.getWidth()
  const pageH = pdf.internal.pageSize.getHeight()

  for (let i = 0; i < pages.length; i++) {
    const el = pages[i]
    el.classList.add('outline-exporting')

    const canvas = await html2canvas(el, {
      scale: 3,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
      width: PAGE_PX.width,
      height: el.offsetHeight,
      windowWidth: PAGE_PX.width,
      onclone: (_doc, clone) => {
        clone.style.boxShadow = 'none'
        clone.style.margin = '0'
        clone.style.width = `${PAGE_PX.width}px`
        clone.style.maxWidth = `${PAGE_PX.width}px`

        clone.querySelectorAll('[data-week-number-badge]').forEach((node) => {
          const badge = node as HTMLElement
          badge.style.position = 'relative'
          badge.style.display = 'inline-block'
          badge.style.lineHeight = 'normal'

          const label =
            badge.querySelector<HTMLElement>('.week-number-badge__label') ??
            (badge.childElementCount === 0 ? badge : null)

          if (label) {
            label.style.position = 'absolute'
            label.style.top = '50%'
            label.style.left = '50%'
            label.style.transform = 'translate(-50%, -50%)'
            label.style.lineHeight = '1'
            label.style.margin = '0'
            label.style.padding = '0'
            label.style.fontFamily = 'Arial, Helvetica, sans-serif'
            label.style.fontWeight = '700'
          }
        })
      },
    })

    el.classList.remove('outline-exporting')

    const imgData = canvas.toDataURL('image/jpeg', 0.92)
    const aspect = canvas.height / canvas.width
    let drawW = pageW
    let drawH = pageW * aspect
    let offsetX = 0
    let offsetY = 0

    // Fit inside page; if taller than one page, scale down to fit height
    if (drawH > pageH) {
      drawH = pageH
      drawW = pageH / aspect
      offsetX = (pageW - drawW) / 2
    } else {
      offsetY = 0
    }

    if (i > 0) pdf.addPage()
    pdf.addImage(imgData, 'JPEG', offsetX, offsetY, drawW, drawH, undefined, 'FAST')
  }

  pdf.save(filename)
}

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}
