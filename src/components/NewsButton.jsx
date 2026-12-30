import { useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { Dialog, DialogClose, DialogTrigger } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import NewsList from "./NewsList";

// Kept for the browser tab, so the number stays quiet across a refresh and a
// trip to a project page, and is filled again on the next visit.
const SEEN_KEY = "news-seen";

// The navbar's news button and the drawer it opens. The button is just how
// many announcements are live: filled until the drawer has been opened, an
// outline after that. The drawer slides in from the right with the list.
const NewsButton = ({ notes, compact }) => {
  const reducedMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState(
    () => sessionStorage.getItem(SEEN_KEY) === "true",
  );

  const onOpenChange = (next) => {
    setOpen(next);
    if (next) {
      setSeen(true);
      sessionStorage.setItem(SEEN_KEY, "true");
    }
  };
  const away = reducedMotion ? { opacity: 0 } : { x: "100%" };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <button
          className={cn(
            "flex items-center justify-center hover:cursor-pointer",
            compact ? "px-1.5 py-1" : "px-1",
          )}
          aria-label={`News (${notes.length})`}
        >
          <span
            className={cn(
              "grid place-items-center rounded-full border text-[11px] leading-none font-medium tabular-nums transition-colors duration-300 ease-out",
              compact ? "h-[18px] min-w-[18px] px-1" : "h-5 min-w-5 px-1",
              seen
                ? "border-neutral-400 text-neutral-500 hover:border-black hover:text-black dark:border-neutral-500 dark:text-neutral-400 dark:hover:border-white dark:hover:text-white"
                : "border-black bg-black text-white dark:border-white dark:bg-white dark:text-neutral-900",
            )}
          >
            {notes.length}
          </span>
        </button>
      </DialogTrigger>
      <AnimatePresence>
        {open && (
          <DialogPrimitive.Portal forceMount>
            <DialogPrimitive.Overlay asChild>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-50 bg-neutral-900/30 backdrop-blur-md dark:bg-black/60"
              />
            </DialogPrimitive.Overlay>
            <DialogPrimitive.Content
              asChild
              forceMount
              aria-describedby={undefined}
            >
              <motion.div
                initial={away}
                animate={{ x: 0, opacity: 1 }}
                exit={away}
                // The curve the navbar collapses on.
                transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
                className="fixed inset-y-0 right-0 z-50 flex w-[min(28rem,calc(100vw-3rem))] flex-col border-l border-black/10 bg-white outline-none dark:border-white/10 dark:bg-[#0b1120]"
              >
                <div className="mx-6 flex items-center justify-between border-b border-black/10 pt-7 pb-6 sm:mx-10 sm:pt-10 sm:pb-8 dark:border-white/10">
                  <DialogPrimitive.Title className="text-5xl leading-none tracking-[-0.025em] text-neutral-900 dark:text-white">
                    News
                  </DialogPrimitive.Title>
                  <DialogClose asChild>
                    <button
                      type="button"
                      className="rounded-full bg-black/5 p-2 text-neutral-500 transition-colors hover:cursor-pointer hover:text-black dark:bg-white/10 dark:text-neutral-400 dark:hover:text-white"
                    >
                      <span className="sr-only">Close</span>
                      <X size={20} aria-hidden="true" />
                    </button>
                  </DialogClose>
                </div>
                <div className="overflow-y-auto px-6 py-8 sm:px-10">
                  {/* A link leads somewhere on the page behind, so it shuts
                      the drawer on the way. */}
                  <NewsList notes={notes} onNavigate={() => setOpen(false)} />
                </div>
              </motion.div>
            </DialogPrimitive.Content>
          </DialogPrimitive.Portal>
        )}
      </AnimatePresence>
    </Dialog>
  );
};
export default NewsButton;
