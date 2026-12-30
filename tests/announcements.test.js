import test from "node:test";
import assert from "node:assert/strict";
import { ANNOUNCEMENTS } from "../src/constants/announcements.js";
import { liveAnnouncements, noteId } from "../src/lib/announcements.js";

const DAY = /^\d{4}-\d{2}-\d{2}$/;

test("every announcement has a title and valid dates", () => {
  for (const a of ANNOUNCEMENTS) {
    assert.ok(a.title, "title");
    assert.match(a.date, DAY, `${a.title}: date`);
    if (a.expires) {
      assert.match(a.expires, DAY, `${a.title}: expires`);
      assert.ok(a.expires >= a.date, `${a.title}: expires before it is posted`);
    }
    if (a.link) assert.ok(a.link.label && a.link.href, `${a.title}: link`);
  }
});

test("no two announcements share a date and title", () => {
  // Entries in the list are told apart by these, so twins would collide.
  const ids = ANNOUNCEMENTS.map(noteId);
  assert.equal(new Set(ids).size, ids.length);
});

test("an announcement shows through its expiry day and drops off the day after", () => {
  const list = [{ title: "a", date: "2027-01-01", expires: "2027-03-31" }];
  assert.equal(liveAnnouncements(list, new Date(2027, 2, 31, 23, 59)).length, 1);
  assert.equal(liveAnnouncements(list, new Date(2027, 3, 1, 0, 0)).length, 0);
});

test("a scheduled announcement stays hidden until its date arrives", () => {
  const list = [{ title: "a", date: "2027-01-01", expires: "2027-01-31" }];
  assert.equal(liveAnnouncements(list, new Date(2026, 11, 31, 23, 59)).length, 0);
  assert.equal(liveAnnouncements(list, new Date(2027, 0, 1, 0, 0)).length, 1);
});

test("an announcement without an expiry never drops off", () => {
  const list = [{ title: "a", date: "2027-01-01" }];
  assert.equal(liveAnnouncements(list, new Date(2099, 0, 1)).length, 1);
});

test("live announcements come back newest first without reordering the source", () => {
  const list = [
    { title: "old", date: "2026-12-29" },
    { title: "new", date: "2027-02-10" },
  ];
  const live = liveAnnouncements(list, new Date(2027, 1, 11));
  assert.deepEqual(
    live.map((a) => a.title),
    ["new", "old"],
  );
  assert.equal(list[0].title, "old");
});
