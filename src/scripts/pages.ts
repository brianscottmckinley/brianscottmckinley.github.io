// Fills paper sheets like a word processor: keeps adding blocks to a page until it is full,
// then starts the next page. A page ends where its content does (no blank tail). A heading always stays with the block that follows it.
// Without JavaScript the content simply stays on one long sheet.
document.querySelectorAll<HTMLElement>('.sheet[data-flow]').forEach((first) => {
  const head = [...first.children].filter((c) => c.matches('.zones, .titleblock'));
  const units: Element[][] = [];
  let keep: Element[] = [];
  [...first.children].filter((c) => !head.includes(c)).forEach((c) => {
    keep.push(c);
    if (!c.matches('h1, h2')) { units.push(keep); keep = []; }
  });
  if (keep.length) units.push(keep);

  const extra: HTMLElement[] = [];
  function layout() {
    extra.splice(0).forEach((s) => s.remove());
    first.classList.add('flow');
    first.style.minHeight = '';
    units.flat().forEach((c) => c.remove());
    const ratio = window.matchMedia('(max-width: 760px)').matches ? 1.9 : 11.4 / 8.5;
    const full = first.offsetWidth * ratio;
    let page = first;
    let used = 0;
    for (const unit of units) {
      page.append(...unit);
      if (used && page.offsetHeight > full) {
        const next = first.cloneNode(false) as HTMLElement;
        next.append(...head.map((h) => h.cloneNode(true)));
        page.after(next);
        extra.push(next);
        next.append(...unit);
        page = next;
        used = 0;
      }
      used++;
    }
    // Every page is a whole piece of paper, the last one included (blank space below is just paper).
    [first, ...extra].forEach((s) => (s.style.minHeight = `${first.offsetWidth * 11 / 8.5}px`));
  }

  let width = 0;
  const relayout = (force = false) => {
    if (!force && first.parentElement!.clientWidth === width) return;
    width = first.parentElement!.clientWidth;
    layout();
  };
  document.fonts.ready.then(() => relayout());
  // Lay out again once every photo has arrived, in case one was measured before it had its size.
  window.addEventListener('load', () => relayout(true));
  window.addEventListener('resize', () => relayout());
});
