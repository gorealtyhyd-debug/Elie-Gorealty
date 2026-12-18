/** "font-size:40px;line-height:1.05" → { fontSize: '40px', lineHeight: '1.05' } (styles kept as text in data files). */
export function css(text) {
  if (!text) return undefined;
  const out = {};
  for (const decl of text.split(/;(?![^(]*\))/)) {
    const i = decl.indexOf(':');
    if (i < 0) continue;
    const k = decl.slice(0, i).trim();
    if (!k) continue;
    out[k.startsWith('--') ? k : k.replace(/-([a-z])/g, (m, c) => c.toUpperCase())] = decl.slice(i + 1).trim();
  }
  return out;
}
