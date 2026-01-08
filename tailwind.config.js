/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'jadoo-orange': '#DF6951',
                'jadoo-yellow': '#F1A501',
                'text-dark': '#181E4B',
                'text-light': '#5E6282',
                'bg-light': '#FFF1DA', // Light background for decorations
            },
            fontFamily: {
                volkhov: ['Volkhov', 'serif'],
                poppins: ['Poppins', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
