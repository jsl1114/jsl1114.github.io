// `date` and `expires` are YYYY-MM-DD strings, so they compare correctly as
// text. An announcement shows from the start of its `date` day through the end
// of its `expires` day, in the visitor's own timezone. A future `date`
// schedules it; one without `expires` never drops off.
const localDay = (d) =>
  [d.getFullYear(), d.getMonth() + 1, d.getDate()]
    .map((n) => String(n).padStart(2, "0"))
    .join("-");

export const liveAnnouncements = (announcements, now = new Date()) => {
  const today = localDay(now);
  return announcements
    .filter((a) => a.date <= today && (!a.expires || a.expires >= today))
    .sort((a, b) => b.date.localeCompare(a.date));
};

// Tells one announcement from another in the list.
export const noteId = (a) => `${a.date}|${a.title}`;
