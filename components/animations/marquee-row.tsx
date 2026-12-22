"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useAnimationFrame, useMotionValue } from "motion/react";
import { cn } from "@/lib/utils";

/** Copies in the HTML, until the row has been measured. */
const INITIAL_COPIES = 4;

/**
 * A row of items that moves sideways without end, across the full width of
 * its parent (which hides what sticks out).
 *
 * The row holds the items several times. Every frame it moves at a constant
 * speed; after one set it jumps back by exactly one set, which looks
 * identical, so the loop has no seam. For that every item must be followed
 * by the same space, also the last one: give it in `itemClassName` (mr-*).
 * The set's width is measured, also after a resize, and the number of copies
 * follows from it, so other items or sizes need no other change.
 *
 * While `playing` is false the row stops where it is. Inside an element with
 * data-motion="still" (the `still:` variant, app/globals.css) only the first
 * set shows, standing still; style it with `still:` classes.
 *
 * Only the first set is read out by screen readers.
 */
export function MarqueeRow({
  items,
  direction,
  secondsPerItem,
  playing,
  label,
  className,
  itemClassName,
}: {
  /** `render` gets `copy: true` for the repeated, unread copies. */
  items: { key: string; render: (copy: boolean) => React.ReactNode }[];
  direction: "left" | "right";
  /** Time to move one item further; the same with more or fewer items. */
  secondsPerItem: number;
  playing: boolean;
  /** Name of the list for screen readers. */
  label: string;
  className?: string;
  itemClassName?: string;
}) {
  const rowRef = useRef<HTMLUListElement>(null);
  const setWidth = useRef(0);
  const [copies, setCopies] = useState(INITIAL_COPIES);
  const x = useMotionValue(0);
  const count = items.length;

  // Width of one set: from the first item to its first copy. Keeps the
  // position in the loop when the width changes (resize, breakpoints).
  useEffect(() => {
    const row = rowRef.current;
    const parent = row?.parentElement;
    if (!row || !parent) return;
    const observer = new ResizeObserver(() => {
      const [first, copy] = [row.children[0], row.children[count]];
      // Hidden copies (standing still) have no width to measure.
      if (!first || !copy || copy.getClientRects().length === 0) return;
      const width =
        copy.getBoundingClientRect().left - first.getBoundingClientRect().left;
      if (width <= 0) return;
      if (setWidth.current > 0) x.set((x.get() / setWidth.current) * width);
      setWidth.current = width;
      // One set more than fills the parent: the row moves at most one set.
      setCopies(Math.ceil(parent.clientWidth / width) + 1);
    });
    observer.observe(row);
    observer.observe(parent);
    return () => observer.disconnect();
  }, [x, count]);

  // Moves the row; runs outside React, so no re-renders while it moves.
  useAnimationFrame((_, delta) => {
    const width = setWidth.current;
    if (!playing || width === 0) return;
    const step = (width / (secondsPerItem * count)) * (delta / 1000);
    const next = x.get() + (direction === "left" ? -step : step);
    // Kept between one set to the left and 0.
    x.set((next % width) - (next > 0 ? width : 0));
  });

  return (
    <motion.ul
      ref={rowRef}
      aria-label={label}
      style={{ x }}
      className={cn("still:w-full still:transform-none! flex w-max", className)}
    >
      {Array.from({ length: copies }, (_, set) =>
        items.map(({ key, render }) => (
          <li
            key={`${set}-${key}`}
            aria-hidden={set > 0 || undefined}
            // relative: keeps hidden text (sr-only) of items outside the screen
            // inside the row, so it cannot widen the page.
            className={cn(
              "still:mr-0 relative shrink-0",
              itemClassName,
              set > 0 && "still:hidden",
            )}
          >
            {render(set > 0)}
          </li>
        )),
      )}
    </motion.ul>
  );
}
