/** Convert HSL (h: 0-360, s/l: 0-100) to #RRGGBB */
export function hslToHex(h: number, s: number, l: number): string {
  const sat = s / 100
  const light = l / 100
  const chroma = sat * Math.min(light, 1 - light)
  const component = (n: number) => {
    const k = (n + h / 30) % 12
    const color = light - chroma * Math.max(Math.min(k - 3, 9 - k, 1), -1)
    return Math.round(255 * color)
      .toString(16)
      .padStart(2, '0')
  }
  return `#${component(0)}${component(8)}${component(4)}`
}

export function generatePaletteFromHue(hue: number) {
  const h = ((hue % 360) + 360) % 360
  return {
    dark: hslToHex(h, 55, 11),
    primary: hslToHex(h, 72, 52),
    mid: hslToHex(h, 65, 42),
    deep: hslToHex(h, 60, 28),
    light: hslToHex(h, 55, 96),
    muted: hslToHex(h, 12, 46),
    lightText: hslToHex(h, 42, 82),
  }
}
