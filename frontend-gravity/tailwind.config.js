/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ["class", '[data-theme="dark"]'],
    content: [
        "./pages/**/*.{js,ts,jsx,tsx}",
        "./components/**/*.{js,ts,jsx,tsx}",
        "./templates/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                /* Синий из логотипа */
                brand: {
                    50:  "#E6F1FA",
                    100: "#CCE3F5",
                    200: "#99C8EA",
                    300: "#66ACDF",
                    400: "#005BAC",
                    DEFAULT: "#005BAC",
                    500: "#004D90",
                    600: "#00427C",
                    700: "#003663",
                    800: "#00294B",
                    900: "#001D35",
                },
                /* Зеленый из логотипа */
                accent: {
                    50:  "#E6F7F4",
                    100: "#C2EFE7",
                    200: "#95DFD1",
                    300: "#00AA8D",
                    DEFAULT: "#00AA8D",
                    400: "#009A80",
                    500: "#008A73",
                    600: "#007A66",
                    700: "#006A59",
                    800: "#005A4C",
                    900: "#004C41",
                },
                "surface-page": "var(--surface-page)",
            },
        },
    },
    plugins: [require("tailwind-scrollbar")],
};
