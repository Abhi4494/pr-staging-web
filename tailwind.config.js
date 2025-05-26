/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./app/**/*.{js,ts,jsx,tsx}", // if using app directory (Next 13+)
  ],
  theme: {
    extend: {
      colors: {
        primary: "#6B46C1", // Customize your brand color
        secondary: "#805AD5",
        accent: "#D53F8C",
        muted: "#F7FAFC",
        dark: "#2D3748",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"], //body text
        heading: ["var(--font-lora)", "serif"], // headings and titles
      },
    },
  },
  plugins: [
    // require('@tailwindcss/forms'),     // Optional: nice form styling
    // require('@tailwindcss/typography'),// Optional: for rich text (prose)
    // require('@tailwindcss/aspect-ratio') // Optional: for media containers
  ],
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
