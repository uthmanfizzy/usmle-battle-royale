/**
 * "Arrow" answer sets — every option is the same few things, each going up,
 * down or staying the same ("Interstitial fluid ↑, J receptors ↓, compliance ↑",
 * or "High CVP, low PCWP") — read far better as a table: one column per thing,
 * one row per option. arrowTable(options) returns { columns, rows } when every
 * option names exactly the same things, else null (show the options as text).
 */
const ARROW = /^[↑↓↔]+$/;
const WORD = {
  high: '↑', increased: '↑', increase: '↑', raised: '↑', elevated: '↑',
  low: '↓', decreased: '↓', decrease: '↓', reduced: '↓',
  normal: '↔', unchanged: '↔', 'no change': '↔',
};
const WORDS = Object.keys(WORD).join('|');
const SUFFIX = new RegExp(`^(.+?)\\s+(${WORDS})$`, 'i');
const PREFIX = new RegExp(`^(${WORDS})\\s+(.+)$`, 'i');

function cell(part) {
  const p = part.trim();
  let m = p.match(/^(.+?)\s*([↑↓↔]+)$/);
  if (m) return { label: m[1], value: m[2] };
  m = p.match(/^([↑↓↔]+)\s*(.+)$/);
  if (m && ARROW.test(m[1])) return { label: m[2], value: m[1] };
  m = p.match(SUFFIX);
  if (m) return { label: m[1], value: WORD[m[2].toLowerCase()] };
  m = p.match(PREFIX);
  if (m) return { label: m[2], value: WORD[m[1].toLowerCase()] };
  return null;
}

const keyOf = (label) => label.trim().toLowerCase().replace(/\s+/g, ' ');

export function arrowTable(options) {
  if (!Array.isArray(options) || options.length < 2) return null;
  const parsed = [];
  for (const o of options) {
    const parts = String(o).split(/\s*[,;]\s*/).filter(Boolean);
    if (parts.length < 2) return null;
    const cells = parts.map(cell);
    if (cells.some(c => !c || !c.label.trim())) return null;
    const map = new Map(cells.map(c => [keyOf(c.label), c]));
    if (map.size !== cells.length) return null;
    parsed.push(map);
  }
  const first = parsed[0];
  const keys = [...first.keys()];
  if (parsed.some(m => m.size !== keys.length || keys.some(k => !m.has(k)))) return null;
  const columns = keys.map(k => {
    const l = first.get(k).label.trim();
    // "pH", "mRNA": leave a label alone when its second letter is a capital.
    return /^[a-z][A-Z]/.test(l) ? l : l.charAt(0).toUpperCase() + l.slice(1);
  });
  const rows = parsed.map(m => keys.map(k => m.get(k).value));
  return { columns, rows };
}
