// Turns one brand hex into the colour set a case study template needs.
//   --b       the brand colour itself (cover band, value cards, poster blocks, buttons, charts)
//   --b-on    text on the brand colour (white or ink, whichever reads better)
//   --a       light tint for cards and tags
//   --a-soft  lighter tint for highlights
//   --a-ink   deep shade of the brand for text and icons on light backgrounds

const hex = (h) => { const x = h.replace('#', ''); const n = parseInt(x.length === 3 ? x.split('').map((c) => c + c).join('') : x, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255] }
const toHex = (rgb) => '#' + rgb.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('')
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t)
const lum = (rgb) => { const c = rgb.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 }); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2] }
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05) }

const WHITE = [255, 255, 255], INK = [14, 14, 14]

export function brandVars(brand) {
  if (!brand) return {}
  const b = hex(brand)
  const tint = mix(b, WHITE, 0.78)
  const soft = mix(b, WHITE, 0.9)
  // darken until the ink reads on the tint (4.5:1)
  let ink = b, t = 0
  while (contrast(ink, tint) < 4.5 && t < 0.9) { t += 0.05; ink = mix(b, INK, t) }
  const on = contrast(WHITE, b) >= contrast(INK, b) ? WHITE : INK
  return { '--b': toHex(b), '--b-on': toHex(on), '--a': toHex(tint), '--a-soft': toHex(soft), '--a-ink': toHex(ink) }
}
