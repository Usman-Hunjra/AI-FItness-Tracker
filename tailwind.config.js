/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      fontFamily: {
        dmsans: ["DMSans-Regular"],
        "dmsans-bold": ["DMSans-Bold"],
      },
      colors: {
        charcoal: {
          950: "#0B0B0D", // app background
          900: "#131316", // cards, surfaces
          800: "#1D1D21", // elevated cards, active states
          700: "#2A2A2F", // borders
          600: "#3A3A40", // muted borders / dividers
          500: "#6B6B72", // faint text / disabled icons
          400: "#8E8E96", // muted body text
          300: "#B4B4BB", // secondary text
          100: "#E4E4E7",
          50: "#F5F5F6", // primary text
        },
        rose: {
          900: "#4A0E1E",
          700: "#8C1F3D",
          600: "#B12C50",
          500: "#D63A63", // primary CTA / active state
          400: "#E35F82",
          300: "#EF8FA8",
          100: "#FBE0E8",
          50: "#FDF1F4",
        },
      },
    },
  },
  plugins: [],
};
