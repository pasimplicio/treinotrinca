/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#070d15",
        panel: "#10151f",
        line: "#202735",
        bluebrand: "#2d7dff",
        bluebrand2: "#114ff0",
        muted: "#858a95"
      },
      boxShadow: {
        glow: "0 0 30px rgba(45, 125, 255, 0.28)",
        card: "0 18px 40px rgba(0, 0, 0, 0.26)"
      },
      fontFamily: {
        app: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};
