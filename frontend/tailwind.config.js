/** @type {import('tailwindcss').Config} */
export default {
  // Modo escuro ligado pela classe .dark no <html> (ver ThemeContext)
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // Paleta "Brilho Polido"
      colors: {
        brilho: { DEFAULT: '#F5B700', claro: '#FFD54D', escuro: '#C99600' },
        // careca/creme/superficie trocam de valor no modo escuro (variáveis em index.css)
        careca: { DEFAULT: 'rgb(var(--careca) / <alpha-value>)', 700: '#2A2A2A' },
        creme: 'rgb(var(--creme) / <alpha-value>)',
        superficie: 'rgb(var(--superficie) / <alpha-value>)',
        // Cores fixas: não mudam com o tema
        noite: '#111111',
        luz: '#FFF8E7',
      },
      fontFamily: {
        display: ['"Baloo 2"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      // Sombras "duras" do visual; no escuro viram brilho dourado
      boxShadow: {
        duro: '4px 4px 0 rgb(var(--sombra))',
        'duro-md': '3px 3px 0 rgb(var(--sombra))',
        'duro-sm': '2px 2px 0 rgb(var(--sombra))',
        botao: '0 4px 0 rgb(var(--sombra))',
      },
      keyframes: {
        reluz: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(0.9) rotate(0deg)' },
          '50%': { opacity: '1', transform: 'scale(1.15) rotate(20deg)' },
        },
      },
      animation: { reluz: 'reluz 2.4s ease-in-out infinite' },
    },
  },
  plugins: [],
};
