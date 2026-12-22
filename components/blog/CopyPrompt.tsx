"use client";

import { useState } from "react";
import { Icon } from "@/components/portfolio/Icon";
import { KEY_PLACEHOLDER, TIMEZONE_PLACEHOLDER } from "@/data/tracker-prompt";

type CopyPromptProps = {
  heading: string;
  intro: string;
  prompt: string;
};

type CopyState = "idle" | "copied" | "failed";

const buttonLabel: Record<CopyState, string> = {
  idle: "Copy the prompt",
  copied: "Copied. Light weight, baby!",
  failed: "Copy it by hand below",
};

/** Fills in a fresh secret key and the visitor's timezone. Runs only in the browser; nothing is sent anywhere. */
function personalise(prompt: string) {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  const key = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  return prompt.replaceAll(KEY_PLACEHOLDER, key).replaceAll(TIMEZONE_PLACEHOLDER, timezone);
}

/** 20 kg bar with a 20 and a 10 per side (80 kg). Copying slides on another 10 per side. */
function Barbell({ loaded }: { loaded: boolean }) {
  // globals.css limits transitions to colors, so opt back in to transform here.
  // Duration, easing and the reduced-motion override still come from there.
  const plateStyle = (direction: 1 | -1) => ({
    transform: `translateX(${loaded ? 0 : direction * 36}px)`,
    opacity: loaded ? 1 : 0,
    transitionProperty: "transform, opacity",
  });

  return (
    <svg
      aria-hidden="true"
      className="w-full max-w-72 fill-current text-stone-950 dark:text-white"
      viewBox="0 0 280 80"
    >
      <rect height="4" width="280" x="0" y="38" />
      <rect height="72" width="12" x="60" y="4" />
      <rect height="72" width="12" x="208" y="4" />
      <rect height="48" width="8" x="49" y="16" />
      <rect height="48" width="8" x="223" y="16" />
      <g className="text-amber-700 dark:text-amber-400">
        <rect className="fill-current" height="48" style={plateStyle(-1)} width="8" x="38" y="16" />
        <rect className="fill-current" height="48" style={plateStyle(1)} width="8" x="234" y="16" />
      </g>
    </svg>
  );
}

export function CopyPrompt({ heading, intro, prompt }: CopyPromptProps) {
  const [state, setState] = useState<CopyState>("idle");
  const [open, setOpen] = useState(false);
  // Made on first use and kept, so reading and copying give the same key.
  const [filled, setFilled] = useState<string | null>(null);
  const loaded = state === "copied";

  function filledPrompt() {
    const text = filled ?? personalise(prompt);
    setFilled(text);
    return text;
  }

  async function copyPrompt() {
    const text = filledPrompt();
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      // In-app browsers (Instagram's included) can block clipboard access.
      setState("failed");
      setOpen(true);
    }
  }

  return (
    <section className="mb-8 border border-stone-950 bg-white dark:border-[#333333] dark:bg-[#242424] 2xl:mb-12">
      <div className="grid items-center gap-8 p-5 sm:p-6 md:grid-cols-[minmax(0,1fr)_auto] 2xl:p-8">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-stone-950 dark:text-white 2xl:text-3xl">
            {heading}
          </h2>
          <p className="mt-3 max-w-[60ch] leading-relaxed text-stone-600 dark:text-[#a0a0a0] 2xl:text-xl">
            {intro}
          </p>
          <button
            className="mt-5 inline-flex min-h-12 items-center gap-3 border border-stone-950 bg-stone-950 px-5 py-3 font-semibold text-white hover:bg-stone-700 active:translate-y-px dark:border-white dark:bg-white dark:text-stone-950 dark:hover:bg-stone-300"
            onClick={copyPrompt}
            type="button"
          >
            <Icon className="size-4 shrink-0" name={loaded ? "check" : "copy"} />
            <span aria-live="polite">{buttonLabel[state]}</span>
          </button>
        </div>
        <div className="flex w-full flex-col items-center gap-3 md:w-60 2xl:w-72">
          <Barbell loaded={loaded} />
          <p className="font-mono text-sm tabular-nums text-stone-600 dark:text-[#a0a0a0]">
            {loaded ? "100 kg" : "80 kg"}
          </p>
        </div>
      </div>
      <details
        className="border-t border-stone-300 dark:border-[#333333]"
        onToggle={(event) => {
          setOpen(event.currentTarget.open);
          if (event.currentTarget.open) filledPrompt();
        }}
        open={open}
      >
        <summary className="cursor-pointer px-5 py-3 text-sm font-semibold text-stone-600 hover:text-stone-950 dark:text-[#a0a0a0] dark:hover:text-white sm:px-6 2xl:px-8">
          Read the prompt first
        </summary>
        <pre className="max-h-96 select-all overflow-y-auto whitespace-pre-wrap border-t border-stone-300 p-5 font-mono text-sm leading-6 text-stone-800 dark:border-[#333333] dark:text-[#cccccc] sm:p-6 2xl:p-8">
          {filled ?? prompt}
        </pre>
      </details>
    </section>
  );
}
