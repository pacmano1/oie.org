// Behaviour for src/components/VendorFilter.astro: reads the filter from the page
// address, hides the vendor cards that don't match, and keeps the address in step.
const bar = document.querySelector<HTMLElement>('[data-vendor-filter]');
if (bar) {
  const selects = [...bar.querySelectorAll<HTMLSelectElement>('select[data-key]')];
  const multis = [...bar.querySelectorAll<HTMLDetailsElement>('details[data-multi]')].map((el) => ({
    el,
    key: el.dataset.multi ?? '',
    boxes: [...el.querySelectorAll<HTMLInputElement>('input[type=checkbox]')],
    summary: el.querySelector<HTMLElement>('[data-multi-summary]'),
  }));
  const cards = [...document.querySelectorAll<HTMLElement>('[data-vendor-card]')];
  const status = bar.querySelector<HTMLElement>('[data-filter-status]');
  const clear = bar.querySelector<HTMLButtonElement>('[data-filter-clear]');
  const empty = document.querySelector<HTMLElement>('[data-filter-empty]');
  const total = cards.length;
  const and = new Intl.ListFormat('en', { style: 'long', type: 'conjunction' });
  const valuesOf = (card: HTMLElement, key: string) => (card.dataset[key] ?? '').split(' ');

  // Start from the address, so a link such as ?service=managed-support,migration opens filtered.
  const params = new URLSearchParams(location.search);
  for (const s of selects) {
    const value = params.get(s.dataset.key ?? '');
    if (value && [...s.options].some((o) => o.value === value)) s.value = value;
  }
  for (const m of multis) {
    const wanted = (params.get(m.key) ?? '').split(',');
    for (const b of m.boxes) b.checked = wanted.includes(b.value);
  }

  const apply = () => {
    const chosen = multis.map((m) => ({ ...m, ticked: m.boxes.filter((b) => b.checked) }));
    for (const m of chosen) {
      if (!m.summary) continue;
      const text = m.ticked.length ? and.format(m.ticked.map((b) => b.dataset.label ?? b.value)) : 'Any';
      m.summary.textContent = text;
      m.summary.title = text;
    }

    let shown = 0;
    for (const card of cards) {
      const match =
        chosen.every((m) => m.ticked.every((b) => valuesOf(card, m.key).includes(b.value))) &&
        selects.every((s) => !s.value || valuesOf(card, s.dataset.key ?? '').includes(s.value));
      card.hidden = !match;
      if (match) shown++;
    }

    const filtered = chosen.some((m) => m.ticked.length > 0) || selects.some((s) => s.value);
    if (status) status.textContent = filtered ? `Showing ${shown} of ${total} vendors` : `Showing all ${total} vendors`;
    if (clear) clear.hidden = !filtered;
    if (empty) empty.hidden = shown > 0;

    // Change only the filter's own parameters, so tracking parameters and an #anchor
    // in the address are kept. Rewrite nothing when the filter's parameters already match.
    const url = new URL(location.href);
    let changed = false;
    const own: [string, string][] = [
      ...chosen.map((m): [string, string] => [m.key, m.ticked.map((b) => b.value).join(',')]),
      ...selects.map((s): [string, string] => [s.dataset.key ?? '', s.value]),
    ];
    for (const [key, value] of own) {
      if ((url.searchParams.get(key) ?? '') === value) continue;
      changed = true;
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    if (changed) history.replaceState(null, '', url.pathname + url.search.replaceAll('%2C', ',') + url.hash);
  };

  for (const s of selects) s.addEventListener('change', apply);
  for (const m of multis) for (const b of m.boxes) b.addEventListener('change', apply);
  clear?.addEventListener('click', () => {
    for (const s of selects) s.value = '';
    for (const m of multis) for (const b of m.boxes) b.checked = false;
    apply();
  });

  // One list open at a time; a click elsewhere or Escape closes it.
  for (const m of multis) {
    m.el.addEventListener('toggle', () => {
      if (m.el.open) for (const other of multis) if (other !== m) other.el.open = false;
    });
    m.el.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && m.el.open) {
        m.el.open = false;
        m.summary?.focus();
      }
    });
  }
  document.addEventListener('click', (e) => {
    for (const m of multis) if (m.el.open && !m.el.contains(e.target as Node)) m.el.open = false;
  });

  bar.hidden = false;
  apply();
}
