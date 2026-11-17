"use client";

import { useTheme } from "next-themes";

export function ThemeControl() {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const nextTheme = isDark ? "light" : "dark";

  return (
    <button
      aria-label={`Switch to ${nextTheme} mode`}
      className="rounded-full border border-rule px-2.5 py-1.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      onClick={() => setTheme(nextTheme)}
      type="button"
    >
      {nextTheme} mode
    </button>
  );
}
