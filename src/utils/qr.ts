import QRCode from 'qrcode'

export async function generateQrDataUrl(url: string, size = 200): Promise<string> {
  if (!url || !url.startsWith('http')) return ''
  return QRCode.toDataURL(url, { width: size, margin: 1, color: { dark: '#000000', light: '#ffffff' } })
}
