/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // ── Core Palette ──────────────────────────────────────
        bg:       "#0B0C10",   // main background
        card:     "#1F2833",   // card / surface
        border:   "#2E3A45",   // subtle border
        // ── Accents ───────────────────────────────────────────
        cyan:     "#66FCF1",   // primary accent
        purple:   "#C500FF",   // secondary accent
        // ── Status ────────────────────────────────────────────
        hp:       "#FF4757",   // health bar
        energy:   "#3B82F6",   // energy bar
        xp:       "#66FCF1",   // xp / progress
        gold:     "#F7C948",   // credits / gold
        // ── Text ──────────────────────────────────────────────
        primary:  "#C5C6C7",   // body text
        muted:    "#6B7280",   // secondary / muted
        bright:   "#FFFFFF",   // headings / labels
      },
      fontFamily: {
        mono:  ["SpaceMono", "monospace"],
        sans:  ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
