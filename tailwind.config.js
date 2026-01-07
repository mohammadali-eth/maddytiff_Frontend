/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: '#000000',
                surface: '#121212',
                surfaceLight: '#1E1E1E',
                primary: '#ffffff',
                accent: '#BB86FC', // Subtle purple accent or maybe keep it white/gray
                border: '#333333'
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
