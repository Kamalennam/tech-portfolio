import { useEffect, useState } from "react";
import { prefersReducedMotion } from "../lib/dom";

const START_DELAY_MS = 400;
const CHAR_INTERVAL_MS = 90;
/** How long the cursor stays after the last character before it fades out. */
const CURSOR_LINGER_MS = 700;

/** The animation plays once per page load. Later mounts (for example, returning to the home page) skip it. */
let hasPlayed = false;

type Props = {
  text: string;
  /** Static text that appears together with the last character (for example, a full stop). */
  suffix?: string;
};

/**
 * Reveals `text` one character at a time, left to right.
 *
 * Every character is in the DOM from the first render and made
 * transparent, so line breaks and the heading height never change while typing.
 * The cursor is a pseudo-element on the latest character and takes no space.
 * Render this inside an `aria-hidden` wrapper and provide the full text to
 * assistive technology separately.
 */
export function TypewriterName({ text, suffix = "" }: Props) {
  // Spaces are not typed, so only visible characters count toward the timing.
  const total = Array.from(text.replaceAll(" ", "")).length;

  const [skip] = useState(() => hasPlayed || prefersReducedMotion());
  const [count, setCount] = useState(skip ? total : 0);
  const [cursorHidden, setCursorHidden] = useState(false);

  useEffect(() => {
    if (skip) return;

    const timers: number[] = [];
    for (let step = 1; step <= total; step += 1) {
      timers.push(
        window.setTimeout(
          () => {
            setCount(step);
            if (step === total) hasPlayed = true;
          },
          START_DELAY_MS + (step - 1) * CHAR_INTERVAL_MS,
        ),
      );
    }
    timers.push(
      window.setTimeout(() => setCursorHidden(true), START_DELAY_MS + (total - 1) * CHAR_INTERVAL_MS + CURSOR_LINGER_MS),
    );

    return () => {
      for (const timer of timers) window.clearTimeout(timer);
    };
  }, [skip, total]);

  // The cursor waits before the first character, then follows the latest one.
  const caretIndex = Math.max(count - 1, 0);
  const caretSide = count === 0 ? "before" : "after";

  let position = 0;
  const words = text.split(" ").map((word, wordIndex, all) => {
    const wordChars = Array.from(word);
    const start = position;
    position += wordChars.length;

    return (
      <span key={wordIndex}>
        {wordChars.map((char, charIndex) => {
          const index = start + charIndex;
          const isCaret = !skip && index === caretIndex;
          return (
            <span
              key={index}
              className="tw-char"
              data-shown={index < count}
              data-caret={isCaret ? caretSide : undefined}
              data-caret-hidden={isCaret && cursorHidden ? "" : undefined}
            >
              {char}
              {index === total - 1 ? suffix : null}
            </span>
          );
        })}
        {wordIndex < all.length - 1 ? " " : null}
      </span>
    );
  });

  return <>{words}</>;
}
