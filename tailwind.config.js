/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#4F46E5',    // Indigo
        secondary: '#6B7280',  // Gray
        success: '#10B981',    // Green
        warning: '#F59E0B',    // Amber
      }
    },
  },
  plugins: [],
}
