// Prepares a project's write-up: photos written one after another become one row.
// (Splitting into paper pages happens in the browser, see src/scripts/pages.ts.)
const el = (tag, cls, children = [], props = {}) => ({ type: 'element', tagName: tag, properties: { ...(cls ? { className: cls.split(' ') } : {}), ...props }, children });

// Turn runs of image-only paragraphs into one <div class="figs"> so photos sit side by side.
const isImgP = (n) => n.type === 'element' && n.tagName === 'p' && n.children.every(c => (c.type === 'element' && c.tagName === 'img') || (c.type === 'text' && !c.value.trim()));
const eager = (n) => { if (n.tagName === 'img') { n.properties.loading = 'eager'; } (n.children ?? []).forEach(eager); };
function groupFigs(nodes) {
  const out = [];
  for (const n of nodes) {
    if (isImgP(n)) {
      eager(n);
      const imgs = n.children.filter(c => c.type === 'element');
      const prev = out[out.length - 1];
      if (prev?.properties?.className?.includes('figs')) prev.children.push(...imgs);
      else out.push(el('div', 'figs', imgs));
    } else out.push(n);
  }
  return out;
}

export default function rehypeSheets() {
  return (tree) => {
    tree.children = groupFigs(tree.children.filter(n => !(n.type === 'text' && !n.value.trim())));
  };
}
