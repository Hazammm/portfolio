"use client";

import { useEffect, useState } from "react";

const TYPE_MS = 80;
const DELETE_MS = 40;
const HOLD_MS = 2200;

/** Types and deletes each word in turn. Screen readers get the full list once; reduced-motion users see the first word. */
export function Typewriter({ words }: { words: string[] }) {
  const first = words[0] ?? "";
  const [text, setText] = useState(first);
  const longest = words.reduce((a, b) => (b.length > a.length ? b : a), "");

  useEffect(() => {
    if (words.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let wordIndex = 0;
    let length = first.length;
    let deleting = true;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const word = words[wordIndex] ?? "";
      if (deleting) {
        length -= 1;
        setText(word.slice(0, length));
        if (length <= 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
        }
        timer = setTimeout(tick, length <= 0 ? 350 : DELETE_MS);
      } else {
        length += 1;
        setText(word.slice(0, length));
        if (length >= word.length) deleting = true;
        timer = setTimeout(tick, length >= word.length ? HOLD_MS : TYPE_MS);
      }
    };

    timer = setTimeout(tick, HOLD_MS + 400);
    return () => clearTimeout(timer);
  }, [words, first]);

  return (
    <>
      <span className="sr-only">{words.join(", ")}</span>
      {/* The invisible longest word reserves space so the layout never jumps while typing. */}
      <span aria-hidden="true" className="inline-grid">
        <span className="invisible col-start-1 row-start-1">
          {longest}
          <span className="ml-0.5">|</span>
        </span>
        <span className="col-start-1 row-start-1">
          {text}
          <span className="caret ml-0.5 font-light">|</span>
        </span>
      </span>
    </>
  );
}
