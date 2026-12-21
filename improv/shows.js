// Reads shows.json, drops shows whose date has passed, and lists the rest
// (soonest first) above the weekly shows in #show-list.
(async () => {
  const list = document.getElementById('show-list');
  if (!list) return;

  let shows;
  try {
    const res = await fetch('shows.json', { cache: 'no-cache' });
    if (!res.ok) return;
    shows = await res.json();
  } catch {
    return;
  }

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const toDate = (iso) => {
    const [y, m, d] = String(iso).split('-').map(Number);
    return y && m && d ? new Date(y, m - 1, d) : null;
  };
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  };

  const upcoming = shows
    .map((s) => ({ ...s, day: toDate(s.date) }))
    .filter((s) => s.day && s.day >= today)
    .sort((a, b) => a.day - b.day);

  const frag = document.createDocumentFragment();
  for (const s of upcoming) {
    const li = el('li');
    const row = el(s.link ? 'a' : 'div', 'row');
    if (s.link) row.href = s.link;

    const date = el('span', 'date');
    date.append(
      el('span', 'mon', s.day.toLocaleString('en-US', { month: 'short' })), ' ',
      el('span', 'day', String(s.day.getDate()).padStart(2, '0')),
    );

    const info = el('span', 'info');
    info.append(
      el('span', 'show', s.show || s.team || 'Show'),
      el('span', 'where', [s.team && s.show ? s.team : '', s.venue, s.time].filter(Boolean).join(' · ')),
    );

    row.append(date, info);
    if (s.link) {
      const go = el('span', 'go', 'Tickets');
      go.append(el('span', 'ico ext'), el('span', 'sr-only', ' (external site)'));
      go.lastChild.previousSibling.setAttribute('aria-hidden', 'true');
      row.append(go);
    }
    li.append(row);
    frag.append(li);
  }
  list.prepend(frag);
})();
