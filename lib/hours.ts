/** Opening hours: grouping them for reading, and knowing whether the door is open. */
export type Day = { day: string; open: string; close: string };

const ORDER = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const mins = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));

/** "Monday" → "Monday" / "maandag" */
export function dayName(day: string, locale: string) {
  const d = new Date(Date.UTC(2024, 0, 1 + ORDER.indexOf(day)));
  return new Intl.DateTimeFormat(locale, { weekday: 'long', timeZone: 'UTC' }).format(d);
}

/** Neighbouring days with the same hours share a row. */
export function groupHours(hours: Day[], locale: string) {
  const days = ORDER.map((d) => hours.find((h) => h.day === d)!);
  const rows: { from: string; to: string; open: string; close: string; days: string[] }[] = [];
  for (const h of days) {
    const last = rows.at(-1);
    if (last && last.open === h.open && last.close === h.close) {
      last.to = h.day;
      last.days.push(h.day);
    } else rows.push({ from: h.day, to: h.day, open: h.open, close: h.close, days: [h.day] });
  }
  return rows.map((r) => ({
    ...r,
    label: r.days.length === 1 ? dayName(r.from, locale) : r.days.length === 2 ? `${dayName(r.from, locale)}, ${dayName(r.to, locale)}` : `${dayName(r.from, locale)} – ${dayName(r.to, locale)}`,
  }));
}

/** The day and the minute it is in Antwerp, wherever the visitor is. */
export function antwerpNow(now = new Date()) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Brussels', weekday: 'long', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })
      .formatToParts(now)
      .map((x) => [x.type, x.value]),
  );
  return { day: ORDER.indexOf(p.weekday), minute: (Number(p.hour) % 24) * 60 + Number(p.minute), second: Number(p.second), time: `${p.hour}:${p.minute}` };
}

export type Status = { state: 'open' | 'today' | 'later'; time: string; day: string };

export function status(hours: Day[], now = antwerpNow()): Status | null {
  const at = (i: number) => hours.find((h) => h.day === ORDER[(i + 7) % 7]);
  const y = at(now.day - 1);
  /* past midnight, but last night's hours still run */
  if (y?.open && mins(y.close) <= mins(y.open) && now.minute < mins(y.close)) return { state: 'open', time: y.close, day: y.day };
  const t = at(now.day);
  if (t?.open) {
    const end = mins(t.close) <= mins(t.open) ? mins(t.close) + 1440 : mins(t.close);
    if (now.minute < mins(t.open)) return { state: 'today', time: t.open, day: t.day };
    if (now.minute < end) return { state: 'open', time: t.close, day: t.day };
  }
  for (let i = 1; i <= 7; i++) {
    const n = at(now.day + i);
    if (n?.open) return { state: 'later', time: n.open, day: n.day };
  }
  return null;
}
