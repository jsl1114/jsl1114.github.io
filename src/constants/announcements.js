// The label shown for each announcement `type`.
export const ANNOUNCEMENT_TYPES = {
  career: "Career",
  project: "Project",
  life: "Life",
  note: "Note",
};

// News shown under the hero, newest first whatever the order here. Dates are
// YYYY-MM-DD. `date` is the first day an item shows, so a future date schedules
// it. `expires` is the last day it shows; leave it out to keep the item up.
// `body` and `link: { label, href }` are optional. The section hides itself
// when nothing is live.
export const ANNOUNCEMENTS = [
  {
    type: "career",
    title: "Joined Perficient as a Forward Deployed Engineer",
    body: "I'm starting a new role in January 2027.",
    date: "2026-01-12",
    expires: "2027-01-31",
  },
];
