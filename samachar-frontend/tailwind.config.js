
// module.exports = {
//   content: ["./src/**/*.{js,jsx}"],
//   theme: { extend: {} },
//   plugins: [],
// }

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx}",
  ],

  theme: {
    extend: {
      fontFamily: {
        display: [
          "Plus Jakarta Sans",
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
      },

      colors: {
        brand: {
          50: "#eef2ff",
          100: "#e0e7ff",
          200: "#c7d2fe",
          300: "#a5b4fc",
          400: "#818cf8",
          500: "#6366f1",
          600: "#4f46e5",
          700: "#4338ca",
          800: "#3730a3",
          900: "#312e81",
        },

        saffron: {
          400: "#fb923c",
          500: "#f97316",
          600: "#ea580c",
        },

        ink: "#0b0f1a",
      },

      boxShadow: {
        glow:
          "0 10px 30px -10px rgba(79, 70, 229, 0.45), 0 0 0 1px rgba(79, 70, 229, 0.08)",

        soft:
          "0 1px 2px rgba(15, 23, 42, 0.04), 0 12px 40px -12px rgba(15, 23, 42, 0.12)",
      },

      keyframes: {
        float: {
          "0%, 100%": {
            transform: "translateY(0px)",
          },
          "50%": {
            transform: "translateY(-14px)",
          },
        },

        marquee: {
          from: {
            transform: "translateX(0)",
          },
          to: {
            transform: "translateX(-50%)",
          },
        },

        shimmer: {
          from: {
            backgroundPosition: "-200% 0",
          },
          to: {
            backgroundPosition: "200% 0",
          },
        },

        blob: {
          "0%, 100%": {
            transform: "translate(0, 0) scale(1)",
          },
          "33%": {
            transform: "translate(40px, -30px) scale(1.08)",
          },
          "66%": {
            transform: "translate(-30px, 25px) scale(0.95)",
          },
        },

        "gradient-x": {
          "0%, 100%": {
            backgroundPosition: "0% 50%",
          },
          "50%": {
            backgroundPosition: "100% 50%",
          },
        },
      },

      animation: {
        float: "float 7s ease-in-out infinite",
        "float-slow": "float 11s ease-in-out infinite",
        marquee: "marquee 38s linear infinite",
        shimmer: "shimmer 2.8s linear infinite",
        blob: "blob 18s ease-in-out infinite",
        "gradient-x": "gradient-x 8s ease infinite",
      },
    },
  },

  plugins: [],
};