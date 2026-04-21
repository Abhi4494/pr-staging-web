/** @type {import('tailwindcss').Config} */
module.exports = {
  // Content paths must include ./src/ since your code is in the src folder
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  // Note: 'purge' is deprecated in Tailwind v3+, use 'content' instead (above)
  theme: {
    extend: {
      screens: {
        "desk-lg": { max: "1440px" },
        "desk-md": { max: "1279px" },
        "desk-sm": { max: "1199px" },
        "tab-lg": { max: "1023px" },
        "tab-md": { max: "991px" },
        "tab-sm": { max: "767px" },
        "mob-lg": { max: "576px" },
        "mob-md": { max: "400px" },
        "mob-sm": { max: "320px" },
      },
      colors: {
        primary: "#6B46C1", // Customize your brand color
        secondary: "#805AD5",
        accent: "#D53F8C",
        muted: "#F7FAFC",
        dark: "#2D3748",
        purple1: "#7847DC", // Example color
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"], //body text
        heading: ["var(--font-lora)", "serif"], // headings and titles
      },
      // Custom keyframes (extends Tailwind defaults: spin, ping, pulse, bounce)
      keyframes: {
        "ping-once": {
          "0%": { transform: "scale(1)", opacity: "0.8" },
          "100%": { transform: "scale(1.5)", opacity: "0" },
        },
        blink: {
          "0%, 50%": { opacity: "1" },
          "51%, 100%": { opacity: "0" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        // Drawer entry animation — used by the mobile hamburger drawer in `pr_header`.
        // Translates from off-screen right (100%) to resting position (0). Transform is
        // GPU-composited so this is essentially free. Paired with `motion-reduce:animate-none`
        // in the drawer JSX to respect the "reduce motion" accessibility setting.
        "slide-in-right": {
          "0%": { transform: "translateX(100%)" },
          "100%": { transform: "translateX(0)" },
        },
        flash: {
          "0%": { backgroundColor: "transparent" },
          "50%": { backgroundColor: "rgba(255, 255, 255, 0.4)" },
          "100%": { backgroundColor: "transparent" },
        },
      },
      // Custom animations (extends Tailwind defaults: animate-spin, animate-ping, animate-pulse, animate-bounce)
      animation: {
        "ping-once": "ping-once 0.3s ease-out forwards",
        blink: "blink 0.8s infinite",
        "fade-in": "fade-in 0.2s ease-out forwards",
        // Utility: `animate-slide-in-right`. 250ms ease-out; `forwards` keeps the end state
        // so the drawer stays put at translateX(0) after the animation completes.
        "slide-in-right": "slide-in-right 0.25s ease-out forwards",
        flash: "flash 0.2s ease-out",
      },
    },
  },
  plugins: [],
};

//   spacing: {
//     '128': '32rem',
//     '144': '36rem',
//   },
//   zIndex: {
//     '60': '60',
//     '70': '70',
//     '80': '80',
//   },

// require('@tailwindcss/forms'),     // Optional: nice form styling
// require('@tailwindcss/typography'),// Optional: for rich text (prose)
// require('@tailwindcss/aspect-ratio') // Optional: for media containers
