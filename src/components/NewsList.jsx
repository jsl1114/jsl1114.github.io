import { MdArrowOutward } from "react-icons/md";
import { noteId } from "@/lib/announcements";

// Written out the way a diary heads a page: "Sunday, December 27, 2026".
// T00:00 makes the day parse in local time. A bare YYYY-MM-DD parses as UTC
// and would show as the previous day anywhere west of Greenwich.
const formatDate = (date) =>
  new Date(`${date}T00:00`).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

// The announcements for the news drawer, divided by hairlines. Each opens on
// its day in serif italic.
const NewsList = ({ notes, onNavigate }) =>
  notes.map((note) => (
    <article
      key={noteId(note)}
      className="border-t border-black/10 py-9 first:border-t-0 first:pt-0 last:pb-0 dark:border-white/10"
    >
      <time
        dateTime={note.date}
        className="font-display block text-lg leading-none text-neutral-900 italic dark:text-white"
      >
        {formatDate(note.date)}
      </time>
      <h3 className="mt-4 text-[32px] leading-[1.05] text-balance text-neutral-900 sm:text-4xl sm:leading-[1.05] dark:text-white">
        {note.title}
      </h3>
      {note.body && (
        <p className="mt-3.5 text-[15px] leading-[1.625] text-pretty text-[var(--color-muted)] sm:text-base sm:leading-[1.625] dark:text-[var(--color-muted-dark)]">
          {note.body}
        </p>
      )}
      {note.link && (
        <a
          href={note.link.href}
          {...(note.link.href.startsWith("http") && {
            target: "_blank",
            rel: "noreferrer",
          })}
          onClick={onNavigate}
          className="group mt-4 inline-flex items-center text-sm"
        >
          {note.link.label}
          <MdArrowOutward className="link-symbol ml-1" />
        </a>
      )}
    </article>
  ));
export default NewsList;
