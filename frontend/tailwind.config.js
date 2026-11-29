/** @type {import('tailwindcss').Config} */
export default {
  // Modo escuro ligado pela classe .dark no <html> (ver ThemeContext)
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // Paleta "Brilho Polido"
      colors: {
        brilho: { DEFAULT: '#F5B700', claro: '#FFD54D', escuro: '#C99600', 50: '#FFF6D6' },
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
      // Sombras suaves (os nomes antigos continuam valendo, agora com cara moderna)
      boxShadow: {
        duro: 'var(--sombra-card)',
        'duro-md': 'var(--sombra-card)',
        'duro-sm': 'var(--sombra-leve)',
        botao: '0 6px 18px -6px rgba(245, 183, 0, 0.65)',
        card: 'var(--sombra-card)',
        flutua: 'var(--sombra-flutua)',
        brilho: '0 0 0 3px rgba(245, 183, 0, 0.25), 0 8px 30px -8px rgba(245, 183, 0, 0.6)',
      },
      backgroundImage: {
        ouro: 'linear-gradient(135deg, #FFE27A 0%, #F5B700 45%, #E09A00 100%)',
        'ouro-suave': 'linear-gradient(135deg, rgba(255,213,77,.35), rgba(245,183,0,.08))',
        anel: 'conic-gradient(from 210deg, #FFE27A, #F5B700, #C99600, #FFD54D, #FFF3B0, #F5B700, #FFE27A)',
      },
      keyframes: {
        reluz: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(0.9) rotate(0deg)' },
          '50%': { opacity: '1', transform: 'scale(1.15) rotate(20deg)' },
        },
        flutuar: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        girar: { to: { transform: 'rotate(360deg)' } },
        varrer: {
          '0%': { transform: 'translateX(-120%) skewX(-20deg)' },
          '100%': { transform: 'translateX(220%) skewX(-20deg)' },
        },
      },
      animation: {
        reluz: 'reluz 2.4s ease-in-out infinite',
        flutuar: 'flutuar 4s ease-in-out infinite',
        girar: 'girar 6s linear infinite',
        varrer: 'varrer 2.8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
