/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: "#0b1f3a",
          blue: "#123b73",
          sky: "#e8f1ff",
          yellow: "#ffd22e",
          ink: "#101828",
        },
      },
      fontFamily: {
        display: ["Poppins", "ui-sans-serif", "system-ui", "sans-serif"],
        body: ["Manrope", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 30px rgba(15, 23, 42, 0.08)",
        lift: "0 18px 48px rgba(11, 31, 58, 0.18)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(22px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        float: "float 4s ease-in-out infinite",
        fadeUp: "fadeUp 0.6s ease-out both",
      },
      backgroundImage: {
        gridPattern:
          "radial-gradient(circle at 1px 1px, rgba(255,210,46,0.22) 1px, transparent 0)",
      },
    },
  },
  plugins: [],
};
