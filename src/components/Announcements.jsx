import { motion } from "framer-motion";
import { MdArrowOutward } from "react-icons/md";
import { ANNOUNCEMENT_TYPES } from "@/constants/announcements";
import { containerVariants, titleVariants } from "@/constants/variants";
import { useHomeEntrance } from "@/hooks/useHomeEntrance";
import SectionHero from "./SectionHero";

// T00:00 makes the day parse in local time. A bare YYYY-MM-DD parses as UTC
// and would show as the previous day anywhere west of Greenwich.
const formatDate = (date) =>
  new Date(`${date}T00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

const Announcements = ({ items }) => {
  const firstVisit = useHomeEntrance();
  return (
    <motion.div
      className="border-b border-black/10 dark:border-white/[.08]"
      variants={containerVariants}
      initial={firstVisit ? "hidden" : "visible"}
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
    >
      <SectionHero title={"News"} />
      <div className="px-2">
        {items.map((a) => (
          <motion.article
            key={a.date + a.title}
            variants={titleVariants}
            className="mb-8 flex flex-wrap lg:justify-center"
          >
            <div className="mb-3 flex w-full items-center gap-3 lg:mb-0 lg:block lg:w-1/4">
              <time
                dateTime={a.date}
                className="text-sm text-[var(--color-muted)] lg:mb-3 lg:block dark:text-[var(--color-muted-dark)]"
              >
                {formatDate(a.date)}
              </time>
              <span className="chip inline-block">
                {ANNOUNCEMENT_TYPES[a.type]}
              </span>
            </div>
            <div className="w-full max-w-xl lg:w-3/4">
              <h3 className="text-xl leading-tight text-neutral-900 dark:text-white">
                {a.title}
              </h3>
              {a.body && (
                <p className="mt-2 text-sm leading-[1.625] text-[var(--color-muted)] dark:text-[var(--color-muted-dark)]">
                  {a.body}
                </p>
              )}
              {a.link && (
                <a
                  href={a.link.href}
                  {...(a.link.href.startsWith("http") && {
                    target: "_blank",
                    rel: "noreferrer",
                  })}
                  className="group mt-3 inline-flex items-center text-sm"
                >
                  {a.link.label}
                  <MdArrowOutward className="link-symbol ml-1" />
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </motion.div>
  );
};
export default Announcements;
