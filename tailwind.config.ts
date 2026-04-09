import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        wood: '#5C3A1E',
        amber: '#C8973A',
        sand: '#FAF7F2',
        charcoal: '#1A1A1A'
      },
      backgroundImage: {
        woodgrain: "linear-gradient(135deg, rgba(255,255,255,0.06) 25%, transparent 25%, transparent 50%, rgba(255,255,255,0.06) 50%, rgba(255,255,255,0.06) 75%, transparent 75%, transparent)",
      },
      boxShadow: {
        soft: '0 18px 40px rgba(28, 16, 9, 0.12)'
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['Inter', 'sans-serif']
      }
    }
  },
  plugins: []
};

export default config;
