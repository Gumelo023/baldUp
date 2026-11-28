import { createContext, useCallback, useContext, useEffect, useState } from 'react';

// Tema do site: 'claro' (padrão "Brilho Polido") ou 'escuro' ("careca à noite").
// - Se a pessoa escolheu no botão, a escolha fica salva no navegador.
// - Se nunca escolheu, segue o tema do sistema (e muda junto se o sistema mudar).
// O index.html aplica o tema antes do React carregar, pra não piscar branco.

const STORAGE_KEY = 'baldup:tema';
const ThemeContext = createContext(null);
const media = () => window.matchMedia?.('(prefers-color-scheme: dark)');

function lerSalvo() {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === 'claro' || v === 'escuro' ? v : null;
  } catch {
    return null;
  }
}

function aplicar(tema) {
  const escuro = tema === 'escuro';
  document.documentElement.classList.toggle('dark', escuro);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', escuro ? '#111111' : '#F5B700');
}

export function ThemeProvider({ children }) {
  const [tema, setTema] = useState(() => lerSalvo() ?? (media()?.matches ? 'escuro' : 'claro'));

  useEffect(() => { aplicar(tema); }, [tema]);

  // Sem escolha salva: acompanha o sistema
  useEffect(() => {
    const mq = media();
    if (!mq) return;
    const onChange = (e) => { if (!lerSalvo()) setTema(e.matches ? 'escuro' : 'claro'); };
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  const alternar = useCallback(() => {
    setTema((t) => {
      const novo = t === 'escuro' ? 'claro' : 'escuro';
      try { localStorage.setItem(STORAGE_KEY, novo); } catch { /* modo anônimo: só não salva */ }
      return novo;
    });
  }, []);

  return <ThemeContext.Provider value={{ tema, escuro: tema === 'escuro', alternar }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}
